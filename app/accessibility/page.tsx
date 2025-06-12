export default function AccessibilityPage() {
  return (
    <div className="container mx-auto px-4 py-16 max-w-4xl bg-white dark:bg-slate-900 min-h-screen">
      <h1 className="text-3xl font-bold mb-8 text-slate-800 dark:text-slate-100">Accessibility Statement</h1>

      <div className="prose prose-slate dark:prose-invert max-w-none">
        <p className="text-lg mb-6 text-slate-600 dark:text-slate-300">Last updated: June 12, 2025</p>

        <h2 className="text-2xl font-semibold mt-8 mb-4 text-slate-800 dark:text-slate-100">Our Commitment</h2>
        <p className="text-slate-600 dark:text-slate-300">
          RECHK is committed to ensuring digital accessibility for people with disabilities. We are continually
          improving the user experience for everyone and applying the relevant accessibility standards.
        </p>

        <h2 className="text-2xl font-semibold mt-8 mb-4 text-slate-800 dark:text-slate-100">Conformance Status</h2>
        <p className="text-slate-600 dark:text-slate-300">
          The Web Content Accessibility Guidelines (WCAG) define requirements for designers and developers to improve
          accessibility for people with disabilities. It defines three levels of conformance: Level A, Level AA, and
          Level AAA.
        </p>
        <p className="text-slate-600 dark:text-slate-300">
          RECHK is partially conformant with WCAG 2.1 level AA. Partially conformant means that some parts of the
          content do not fully conform to the accessibility standard.
        </p>

        <h2 className="text-2xl font-semibold mt-8 mb-4 text-slate-800 dark:text-slate-100">Feedback</h2>
        <p className="text-slate-600 dark:text-slate-300">
          We welcome your feedback on the accessibility of RECHK. Please let us know if you encounter accessibility
          barriers on our website:
        </p>
        <ul className="list-disc pl-6 mb-6 text-slate-600 dark:text-slate-300">
          <li>Email: accessibility@rechk.com</li>
          <li>Phone: +1 (415) 555-2671</li>
        </ul>
        <p className="text-slate-600 dark:text-slate-300">We try to respond to feedback within 2 business days.</p>

        <h2 className="text-2xl font-semibold mt-8 mb-4 text-slate-800 dark:text-slate-100">
          Technical Specifications
        </h2>
        <p className="text-slate-600 dark:text-slate-300">
          Accessibility of RECHK relies on the following technologies to work with the particular combination of web
          browser and any assistive technologies or plugins installed on your computer:
        </p>
        <ul className="list-disc pl-6 mb-6 text-slate-600 dark:text-slate-300">
          <li>HTML</li>
          <li>WAI-ARIA</li>
          <li>CSS</li>
          <li>JavaScript</li>
        </ul>

        <h2 className="text-2xl font-semibold mt-8 mb-4 text-slate-800 dark:text-slate-100">Assessment Approach</h2>
        <p className="text-slate-600 dark:text-slate-300">
          RECHK assessed the accessibility of this website by the following approaches:
        </p>
        <ul className="list-disc pl-6 mb-6 text-slate-600 dark:text-slate-300">
          <li>Self-evaluation</li>
          <li>External evaluation</li>
        </ul>

        <h2 className="text-2xl font-semibold mt-8 mb-4 text-slate-800 dark:text-slate-100">
          Compatibility with Browsers and Assistive Technology
        </h2>
        <p className="text-slate-600 dark:text-slate-300">
          RECHK is designed to be compatible with the following assistive technologies:
        </p>
        <ul className="list-disc pl-6 mb-6 text-slate-600 dark:text-slate-300">
          <li>JAWS (latest version)</li>
          <li>NVDA (latest version)</li>
          <li>VoiceOver (latest version)</li>
          <li>TalkBack (latest version)</li>
        </ul>
        <p className="text-slate-600 dark:text-slate-300">
          RECHK is compatible with the latest versions of major browsers, including Chrome, Firefox, Safari, and Edge.
        </p>
      </div>
    </div>
  )
}
