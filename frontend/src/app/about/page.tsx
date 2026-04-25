export default function About() {
  return (
    <div className="max-w-4xl mx-auto py-20 px-8">
      <p className="text-sm tracking-[0.3em] uppercase text-brand-gold mb-4">About Us</p>
      <h1 className="font-serif text-5xl text-brand-maroon mb-10 leading-tight">
        A Tamil Nadu sweets tradition, since 1989.
      </h1>

      <div className="space-y-6 text-lg text-brand-cocoa/85 leading-relaxed">
        <p>
          Nataraja Sweets has been manufacturing chocolates and confectionery since 1989. From a single kitchen in Tamil Nadu, we have grown into a trusted name across the state — supplying retailers, distributors, and families with sweets made the traditional way.
        </p>
        <p>
          We are <span className="font-semibold text-brand-maroon">pioneers in hard-boiled confectionery</span>, with over three decades of expertise in cooking, forming, and finishing premium hard-boiled candies. Our recipes have been refined through generations, and our process balances time-honoured craft with modern food safety standards.
        </p>
        <p>
          Alongside our chocolates and hard-boiled sweets, we also produce traditional Tamil Nadu snacks — including <span className="font-semibold text-brand-maroon">Kadalai Mittai</span>, <span className="font-semibold text-brand-maroon">Ellu Mittai</span>, and other regional favourites that carry the flavour of home.
        </p>
        <p>
          Today, our sweets reach customers across Tamil Nadu through a growing network of partners. We remain a family-run business, committed to the same standards of quality and care that have defined us since day one.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-16 text-center">
        <div className="bg-brand-cream/60 border border-brand-gold/30 rounded-xl p-8">
          <div className="font-serif text-4xl text-brand-maroon mb-2">1989</div>
          <div className="text-sm uppercase tracking-wider text-brand-cocoa/70">Established</div>
        </div>
        <div className="bg-brand-cream/60 border border-brand-gold/30 rounded-xl p-8">
          <div className="font-serif text-4xl text-brand-maroon mb-2">Tamil Nadu</div>
          <div className="text-sm uppercase tracking-wider text-brand-cocoa/70">Statewide Reach</div>
        </div>
        <div className="bg-brand-cream/60 border border-brand-gold/30 rounded-xl p-8">
          <div className="font-serif text-4xl text-brand-maroon mb-2">Pioneer</div>
          <div className="text-sm uppercase tracking-wider text-brand-cocoa/70">Hard-Boiled Sweets</div>
        </div>
      </div>
    </div>
  );
}
