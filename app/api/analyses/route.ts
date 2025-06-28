import { NextResponse } from 'next/server';
import { PrismaClient } from '@prisma/client';
import { cookies } from 'next/headers';
import { verifyJwt } from '@/lib/jwt';

const prisma = new PrismaClient();

export async function GET(req: Request) {
  try {
    // Get user from JWT token
    const cookieStore = cookies();
    const token = cookieStore.get('token')?.value;
    if (!token) {
      return NextResponse.json({ analyses: [] });
    }

    const payload = verifyJwt(token);
    if (!payload) {
      return NextResponse.json({ analyses: [] });
    }

    const analyses = await prisma.analysis.findMany({
      where: { userId: payload.id },
      orderBy: { createdAt: 'desc' },
      select: {
        id: true,
        fileName: true,
        targetTier: true,
        hasZipFile: true,
        creditsUsed: true,
        status: true,
        createdAt: true,
      },
    });

    return NextResponse.json({ analyses });
  } catch (err) {
    console.error('Error fetching analyses:', err);
    return NextResponse.json({ analyses: [] });
  }
}

export async function POST(req: Request) {
  try {
    // Get user from JWT token
    const cookieStore = cookies();
    const token = cookieStore.get('token')?.value;
    if (!token) {
      return NextResponse.json({ error: 'Not authenticated' }, { status: 401 });
    }

    const payload = verifyJwt(token);
    if (!payload) {
      return NextResponse.json({ error: 'Invalid token' }, { status: 401 });
    }

    const {
      fileName,
      fileSize,
      fileType,
      targetTier,
      hasZipFile,
      zipFileName,
      zipFileSize,
      zipFileType,
      creditsUsed,
      analysisResults,
      pdfReportUrl,
      pdfReportName,
    } = await req.json();

    const analysis = await prisma.analysis.create({
      data: {
        userId: payload.id,
        fileName,
        fileSize,
        fileType,
        targetTier,
        hasZipFile,
        zipFileName,
        zipFileSize,
        zipFileType,
        creditsUsed,
        analysisResults: analysisResults ? JSON.stringify(analysisResults) : null,
        pdfReportUrl,
        pdfReportName,
        status: 'completed',
      },
    });

    return NextResponse.json({ analysis });
  } catch (err) {
    console.error('Error creating analysis:', err);
    return NextResponse.json({ error: 'Server error' }, { status: 500 });
  }
}
