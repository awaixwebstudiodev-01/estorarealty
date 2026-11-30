"use client";

import { useState } from "react";

const properties = [
  {
    name: "The Palm Residence",
    location: "Palm Jumeirah, Dubai",
    type: "Villa",
    priceValue: 12500000,
    price: "AED 12,500,000",
    beds: "4 Beds",
    baths: "5 Baths",
    area: "4,200 sqft",
    image:
      "https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=1000&q=85",
    tag: "FEATURED",
  },
  {
    name: "Azure Waterfront Villa",
    location: "Dubai Marina, Dubai",
    type: "Villa",
    priceValue: 8900000,
    price: "AED 8,900,000",
    beds: "3 Beds",
    baths: "4 Baths",
    area: "3,100 sqft",
    image:
      "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1000&q=85",
    tag: "EXCLUSIVE",
  },
  {
    name: "The Modern Estate",
    location: "Emirates Hills, Dubai",
    type: "Villa",
    priceValue: 18750000,
    price: "AED 18,750,000",
    beds: "5 Beds",
    baths: "6 Baths",
    area: "6,500 sqft",
    image:
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1000&q=85",
    tag: "NEW LISTING",
  },
];

export default function Home() {
  const [location, setLocation] = useState("All locations");
const [propertyType, setPropertyType] = useState("All properties");
const [priceRange, setPriceRange] = useState("Any price");
const [searchApplied, setSearchApplied] = useState(false);
const [menuOpen, setMenuOpen] = useState(false);
const filteredProperties = properties.filter((property) => {
  const locationMatch =
    location === "All locations" ||
    property.location.startsWith(location);

  const typeMatch =
    propertyType === "All properties" ||
    property.type === propertyType;

  const priceMatch =
    priceRange === "Any price" ||
    (priceRange === "Below AED 5M" &&
      property.priceValue < 5000000) ||
    (priceRange === "AED 5M – 10M" &&
      property.priceValue >= 5000000 &&
      property.priceValue <= 10000000) ||
    (priceRange === "AED 10M+" &&
      property.priceValue > 10000000);

  return locationMatch && typeMatch && priceMatch;
});
  return (
    <main className="min-h-screen bg-[#f8f7f4] text-[#252722]">
      {/* Navigation */}
      <header className="relative z-20 border-b border-[#252722]/10 bg-[#f8f7f4]">
        <div className="mx-auto flex max-w-[1400px] items-center justify-between px-6 py-5 lg:px-12">
          <a href="#" className="text-2xl font-semibold tracking-[0.16em]">
            ESTORA<span className="text-[#a88a58]">.</span>
            <span className="mt-1 block text-[9px] tracking-[0.42em] text-[#77766f]">
              REALTY
            </span>
          </a>

          <nav className="hidden items-center gap-9 text-[12px] tracking-[0.12em] md:flex">
  <a href="/" className="transition hover:text-[#a88a58]">HOME</a>
  <a href="/#properties" className="transition hover:text-[#a88a58]">PROPERTIES</a>
  <a href="/about" className="transition hover:text-[#a88a58]">ABOUT</a>
  <a href="/#contact" className="transition hover:text-[#a88a58]">CONTACT</a>
  <button
  onClick={() => setMenuOpen(!menuOpen)}
  className="text-sm tracking-widest md:hidden"
>
  {menuOpen ? "CLOSE ✕" : "MENU ☰"}
</button>
</nav>
{menuOpen && (
  <div className="absolute left-0 top-full z-50 flex w-full flex-col gap-6 border-t border-[#252722]/10 bg-[#f8f7f4] px-6 py-8 text-sm tracking-widest md:hidden">
    <a href="/" onClick={() => setMenuOpen(false)}>HOME</a>
    <a href="/#properties" onClick={() => setMenuOpen(false)}>PROPERTIES</a>
    <a href="/about" onClick={() => setMenuOpen(false)}>ABOUT</a>
    <a href="/#contact" onClick={() => setMenuOpen(false)}>CONTACT</a>
  </div>
)}
          <a
            href="#contact"
            className="bg-[#252722] px-5 py-3 text-[10px] tracking-[0.15em] text-white transition hover:bg-[#a88a58]"
          >
            GET IN TOUCH ↗
          </a>
        </div>
      </header>

      {/* Hero */}
      <section className="mx-auto grid max-w-[1400px] gap-10 px-6 pb-16 pt-12 lg:grid-cols-[0.85fr_1.15fr] lg:items-center lg:px-12 lg:pb-24 lg:pt-20">
        <div className="relative z-10">
          <p className="mb-7 flex items-center gap-3 text-[10px] tracking-[0.3em] text-[#a88a58]">
            <span className="h-px w-9 bg-[#a88a58]" />
            DISCOVER EXCEPTIONAL LIVING
          </p>

          <h1 className="max-w-xl font-serif text-5xl leading-[1.12] tracking-[-0.04em] sm:text-6xl lg:text-[76px]">
            Find a place
            <br />
            <span className="italic text-[#a88a58]">beyond</span> the
            <br />
            ordinary.
          </h1>

          <p className="mt-8 max-w-md text-sm leading-7 text-[#77766f]">
            Discover extraordinary properties and timeless architecture.
            Your next chapter begins with a place worth calling home.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-6">
            <a
              href="#properties"
              className="bg-[#252722] px-8 py-4 text-[10px] tracking-[0.17em] text-white transition hover:bg-[#a88a58]"
            >
              EXPLORE PROPERTIES ↗
            </a>
            <a href="#about" className="text-xs text-[#55564f] hover:text-[#a88a58]">
              Discover our story →
            </a>
          </div>

          <div className="mt-16 grid max-w-md grid-cols-3 border-t border-[#252722]/15 pt-7">
            <div>
              <p className="font-serif text-3xl">250<span className="text-[#a88a58]">+</span></p>
              <p className="mt-2 text-[9px] tracking-[0.12em] text-[#77766f]">PROPERTIES</p>
            </div>
            <div>
              <p className="font-serif text-3xl">18</p>
              <p className="mt-2 text-[9px] tracking-[0.12em] text-[#77766f]">LOCATIONS</p>
            </div>
            <div>
              <p className="font-serif text-3xl">12<span className="text-[#a88a58]">+</span></p>
              <p className="mt-2 text-[9px] tracking-[0.12em] text-[#77766f]">YEARS EXPERIENCE</p>
            </div>
          </div>
        </div>

        <div className="relative">
          <div
            className="min-h-[420px] bg-cover bg-center sm:min-h-[550px] lg:min-h-[620px]"
            style={{
              backgroundImage:
                "url('https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=1800&q=90')",
            }}
          />
          <div className="absolute bottom-5 left-5 bg-[#f8f7f4] px-6 py-5 sm:bottom-8 sm:left-8">
            <p className="text-[9px] tracking-[0.2em] text-[#a88a58]">CURATED LIVING</p>
            <p className="mt-2 font-serif text-xl">Spaces that inspire.</p>
          </div>
          <div className="absolute right-0 top-0 bg-[#a88a58] px-5 py-4 text-[9px] tracking-[0.2em] text-white">
            DUBAI · UAE
          </div>
        </div>
      </section>

      {/* Search */}
      <section className="mx-auto max-w-[1400px] px-6 lg:px-12">
        <div className="grid gap-5 bg-white p-6 shadow-sm sm:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_auto] lg:items-end lg:p-8">
          <div>
            <label className="mb-3 block text-[9px] tracking-[0.2em] text-[#a88a58]">
              LOCATION
            </label>
            <select
  value={location}
  onChange={(e) => setLocation(e.target.value)}
  className="w-full border-b border-[#252722]/20 bg-transparent pb-3 text-sm outline-none"
>
  <option>All locations</option>
  <option>Palm Jumeirah</option>
  <option>Dubai Marina</option>
  <option>Emirates Hills</option>
</select>
          </div>
          <div>
            <label className="mb-3 block text-[9px] tracking-[0.2em] text-[#a88a58]">
              PROPERTY TYPE
            </label>
            <select
  value={propertyType}
  onChange={(e) => setPropertyType(e.target.value)}
  className="w-full border-b border-[#252722]/20 bg-transparent pb-3 text-sm outline-none"
>
  <option>All properties</option>
  <option>Villa</option>
  <option>Apartment</option>
  <option>Penthouse</option>
</select>
          </div>
          <div>
            <label className="mb-3 block text-[9px] tracking-[0.2em] text-[#a88a58]">
              PRICE RANGE
            </label>
            <select
  value={priceRange}
  onChange={(e) => setPriceRange(e.target.value)}
  className="w-full border-b border-[#252722]/20 bg-transparent pb-3 text-sm outline-none"
>
  <option>Any price</option>
  <option>Below AED 5M</option>
  <option>AED 5M – 10M</option>
  <option>AED 10M+</option>
</select>
          </div>
          <button
  onClick={() => {
    setSearchApplied(true);
    document
      .getElementById("properties")
      ?.scrollIntoView({ behavior: "smooth" });
  }}
  className="bg-[#252722] px-9 py-4 text-center text-[10px] tracking-[0.15em] text-white hover:bg-[#a88a58]"
>
  SEARCH ↗
</button>
        </div>
      </section>

      {/* Properties */}
      <section id="properties" className="mx-auto max-w-[1400px] px-6 py-24 lg:px-12 lg:py-32">
        <div className="mb-12 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
          <div>
            <p className="mb-4 text-[10px] tracking-[0.25em] text-[#a88a58]">
              OUR COLLECTION
            </p>
            <h2 className="font-serif text-4xl sm:text-5xl">
              Exceptional properties.
            </h2>
            <p className="mt-4 text-sm text-[#77766f]">
              Explore a collection of carefully selected residences.
            </p>
          </div>
          <a href="#properties" className="text-xs tracking-wider hover:text-[#a88a58]">
            VIEW ALL PROPERTIES ↗
          </a>
        </div>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {filteredProperties.map((property) => (
            <article key={property.name} className="group">
              <div className="relative h-[270px] overflow-hidden bg-[#e8e5de]">
                <div
                  className="h-full w-full bg-cover bg-center transition duration-700 group-hover:scale-105"
                  style={{ backgroundImage: `url('${property.image}')` }}
                />
                <span className="absolute left-4 top-4 bg-[#f8f7f4] px-4 py-2 text-[9px] tracking-[0.15em]">
                  {property.tag}
                </span>
                <span className="absolute bottom-4 right-4 bg-[#252722]/80 px-3 py-2 text-[10px] text-white">
                  {property.location}
                </span>
              </div>

              <div className="border-b border-[#252722]/15 py-6">
                <div className="flex items-start justify-between gap-3">
                  <h3 className="font-serif text-2xl">{property.name}</h3>
                  <span className="whitespace-nowrap text-sm font-medium text-[#a88a58]">
                    {property.price}
                  </span>
                </div>
                <p className="mt-3 text-xs text-[#77766f]">
                  {property.beds} &nbsp; · &nbsp; {property.baths} &nbsp; · &nbsp; {property.area}
                </p>
                <a
  href={`/properties/${
    property.name === "The Palm Residence"
      ? "the-palm-residence"
      : property.name === "Azure Waterfront Villa"
      ? "azure-waterfront-villa"
      : "the-modern-estate"
  }`}
  className="mt-6 inline-block border-b border-[#a88a58] pb-2 text-[10px] tracking-[0.15em] text-[#a88a58] hover:text-[#252722]"
>
  VIEW PROPERTY ↗
</a>
                <a
                  href="#contact"
                  className="mt-6 inline-block text-[10px] tracking-[0.15em] hover:text-[#a88a58]"
                >
                  ENQUIRE NOW ↗
                </a>
              </div>
            </article>
          ))}
          {filteredProperties.length === 0 && (
  <div className="col-span-full py-16 text-center">
    <h3 className="font-serif text-3xl">
      No properties found.
    </h3>
    <p className="mt-3 text-sm text-[#77766f]">
      Try changing your search filters.
    </p>
    <button
      onClick={() => {
        setLocation("All locations");
        setPropertyType("All properties");
        setPriceRange("Any price");
      }}
      className="mt-6 border border-[#252722] px-6 py-3 text-xs"
    >
      CLEAR FILTERS
    </button>
  </div>
)}
        </div>
      </section>

      {/* About */}
      <section id="about" className="bg-[#252722] text-white">
        <div className="mx-auto grid max-w-[1400px] gap-12 px-6 py-20 lg:grid-cols-2 lg:items-center lg:px-12 lg:py-28">
          <div
            className="min-h-[350px] bg-cover bg-center sm:min-h-[480px]"
            style={{
              backgroundImage:
                "url('https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=1200&q=85')",
            }}
          />
          <div className="lg:pl-12">
            <p className="mb-5 text-[10px] tracking-[0.25em] text-[#c3a879]">
              THE ESTORA EXPERIENCE
            </p>
            <h2 className="font-serif text-4xl leading-tight sm:text-5xl">
              More than a property.
              <br />
              <span className="italic text-[#c3a879]">A way of living.</span>
            </h2>
            <p className="mt-7 max-w-lg text-sm leading-8 text-white/60">
              At Estora Realty, we believe the right property is more than an
              address. It is where architecture, lifestyle and possibility
              come together. We make discovering exceptional spaces a
              thoughtful and personal experience.
            </p>
            <a
              href="#contact"
              className="mt-9 inline-block border border-[#c3a879] px-8 py-4 text-[10px] tracking-[0.16em] text-[#c3a879] transition hover:bg-[#c3a879] hover:text-[#252722]"
            >
              GET TO KNOW US ↗
            </a>
          </div>
        </div>
      </section>

      
{/* Contact */}
<section
  id="contact"
  className="mx-auto max-w-[900px] px-6 py-24 lg:py-28"
>
  <div className="text-center">
    <p className="mb-5 text-[10px] tracking-[0.25em] text-[#a88a58]">
      YOUR NEXT CHAPTER STARTS HERE
    </p>
    <h2 className="font-serif text-4xl sm:text-6xl">
      Let's find your <span className="italic text-[#a88a58]">place.</span>
    </h2>
    <p className="mx-auto mt-5 max-w-md text-sm leading-7 text-[#77766f]">
      Have a property in mind? Share your details and our team will get in touch.
    </p>
  </div>

  <form
    action="mailto:hello@estorarealty.example"
    method="POST"
    encType="text/plain"
    className="mt-12 grid gap-6 sm:grid-cols-2"
  >
    <div>
      <label className="mb-2 block text-xs">Full Name</label>
      <input
        type="text"
        name="Name"
        placeholder="Your full name"
        required
        className="w-full border-b border-[#252722]/20 bg-transparent py-3 text-sm outline-none focus:border-[#a88a58]"
      />
    </div>

    <div>
      <label className="mb-2 block text-xs">Email Address</label>
      <input
        type="email"
        name="Email"
        placeholder="Your email"
        required
        className="w-full border-b border-[#252722]/20 bg-transparent py-3 text-sm outline-none focus:border-[#a88a58]"
      />
    </div>

    <div>
      <label className="mb-2 block text-xs">Phone Number</label>
      <input
        type="tel"
        name="Phone"
        placeholder="+971..."
        className="w-full border-b border-[#252722]/20 bg-transparent py-3 text-sm outline-none focus:border-[#a88a58]"
      />
    </div>

    <div>
      <label className="mb-2 block text-xs">Interested In</label>
      <select
        name="Property"
        className="w-full border-b border-[#252722]/20 bg-transparent py-3 text-sm outline-none focus:border-[#a88a58]"
      >
        <option value="">Select a property</option>
        <option>The Palm Residence</option>
        <option>Azure Waterfront Villa</option>
        <option>The Modern Estate</option>
        <option>Other Property</option>
      </select>
    </div>

    <div className="sm:col-span-2">
      <label className="mb-2 block text-xs">Your Message</label>
      <textarea
        name="Message"
        rows={4}
        placeholder="Tell us what you are looking for..."
        required
        className="w-full resize-none border-b border-[#252722]/20 bg-transparent py-3 text-sm outline-none focus:border-[#a88a58]"
      />
    </div>

    <div className="sm:col-span-2">
      <button
        type="submit"
        className="w-full bg-[#252722] px-10 py-5 text-[10px] tracking-[0.18em] text-white transition hover:bg-[#a88a58]"
      >
        SEND ENQUIRY ↗
      </button>
    </div>
  </form>
</section>


     
{/* Footer */}
<footer className="bg-[#252722] px-6 py-12 text-white lg:px-12">
  <div className="mx-auto grid max-w-[1400px] gap-10 sm:grid-cols-2 lg:grid-cols-4">
    <div>
      <p className="text-2xl tracking-[0.15em]">
        ESTORA<span className="text-[#c3a879]">.</span>
      </p>
      <p className="mt-1 text-[9px] tracking-[0.35em] text-white/50">
        REALTY
      </p>
      <p className="mt-5 max-w-xs text-xs leading-6 text-white/50">
        A refined perspective on luxury real estate and exceptional living.
      </p>
    </div>

    <div>
      <h3 className="mb-5 text-[10px] tracking-[0.2em] text-[#c3a879]">
        EXPLORE
      </h3>
      <div className="flex flex-col gap-3 text-xs text-white/65">
        <a href="/" className="hover:text-white">Home</a>
        <a href="/#properties" className="hover:text-white">Properties</a>
        <a href="/about" className="hover:text-white">About Us</a>
        <a href="/#contact" className="hover:text-white">Contact</a>
      </div>
    </div>

    <div>
      <h3 className="mb-5 text-[10px] tracking-[0.2em] text-[#c3a879]">
        CONTACT
      </h3>
      <p className="text-xs leading-7 text-white/65">
        Dubai, United Arab Emirates
      </p>
      <a href="mailto:hello@estorarealty.example" className="text-xs text-white/65 hover:text-white">
        hello@estorarealty.example
      </a>
    </div>

    <div>
      <h3 className="mb-5 text-[10px] tracking-[0.2em] text-[#c3a879]">
        INFORMATION
      </h3>
      <div className="flex flex-col gap-3 text-xs text-white/65">
        <a href="/privacy" className="hover:text-white">Privacy Policy</a>
        <a href="/terms" className="hover:text-white">Terms & Conditions</a>
      </div>
    </div>
  </div>

  <div className="mx-auto mt-12 flex max-w-[1400px] flex-col justify-between gap-4 border-t border-white/10 pt-7 sm:flex-row">
    <p className="text-[10px] text-white/40">
      © 2026 ESTORA REALTY. ALL RIGHTS RESERVED.
    </p>
    <a href="#" className="text-[10px] tracking-wider text-[#c3a879]">
      BACK TO TOP ↑
    </a>
  </div>
  <p className="mt-5 text-center text-[9px] tracking-wider text-white/30">
    FICTIONAL BRAND · PORTFOLIO CONCEPT PROJECT
  </p>
</footer>
    </main>
  );
}