export default function TermsPage() {
  return (
    <main className="min-h-screen bg-[#f8f7f4] px-6 py-20 text-[#252722]">
      <div className="mx-auto max-w-3xl">
        <a href="/" className="text-sm text-[#a88a58] hover:underline">
          ← Back to Home
        </a>

        <p className="mt-10 text-xs uppercase tracking-[0.3em] text-[#a88a58]">
          ESTORA REALTY
        </p>

        <h1 className="mt-4 font-serif text-5xl">Terms & Conditions</h1>
        <p className="mt-4 text-sm text-gray-500">
          Last updated: December 1, 2026
        </p>

        <div className="mt-10 space-y-8 leading-8 text-gray-600">
          <section>
            <h2 className="mb-2 text-xl font-semibold text-[#252722]">
              1. Project Purpose
            </h2>
            <p>
              ESTORA REALTY is a fictional real estate website concept created
              for portfolio and demonstration purposes only. It does not
              represent an actual real estate agency.
            </p>
          </section>

          <section>
            <h2 className="mb-2 text-xl font-semibold text-[#252722]">
              2. Property Information
            </h2>
            <p>
              All property listings, images, descriptions, locations and prices
              displayed on this website are sample content. They are not real
              property offers and do not indicate actual availability.
            </p>
          </section>

          <section>
            <h2 className="mb-2 text-xl font-semibold text-[#252722]">
              3. Contact Form
            </h2>
            <p>
              The contact form is a demonstration feature that opens your
              device&apos;s email application. It does not create a booking,
              purchase request or confirmed property enquiry.
            </p>
          </section>

          <section>
            <h2 className="mb-2 text-xl font-semibold text-[#252722]">
              4. No Professional Advice
            </h2>
            <p>
              Website content is provided for demonstration only and should
              not be treated as real estate, financial or investment advice.
            </p>
          </section>

          <section>
            <h2 className="mb-2 text-xl font-semibold text-[#252722]">
              5. Use of Website
            </h2>
            <p>
              You may explore this website as a portfolio demonstration.
              Reproduction or commercial use of its content should only be
              undertaken with the appropriate permissions.
            </p>
          </section>

          <section>
            <h2 className="mb-2 text-xl font-semibold text-[#252722]">
              6. Contact
            </h2>
            <p>
              For questions about this concept project, use the placeholder
              email: hello@estorarealty.example.
            </p>
          </section>
        </div>
      </div>
    </main>
  );
}