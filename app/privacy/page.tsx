export default function PrivacyPage() {
  return (
    <main className="min-h-screen bg-[#f8f7f4] px-6 py-20 text-[#252722]">
      <div className="mx-auto max-w-3xl">
        <a href="/" className="text-sm text-[#a88a58] hover:underline">
          ← Back to Home
        </a>

        <p className="mt-10 text-xs uppercase tracking-[0.3em] text-[#a88a58]">
          ESTORA REALTY
        </p>

        <h1 className="mt-4 font-serif text-5xl">Privacy Policy</h1>
        <p className="mt-4 text-sm text-gray-500">
          Last updated: December 1, 2026
        </p>

        <div className="mt-10 space-y-8 leading-8 text-gray-600">
          <section>
            <h2 className="mb-2 text-xl font-semibold text-[#252722]">
              1. Project Notice
            </h2>
            <p>
              ESTORA REALTY is a fictional real estate concept created for
              portfolio and demonstration purposes. It is not an operating
              real estate agency.
            </p>
          </section>

          <section>
            <h2 className="mb-2 text-xl font-semibold text-[#252722]">
              2. Information You Submit
            </h2>
            <p>
              The contact form is a demonstration feature. Submitting it opens
              your device&apos;s email application. This concept website does
              not include a backend database for collecting or storing form
              submissions.
            </p>
          </section>

          <section>
            <h2 className="mb-2 text-xl font-semibold text-[#252722]">
              3. Cookies and Analytics
            </h2>
            <p>
              No analytics integration or custom tracking system has been
              configured as part of this portfolio concept.
            </p>
          </section>

          <section>
            <h2 className="mb-2 text-xl font-semibold text-[#252722]">
              4. Third-Party Services
            </h2>
            <p>
              Links to external websites or services may take you outside this
              demonstration website. Their privacy practices are governed by
              their own policies.
            </p>
          </section>

          <section>
            <h2 className="mb-2 text-xl font-semibold text-[#252722]">
              5. Contact
            </h2>
            <p>
              For questions about this portfolio concept, you can use the
              placeholder email: hello@estorarealty.example.
            </p>
          </section>
        </div>
      </div>
    </main>
  );
}