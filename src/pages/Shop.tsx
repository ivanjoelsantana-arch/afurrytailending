import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import shopHero from "@/assets/shop-interior.jpg";

const rawBrands = [
  { name: "Big Country Raw", tag: "Ontario-made, family-run, since 2007" },
  { name: "Bold by Nature", tag: "Single-protein recipes, simple ingredients" },
  { name: "Back 2 Raw", tag: "Locally sourced Canadian proteins" },
  { name: "Iron Will", tag: "Award-winning, vet-approved raw nutrition" },
];

const moreCards = [
  { title: "A Wall of Chews", body: "Bully sticks, antlers, dehydrated everything. The good stuff that actually keeps them busy." },
  { title: "Enrichment Activities", body: "Puzzle toys, lick mats, snuffle mats — for the dogs whose brains need a workout too." },
  { title: "Treats, Treats, Treats", body: "From training treats to high-value rewards. We taste-test (well, the dogs do)." },
  { title: "Bosco & Roxy's Cookies", body: "Gourmet, hand-decorated, almost too pretty to feed. Almost." },
  { title: "Grooming Supplies", body: "The same shampoos and tools we use in our salon — now available to take home." },
  { title: "Birthday Bashes", body: "Cake mixes, party treats, toys. Because every dog deserves a proper birthday." },
];

