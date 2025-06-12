export default function CookiesPage() {
  return (
    <div className="container mx-auto px-4 py-16 max-w-4xl bg-white dark:bg-slate-900 min-h-screen">
      <h1 className="text-3xl font-bold mb-8 text-slate-800 dark:text-slate-100">Cookie Policy</h1>

      <div className="prose prose-slate dark:prose-invert max-w-none">
        <p className="text-lg mb-6 text-slate-600 dark:text-slate-300">Last updated: June 12, 2025</p>

        <h2 className="text-2xl font-semibold mt-8 mb-4 text-slate-800 dark:text-slate-100">1. What Are Cookies</h2>
        <p className="text-slate-600 dark:text-slate-300">
          Cookies are small text files that are placed on your computer or mobile device when you visit a website. They
          are widely used to make websites work more efficiently and provide information to the website owners.
        </p>

        <h2 className="text-2xl font-semibold mt-8 mb-4 text-slate-800 dark:text-slate-100">2. How We Use Cookies</h2>
        <p className="text-slate-600 dark:text-slate-300">We use cookies for various purposes, including:</p>
        <ul className="list-disc pl-6 mb-6 text-slate-600 dark:text-slate-300">
          <li>
            <strong>Essential cookies:</strong> These cookies are necessary for the website to function properly.
          </li>
          <li>
            <strong>Functionality cookies:</strong> These cookies enable the website to provide enhanced functionality
            and personalization.
          </li>
          <li>
            <strong>Analytics cookies:</strong> These cookies help us understand how visitors interact with our website.
          </li>
          <li>
            <strong>Advertising cookies:</strong> These cookies are used to deliver advertisements that are relevant to
            you and your interests.
          </li>
        </ul>

        <h2 className="text-2xl font-semibold mt-8 mb-4 text-slate-800 dark:text-slate-100">
          3. Types of Cookies We Use
        </h2>
        <p className="text-slate-600 dark:text-slate-300">
          We use both session cookies, which expire when you close your browser, and persistent cookies, which stay on
          your device until they expire or you delete them.
        </p>

        <h2 className="text-2xl font-semibold mt-8 mb-4 text-slate-800 dark:text-slate-100">4. Managing Cookies</h2>
        <p className="text-slate-600 dark:text-slate-300">
          Most web browsers allow you to control cookies through their settings preferences. However, if you limit the
          ability of websites to set cookies, you may worsen your overall user experience.
        </p>

        <h2 className="text-2xl font-semibold mt-8 mb-4 text-slate-800 dark:text-slate-100">
          5. Changes to This Cookie Policy
        </h2>
        <p className="text-slate-600 dark:text-slate-300">
          We may update our Cookie Policy from time to time. We will notify you of any changes by posting the new Cookie
          Policy on this page.
        </p>

        <h2 className="text-2xl font-semibold mt-8 mb-4 text-slate-800 dark:text-slate-100">6. Contact Us</h2>
        <p className="text-slate-600 dark:text-slate-300">
          If you have any questions about our Cookie Policy, please contact us at cookies@rechk.com.
        </p>
      </div>
    </div>
  )
}
