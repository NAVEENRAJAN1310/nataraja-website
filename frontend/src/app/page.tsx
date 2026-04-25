import Link from "next/link";

export default function Home() {
  return (
    <section className="w-full min-h-[85vh] flex flex-col justify-center items-center text-center px-6 bg-brand-cream relative overflow-hidden">
      <div className="z-10 max-w-4xl mx-auto space-y-8">
        <p className="text-sm tracking-[0.3em] uppercase text-brand-gold">Since 1989</p>
        <h1 className="font-serif text-5xl md:text-7xl font-bold text-brand-maroon leading-tight">
          Pioneers in the art of hard-boiled confectionery.
        </h1>
        <p className="text-xl text-brand-cocoa/80 max-w-2xl mx-auto italic font-serif">
          &ldquo;Three decades of crafting sweetness — one kettle, one batch, one tradition at a time.&rdquo;
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-6">
          <Link
            href="/products"
            className="px-8 py-3 bg-brand-maroon text-brand-cream font-semibold rounded hover:bg-brand-cocoa transition-colors"
          >
            View Our Products
          </Link>
          <Link
            href="/about"
            className="px-8 py-3 border-2 border-brand-maroon text-brand-maroon font-semibold rounded hover:bg-brand-gold/10 transition-colors"
          >
            About Us
          </Link>
        </div>
      </div>
    </section>
  );
}