const Shop = () => (
  <main className="overflow-hidden">
    <Navbar />

    {/* HERO */}
    <section className="relative min-h-[70vh] flex items-center justify-center mt-14">
      <img src={shopHero} alt="A Furry Tail Ending shop interior" className="absolute inset-0 w-full h-full object-cover" />
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse at center, rgba(0,0,0,0.65) 0%, rgba(0,0,0,0.55) 45%, rgba(0,0,0,0.35) 100%)",
        }}
      />
      <div className="relative z-10 text-center px-4 max-w-4xl mx-auto py-24">
        <h1
          className="font-display text-4xl md:text-6xl lg:text-7xl text-cream leading-tight mb-6"
          style={{ textShadow: "0px 2px 8px rgba(0,0,0,0.5)" }}
        >
          Wait — you didn't know we <span className="italic font-medium">sell this?</span>
        </h1>
        <p
          className="text-cream/90 font-body text-lg md:text-xl max-w-2xl mx-auto"
          style={{ textShadow: "0px 2px 8px rgba(0,0,0,0.5)" }}
        >
          Premium dog food, treats, toys, and everything in between. Hand-picked by Jessie. Stocked on our shelves. Ready when you are.
        </p>
      </div>
    </section>

    {/* INTRO */}
    <section className="py-20 md:py-28 bg-background">
      <div className="container mx-auto px-4 text-center max-w-[700px]">
        <h2 className="font-display text-3xl md:text-5xl text-foreground mb-6">
          Curated, <span className="italic">not crammed.</span>
        </h2>
        <p className="text-muted-foreground text-lg leading-relaxed">
          Most pet stores stock whatever sells. We stock what we'd feed our own dogs — and we do. Every brand on our shelves is here because it earned its spot. Ethically sourced. Independently owned where possible. Canadian when we can get it. No fillers, no compromises, no big-box noise. Come see for yourself.
        </p>
      </div>
    </section>

    {/* DRY FOOD */}
    <section className="py-20 md:py-28 bg-cream">
      <div className="container mx-auto px-4 max-w-6xl">
        <h2 className="font-display text-3xl md:text-5xl text-foreground mb-12">Dry Food</h2>
        <div className="grid md:grid-cols-2 gap-10 items-start">
          <div className="bg-background rounded-lg p-8 md:p-10 shadow-card border border-border">
            <h3 className="font-body font-bold tracking-widest text-sm text-primary mb-3">OPEN FARM</h3>
            <p className="font-display italic text-xl text-foreground mb-6">
              Proudly Canadian. Certified Humane. Fully traceable.
            </p>
            <ul className="space-y-4">
              <li>
                <p className="font-display text-lg text-foreground">RawMix</p>
                <p className="text-muted-foreground text-sm">Higher quality, raw-coated kibble for picky pups and health-first feeders.</p>
              </li>
              <li>
                <p className="font-display text-lg text-foreground">Ancient Grains</p>
                <p className="text-muted-foreground text-sm">A great everyday option with wholesome whole grains.</p>
              </li>
            </ul>
          </div>
          <div className="md:pt-6">
            <p className="text-muted-foreground text-lg leading-relaxed">
              Open Farm is the only major pet food brand in Canada that's both a Certified B Corp and Certified Humane. Every ingredient is traceable back to its source — right down to the farm. It's the brand we recommend most often, and the one we trust to feed our own pack.
            </p>
          </div>
        </div>
      </div>
    </section>

    {/* RAW FOOD */}
    <section className="py-20 md:py-28 bg-background">
      <div className="container mx-auto px-4 max-w-6xl">
        <div className="text-center mb-12">
          <h2 className="font-display text-3xl md:text-5xl text-foreground mb-4">Raw Food</h2>
          <p className="text-muted-foreground text-lg">
            For dogs thriving on a raw diet — or pet parents ready to make the switch.
          </p>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
          {rawBrands.map((b) => (
            <div key={b.name} className="bg-cream rounded-lg p-6 text-center shadow-card border border-border">
              <p className="font-display text-xl md:text-2xl text-foreground mb-2">{b.name}</p>
              <p className="text-muted-foreground text-sm">{b.tag}</p>
            </div>
          ))}
        </div>
        <p className="text-center italic text-muted-foreground mt-10">
          Not sure if raw is right for your dog? Ask Jessie — she'll walk you through it. No pressure, no upsell.
        </p>
      </div>
    </section>

    {/* FREEZER */}
    <section className="py-20 md:py-24 bg-beige/40">
      <div className="container mx-auto px-4 max-w-3xl text-center">
        <h2 className="font-display text-3xl md:text-4xl text-foreground mb-8">Also in the Freezer</h2>
        <div className="flex flex-wrap justify-center gap-3 md:gap-4 mb-8">
          {["Goat Milk", "Quail Eggs", "Bones"].map((item) => (
            <span key={item} className="px-6 py-2.5 rounded-full bg-background border border-border text-foreground font-body font-bold tracking-wide text-sm md:text-base shadow-card">
              {item}
            </span>
          ))}
        </div>
        <p className="text-muted-foreground text-lg leading-relaxed">
          The little extras that make a big difference. Goat milk supports gut health. Quail eggs are a single-ingredient superfood. Raw bones keep teeth clean and brains busy. All stocked, always fresh.
        </p>
      </div>
    </section>

    {/* EVERYTHING ELSE */}
    <section className="py-20 md:py-28 bg-background">
      <div className="container mx-auto px-4 max-w-6xl">
        <h2 className="font-display text-3xl md:text-5xl text-foreground text-center mb-12">
          And a Whole Lot <span className="italic">More</span>
        </h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {moreCards.map((c) => (
            <div key={c.title} className="bg-cream rounded-lg p-7 shadow-card border border-border">
              <h3 className="font-display text-xl text-foreground mb-2">{c.title}</h3>
              <p className="text-muted-foreground leading-relaxed">{c.body}</p>
            </div>
          ))}
        </div>
        <p className="text-center italic text-foreground/80 mt-12 text-lg md:text-xl">
          Coming soon: custom AFTE-branded leashes. Limited run. Ask about the waitlist.
        </p>
      </div>
    </section>

    {/* CTA */}
    <section className="py-20 md:py-24 bg-primary relative overflow-hidden">
      <div className="absolute -top-20 -right-20 w-80 h-80 rounded-full bg-primary-foreground/5" />
      <div className="absolute -bottom-16 -left-16 w-60 h-60 rounded-full bg-primary-foreground/5" />
      <div className="container mx-auto px-4 relative z-10 text-center max-w-3xl">
        <h2 className="font-display text-3xl md:text-5xl text-primary-foreground mb-6">
          Come See What's <span className="italic">On the Shelf.</span>
        </h2>
        <p className="text-primary-foreground/80 text-lg leading-relaxed mb-10 max-w-2xl mx-auto">
          No appointment needed. No pressure. Drop in during open hours, ask Jessie anything, and bring your dog if you'd like. We'll have the kettle on.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href="#contact"
            className="inline-block px-12 py-4 rounded-lg bg-primary-foreground text-primary font-bold text-lg tracking-wide hover:bg-primary-foreground/90 transition-all shadow-xl hover:shadow-2xl hover:-translate-y-0.5"
          >
            Visit Us
          </a>
          <a
            href="#contact"
            className="inline-block px-12 py-4 rounded-lg border-2 border-primary-foreground text-primary-foreground font-bold text-lg tracking-wide hover:bg-primary-foreground/10 transition-all"
          >
            Message Jessie
          </a>
        </div>
      </div>
    </section>

    <Footer />
  </main>
);

export default Shop;
