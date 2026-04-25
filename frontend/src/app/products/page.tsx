const products = [
  {
    name: "Hard-Boiled Candy",
    tagline: "Our signature craft",
    description:
      "Crystal-clear hard-boiled sweets cooked in the traditional way. Available in classic fruit and milk flavours.",
  },
  {
    name: "Kadalai Mittai",
    tagline: "A Tamil Nadu favourite",
    description:
      "Roasted groundnuts bound in golden jaggery — a timeless snack made with the same recipe for generations.",
  },
];

export default function Products() {
  return (
    <div className="max-w-6xl mx-auto py-20 px-8">
      <p className="text-sm tracking-[0.3em] uppercase text-brand-gold mb-4">Our Products</p>
      <h1 className="font-serif text-5xl text-brand-maroon mb-6 leading-tight">
        Sweets made the traditional way.
      </h1>
      <p className="text-lg text-brand-cocoa/80 mb-12 max-w-2xl">
        A small selection from our range — more coming soon.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {products.map((p) => (
          <div
            key={p.name}
            className="bg-white border border-brand-gold/30 rounded-2xl overflow-hidden shadow-sm flex flex-col"
          >
            <div className="h-64 bg-brand-cream/60 flex items-center justify-center border-b border-brand-gold/20">
              <span className="font-serif text-2xl text-brand-cocoa/30">Image Coming Soon</span>
            </div>
            <div className="p-8 flex-1 flex flex-col">
              <p className="text-xs uppercase tracking-widest text-brand-gold mb-2">{p.tagline}</p>
              <h2 className="font-serif text-3xl text-brand-maroon mb-4">{p.name}</h2>
              <p className="text-brand-cocoa/80 leading-relaxed">{p.description}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
