export const instant = false;

type Property = {
  name: string;
  location: string;
  price: string;
  beds: string;
  baths: string;
  area: string;
  image: string;
  tag: string;
  description: string;
};

const properties: Record<string, Property> = {
  "the-palm-residence": {
    name: "The Palm Residence",
    location: "Palm Jumeirah, Dubai",
    price: "AED 12,500,000",
    beds: "4 Bedrooms",
    baths: "5 Bathrooms",
    area: "3,200 sq.ft.",
    tag: "EXCLUSIVE",
    image: "https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=1800",
    description:
      "Experience refined luxury in this elegant Palm Jumeirah residence. Designed with spacious interiors, premium finishes and beautiful surroundings, this sample property represents sophisticated Dubai living.",
  },
  "azure-waterfront-villa": {
    name: "Azure Waterfront Villa",
    location: "Dubai Marina, Dubai",
    price: "AED 8,900,000",
    beds: "3 Bedrooms",
    baths: "4 Bathrooms",
    area: "2,600 sq.ft.",
    tag: "FEATURED",
    image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1800",
    description:
      "Discover contemporary waterfront living in this elegant sample villa. Open spaces, modern architecture and a premium location create an inviting luxury lifestyle.",
  },
  "the-modern-estate": {
    name: "The Modern Estate",
    location: "Emirates Hills, Dubai",
    price: "AED 18,750,000",
    beds: "5 Bedrooms",
    baths: "6 Bathrooms",
    area: "4,500 sq.ft.",
    tag: "PREMIUM",
    image: "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=1800",
    description:
      "A statement of modern luxury, this sample Emirates Hills estate features generous living spaces, contemporary design and an exclusive residential setting.",
  },
};

export default async function PropertyDetails({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const property = properties[slug];

  if (!property) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#f8f7f4] px-6">
        <div className="text-center">
          <h1 className="font-serif text-4xl">Property Not Found</h1>
          <a href="/" className="mt-6 inline-block text-sm underline">
            Back to Home
          </a>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#f8f7f4] text-[#252722]">
      <header className="flex items-center justify-between border-b border-[#252722]/10 px-6 py-6 lg:px-16">
        <a href="/" className="font-serif text-2xl tracking-[0.15em]">
          ESTORA <span className="text-[#a88a58]">REALTY</span>
        </a>
        <a
          href="/#properties"
          className="text-xs tracking-[0.15em] hover:text-[#a88a58]"
        >
          BACK TO PROPERTIES
        </a>
      </header>

      <section className="mx-auto max-w-[1400px] px-6 py-12 lg:px-16 lg:py-20">
        <p className="mb-5 text-[10px] tracking-[0.25em] text-[#a88a58]">
          ESTORA REALTY / PROPERTY COLLECTION
        </p>

        <div className="grid gap-10 lg:grid-cols-[1.4fr_0.8fr]">
          <div>
            <div
              className="h-[350px] bg-cover bg-center sm:h-[520px]"
              style={{ backgroundImage: `url('${property.image}')` }}
            />
            <p className="mt-3 text-[9px] tracking-[0.15em] text-[#77766f]">
              CONCEPT PROJECT · SAMPLE PROPERTY
            </p>
          </div>

          <div className="flex flex-col justify-center">
            <span className="mb-5 text-[10px] tracking-[0.2em] text-[#a88a58]">
              {property.tag}
            </span>

            <h1 className="font-serif text-4xl leading-tight sm:text-5xl">
              {property.name}
            </h1>

            <p className="mt-4 text-sm text-[#77766f]">
              {property.location}
            </p>

            <p className="mt-8 font-serif text-3xl text-[#a88a58]">
              {property.price}
            </p>

            <div className="mt-8 grid grid-cols-2 gap-5 border-y border-[#252722]/15 py-6 text-sm">
              <p>{property.beds}</p>
              <p>{property.baths}</p>
              <p>{property.area}</p>
            </div>

            <h2 className="mt-8 font-serif text-2xl">Property Overview</h2>
            <p className="mt-4 text-sm leading-7 text-[#77766f]">
              {property.description}
            </p>

            <a
              href="mailto:hello@estorarealty.example?subject=Property%20Enquiry"
              className="mt-8 bg-[#252722] px-8 py-5 text-center text-[10px] tracking-[0.2em] text-white hover:bg-[#a88a58]"
            >
              ENQUIRE ABOUT THIS PROPERTY ↗
            </a>
          </div>
        </div>
      </section>

      <footer className="border-t border-[#252722]/10 px-6 py-8 text-center text-[10px] tracking-[0.15em] text-[#77766f]">
        © 2026 ESTORA REALTY · CONCEPT PROJECT · SAMPLE PROPERTY DATA
      </footer>
    </main>
  );
}
