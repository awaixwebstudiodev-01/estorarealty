
export default function AboutPage() {
  return (
    <main className="min-h-screen bg-[#f8f7f4] text-[#252722]">
      <header className="flex items-center justify-between border-b border-[#252722]/10 px-6 py-6 lg:px-16">
        <a href="/" className="font-serif text-2xl tracking-[0.15em]">
          ESTORA <span className="text-[#a88a58]">REALTY</span>
        </a>
        <a
          href="/"
          className="text-xs tracking-[0.15em] hover:text-[#a88a58]"
        >
          BACK TO HOME
        </a>
      </header>

      <section className="mx-auto max-w-[1400px] px-6 py-24 lg:px-16 lg:py-32">
        <p className="mb-6 text-[10px] tracking-[0.25em] text-[#a88a58]">
          ABOUT ESTORA REALTY
        </p>

        <h1 className="max-w-4xl font-serif text-5xl leading-tight sm:text-7xl">
          A different perspective on
          <span className="italic text-[#a88a58]"> luxury living.</span>
        </h1>

        <p className="mt-10 max-w-2xl text-sm leading-8 text-[#77766f]">
          ESTORA REALTY is a fictional premium real estate brand concept
          inspired by Dubai's luxury property market. Our vision is to
          represent refined spaces, thoughtful design and exceptional
          property experiences.
        </p>
      </section>

      <section className="grid gap-0 lg:grid-cols-2">
        <div
          className="min-h-[350px] bg-cover bg-center lg:min-h-[550px]"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1400')",
          }}
        />

        <div className="flex flex-col justify-center bg-[#252722] px-8 py-16 text-white sm:px-16">
          <p className="mb-5 text-[10px] tracking-[0.25em] text-[#c5a777]">
            OUR PHILOSOPHY
          </p>
          <h2 className="font-serif text-4xl leading-tight sm:text-5xl">
            More than property.
            <span className="italic text-[#c5a777]"> A way of life.</span>
          </h2>
          <p className="mt-7 text-sm leading-8 text-white/65">
            We believe a home is more than an address. It is a reflection
            of ambition, personality and the moments that make life meaningful.
            ESTORA REALTY brings this philosophy into every part of its
            brand experience.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-[1400px] px-6 py-24 lg:px-16 lg:py-28">
        <div className="mb-14 text-center">
          <p className="mb-4 text-[10px] tracking-[0.25em] text-[#a88a58]">
            WHAT DEFINES US
          </p>
          <h2 className="font-serif text-4xl sm:text-5xl">
            Our Core Values
          </h2>
        </div>

        <div className="grid gap-10 sm:grid-cols-3">
          <div className="border-t border-[#a88a58] pt-7">
            <span className="font-serif text-3xl text-[#a88a58]">01</span>
            <h3 className="mt-5 font-serif text-2xl">Excellence</h3>
            <p className="mt-4 text-sm leading-7 text-[#77766f]">
              A commitment to quality, detail and a refined experience.
            </p>
          </div>

          <div className="border-t border-[#a88a58] pt-7">
            <span className="font-serif text-3xl text-[#a88a58]">02</span>
            <h3 className="mt-5 font-serif text-2xl">Integrity</h3>
            <p className="mt-4 text-sm leading-7 text-[#77766f]">
              Building confidence through transparency and thoughtful service.
            </p>
          </div>

          <div className="border-t border-[#a88a58] pt-7">
            <span className="font-serif text-3xl text-[#a88a58]">03</span>
            <h3 className="mt-5 font-serif text-2xl">Innovation</h3>
            <p className="mt-4 text-sm leading-7 text-[#77766f]">
              Combining modern design with a forward-thinking property experience.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-[#ebe8e0] px-6 py-20 text-center">
        <p className="mb-5 text-[10px] tracking-[0.25em] text-[#a88a58]">
          DISCOVER YOUR NEXT CHAPTER
        </p>
        <h2 className="font-serif text-4xl sm:text-5xl">
          Find a place to call yours.
        </h2>
        <a
          href="/#properties"
          className="mt-8 inline-block bg-[#252722] px-9 py-5 text-[10px] tracking-[0.15em] text-white hover:bg-[#a88a58]"
        >
          EXPLORE PROPERTIES ↗
        </a>
      </section>

      <footer className="px-6 py-8 text-center text-[10px] tracking-[0.15em] text-[#77766f]">
        © 2026 ESTORA REALTY · CONCEPT PROJECT
      </footer>
    </main>
  );
}
