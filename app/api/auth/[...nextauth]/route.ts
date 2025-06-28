import NextAuth from 'next-auth';
import GoogleProvider from 'next-auth/providers/google';
import { PrismaAdapter } from '@auth/prisma-adapter';
import { PrismaClient } from '@prisma/client';
import { cookies } from 'next/headers';
import { signJwt } from '@/lib/jwt'; // Your custom JWT util

const prisma = new PrismaClient();

const handler = NextAuth({
  adapter: PrismaAdapter(prisma),
  secret: process.env.NEXTAUTH_SECRET,
  providers: [
    GoogleProvider({
      clientId: process.env.GOOGLE_CLIENT_ID!,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET!,
    }),
  ],
  callbacks: {
    async signIn({ user, account }) {
      try {
        // Check if the user exists
        const existingUser = await prisma.user.findUnique({
          where: { email: user.email! },
        });

        // Only update if user exists
        if (existingUser) {
          await prisma.user.update({
            where: { email: user.email! },
            data: {
              name: user.name,
              avatarUrl: user.image,
              oauthProvider: account?.provider,
              oauthId: account?.providerAccountId,
              accessToken: account?.access_token,
              refreshToken: account?.refresh_token,
              emailVerified: true,
            },
          });
        }

        // If user was just created, add credits
        if (!existingUser) {
          const newUser = await prisma.user.findUnique({
            where: { email: user.email! },
          });

          if (newUser) {
            await prisma.credit.create({
              data: {
                userId: newUser.id,
                amount: 3,
                planType: 'EXPLORER',
                isActive: true,
              },
            });
          }
        }

        return true;
      } catch (err) {
        console.error('Google sign-in error:', err);
        return false;
      }
    },

    async session({ session, user }: any) {
      // Extend session with DB fields
      session.user.id = user.id;
      session.user.role = user.role;

      // Generate JWT token and store in cookie
      const token = signJwt({
        id: user.id,
        email: user.email,
        role: user.role,
      });

      cookies().set('token', token, {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        maxAge: 60 * 60 * 24 * 7, // 7 days
        path: '/',
      });

      return session;
    },
  },
  session: {
    strategy: 'database', // or 'jwt' if preferred
  },
  pages: {
    signIn: '/login', // redirect if error
  },
});

export { handler as GET, handler as POST };
