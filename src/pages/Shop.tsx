import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import shopHero from "@/assets/shop-interior.jpg";

const rawBrands = [
  {
    name: "Big Country Raw",
    tag: "Ontario-made, family-run, since 2007",
    bg: "bg-[hsl(15_55%_45%)]",
    text: "text-cream",
    tagText: "text-cream/80",
    rotate: "-rotate-1",
  },
  {
    name: "Bold by Nature",
    tag: "Single-protein recipes, simple ingredients",
    bg: "bg-[hsl(80_20%_30%)]",
    text: "text-cream",
    tagText: "text-cream/80",
    rotate: "rotate-1",
  },
  {
    name: "Back 2 Raw",
    tag: "Locally sourced Canadian proteins",
    bg: "bg-[hsl(30_18%_55%)]",
    text: "text-charcoal",
    tagText: "text-charcoal/75",
    rotate: "-rotate-1",
  },
  {
    name: "Iron Will",
    tag: "Award-winning, vet-approved raw nutrition",
    bg: "bg-[hsl(150_25%_22%)]",
    text: "text-cream",
    tagText: "text-cream/80",
    rotate: "rotate-1",
  },
];

const moreCards = [
  {
    title: "A Wall of Chews",
    accent: "Chews",
    body: "Bully sticks, antlers, dehydrated everything. The good stuff that actually keeps them busy.",
    span: "lg:col-span-8",
    feature: true,
  },
  {
    title: "Enrichment Activities",
    body: "Puzzle toys, lick mats, snuffle mats — for the dogs whose brains need a workout too.",
    span: "lg:col-span-4",
  },
  {
    title: "Treats, Treats, Treats",
    body: "From training treats to high-value rewards. We taste-test (well, the dogs do).",
    span: "lg:col-span-4",
  },
  {
    title: "Bosco & Roxy's Cookies",
    accent: "Cookies",
    body: "Gourmet, hand-decorated, almost too pretty to feed. Almost.",
    span: "lg:col-span-8",
    feature: true,
  },
  {
    title: "Grooming Supplies",
    body: "The same shampoos and tools we use in our salon — now available to take home.",
    span: "lg:col-span-6",
  },
  {
    title: "Birthday Bashes",
    body: "Cake mixes, party treats, toys. Because every dog deserves a proper birthday.",
    span: "lg:col-span-6",
  },
];

const PawDivider = () => (
  <div className="flex justify-center py-2 bg-background">
    <div className="flex items-center gap-3">
      <span className="block h-px w-[60px] bg-border" />
      <svg viewBox="0 0 24 24" className="w-4 h-4 text-muted-foreground/60" fill="currentColor" aria-hidden="true">
        <ellipse cx="6" cy="9" rx="1.6" ry="2.2" />
        <ellipse cx="10" cy="6" rx="1.6" ry="2.2" />
        <ellipse cx="14" cy="6" rx="1.6" ry="2.2" />
        <ellipse cx="18" cy="9" rx="1.6" ry="2.2" />
        <path d="M12 11c-3 0-5 2.4-5 4.8 0 1.8 1.4 2.7 3 2.7 1 0 1.4-.4 2-.4s1 .4 2 .4c1.6 0 3-.9 3-2.7 0-2.4-2-4.8-5-4.8z" />
      </svg>
      <span className="block h-px w-[60px] bg-border" />
    </div>
  </div>
);

const Eyebrow = ({ children, className = "" }: { children: React.ReactNode; className?: string }) => (
  <p className={`font-body uppercase tracking-[0.25em] text-xs text-muted-foreground mb-4 ${className}`}>
    {children}
  </p>
);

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

    {/* SECTION 2 — CURATED */}
    <section className="py-20 md:py-28 bg-cream">
      <div className="container mx-auto px-4 text-center max-w-[700px]">
        <Eyebrow className="italic font-display normal-case tracking-[0.3em] text-sm">Our Approach</Eyebrow>
        <h2 className="font-display text-3xl md:text-5xl text-foreground mb-6">
          Curated, <span className="italic">not crammed.</span>
        </h2>
        <p className="text-muted-foreground text-lg leading-relaxed">
          Most pet stores stock whatever sells. We stock what we'd feed our own dogs — and we do. Every brand on our shelves is here because it earned its spot. Ethically sourced. Independently owned where possible. Canadian when we can get it. No fillers, no compromises, no big-box noise. Come see for yourself.
        </p>
        <div className="mx-auto mt-10 h-[2px] w-10 bg-primary" />
      </div>
    </section>

    <PawDivider />

    {/* SECTION 3 — DRY FOOD */}
    <section className="py-20 md:py-28 bg-beige">
      <div className="container mx-auto px-4 max-w-5xl text-center">
        <Eyebrow>Dry Food</Eyebrow>
        <h2 className="font-display text-3xl md:text-5xl text-foreground mb-12">
          We Stand Behind One Brand. <span className="italic">Hard.</span>
        </h2>

        <div className="bg-background rounded-lg shadow-warm border border-border p-8 md:p-12 text-left">
          <div className="grid md:grid-cols-2 gap-10 items-center">
            <div>
              <p className="font-display italic text-5xl md:text-6xl text-primary leading-none">Open Farm</p>
            </div>
            <div className="space-y-3">
              {["Proudly Canadian", "Certified Humane", "Certified B Corp"].map((b) => (
                <div key={b} className="flex items-center gap-3 border border-border rounded-full px-4 py-2">
                  <svg className="w-4 h-4 text-primary flex-shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M20 6 9 17l-5-5" />
                  </svg>
                  <span className="font-body text-sm text-foreground">{b}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-10 pt-8 border-t border-border grid sm:grid-cols-2 gap-6">
            <div>
              <p className="font-body text-xs tracking-[0.2em] text-primary mb-1">HIGHER QUALITY</p>
              <p className="font-display text-xl text-foreground mb-1">RawMix</p>
              <p className="text-muted-foreground text-sm">Higher quality, raw-coated kibble for picky pups and health-first feeders.</p>
            </div>
            <div>
              <p className="font-body text-xs tracking-[0.2em] text-primary mb-1">EVERYDAY</p>
              <p className="font-display text-xl text-foreground mb-1">Ancient Grains</p>
              <p className="text-muted-foreground text-sm">A great everyday option with wholesome whole grains.</p>
            </div>
          </div>
        </div>

        <p className="text-muted-foreground text-lg leading-relaxed mt-10 max-w-3xl mx-auto">
          <span className="italic text-foreground">Open Farm is the only major pet food brand in Canada that's both a Certified B Corp and Certified Humane.</span> Every ingredient is traceable back to its source — right down to the farm. It's the brand we recommend most often, and the one we trust to feed our own pack.
        </p>
      </div>
    </section>

    <PawDivider />

    {/* PULL QUOTE */}
    <section className="py-10 md:py-[60px] bg-charcoal">
      <div className="container mx-auto px-4 text-center max-w-4xl">
        <p className="font-display italic text-cream text-3xl md:text-5xl lg:text-6xl leading-tight">
          "If we wouldn't feed it to our own dogs, we won't sell it to yours."
        </p>
        <p className="font-body text-cream/60 text-lg mt-8 tracking-wide">— Jessie</p>
      </div>
    </section>

    <PawDivider />

    {/* SECTION 4 — RAW FOOD */}
    <section className="py-20 md:py-28 bg-cream">
      <div className="container mx-auto px-4 max-w-6xl">
        <div className="text-center mb-14">
          <Eyebrow>Raw Food</Eyebrow>
          <h2 className="font-display text-3xl md:text-5xl text-foreground mb-4">Raw Food</h2>
          <p className="text-muted-foreground text-lg">
            For dogs thriving on a raw diet — or pet parents ready to make the switch.
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {rawBrands.map((b) => (
            <div
              key={b.name}
              className={`${b.bg} ${b.rotate} rounded-lg p-7 shadow-card border border-black/5 transition-transform hover:rotate-0 hover:scale-[1.02]`}
            >
              <p className={`font-display italic text-2xl md:text-3xl ${b.text} mb-3 leading-tight`}>{b.name}</p>
              <p className={`font-body text-sm ${b.tagText}`}>{b.tag}</p>
            </div>
          ))}
        </div>
        <p className="text-center italic text-muted-foreground mt-12">
          Not sure if raw is right for your dog? Ask Jessie — she'll walk you through it. No pressure, no upsell.
        </p>
      </div>
    </section>

    <PawDivider />

    {/* SECTION 5 — FREEZER */}
    <section className="py-20 md:py-28 bg-[hsl(210_25%_92%)]">
      <div className="container mx-auto px-4 max-w-5xl text-center">
        <Eyebrow>Cold Storage</Eyebrow>
        <h2 className="font-display text-3xl md:text-5xl text-foreground mb-12">Also in the Freezer</h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
          {[
            {
              name: "Goat Milk",
              icon: (
                <svg viewBox="0 0 48 48" className="w-12 h-12 mx-auto" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M20 6h8v6l3 4v24a2 2 0 0 1-2 2H19a2 2 0 0 1-2-2V16l3-4z" />
                  <line x1="17" y1="22" x2="31" y2="22" />
                </svg>
              ),
            },
            {
              name: "Quail Eggs",
              icon: (
                <svg viewBox="0 0 48 48" className="w-12 h-12 mx-auto" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                  <ellipse cx="24" cy="26" rx="11" ry="15" />
                  <circle cx="20" cy="22" r="1.2" fill="currentColor" />
                  <circle cx="27" cy="28" r="1.2" fill="currentColor" />
                  <circle cx="22" cy="33" r="1.2" fill="currentColor" />
                </svg>
              ),
            },
            {
              name: "Raw Bones",
              icon: (
                <svg viewBox="0 0 48 48" className="w-12 h-12 mx-auto" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M11 14c0-3 2-5 5-5s5 2 5 4l9 9c0-2 2-4 5-4s5 2 5 5-2 5-5 5c0 3-2 5-5 5s-5-2-5-5l-9-9c0 3-2 5-5 5s-5-2-5-5 2-5 5-5z" />
                </svg>
              ),
            },
          ].map((item) => (
            <div key={item.name} className="bg-background rounded-lg p-8 shadow-card border border-border">
              <div className="text-primary mb-4">{item.icon}</div>
              <p className="font-display italic text-2xl text-foreground">{item.name}</p>
            </div>
          ))}
        </div>

        <p className="text-muted-foreground text-lg leading-relaxed max-w-[600px] mx-auto">
          The little extras that make a big difference. Goat milk supports gut health. Quail eggs are a single-ingredient superfood. Raw bones keep teeth clean and brains busy. All stocked, always fresh.
        </p>
      </div>
    </section>

    <PawDivider />

    {/* SECTION 6 — EVERYTHING ELSE */}
    <section className="py-20 md:py-28 bg-cream">
      <div className="container mx-auto px-4 max-w-6xl">
        <div className="text-center mb-12">
          <Eyebrow>The Rest</Eyebrow>
          <h2 className="font-display text-3xl md:text-5xl text-foreground">
            And a Whole Lot <span className="italic">More</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {moreCards.map((c) => {
            const featureClasses = c.feature
              ? "bg-beige p-9 md:p-10"
              : "bg-background p-7";
            return (
              <div
                key={c.title}
                className={`${c.span} ${featureClasses} rounded-lg shadow-card border border-border`}
              >
                <h3
                  className={`font-display ${c.feature ? "text-2xl md:text-3xl" : "text-xl"} text-foreground mb-2`}
                >
                  {c.feature && c.accent
                    ? c.title.replace(c.accent, "")
                    : c.title}
                  {c.feature && c.accent && (
                    <span className="italic">{c.accent}</span>
                  )}
                </h3>
                <p className="text-muted-foreground leading-relaxed">{c.body}</p>
              </div>
            );
          })}
        </div>

        <div className="mt-14 mx-auto max-w-3xl bg-primary text-primary-foreground rounded-full px-6 py-4 flex flex-col sm:flex-row items-center justify-center gap-4 shadow-warm text-center">
          <span className="font-body text-xs tracking-[0.2em] uppercase border border-primary-foreground/40 rounded-full px-3 py-1">
            Coming Soon
          </span>
          <span className="font-body text-base md:text-lg">
            Custom AFTE-branded leashes. Limited run. Ask about the waitlist.
          </span>
        </div>
      </div>
    </section>

    <PawDivider />

    {/* SECTION 7 — CTA */}
    <section className="py-24 md:py-28 bg-beige relative overflow-hidden">
      <div className="absolute -top-20 -right-20 w-80 h-80 rounded-full bg-primary/5" />
      <div className="absolute -bottom-16 -left-16 w-60 h-60 rounded-full bg-primary/5" />
      <div className="container mx-auto px-4 relative z-10 text-center max-w-3xl">
        <Eyebrow>Drop In</Eyebrow>
        <h2 className="font-display text-4xl md:text-6xl text-foreground mb-6">
          Come See What's <span className="italic">On the Shelf.</span>
        </h2>
        <p className="text-muted-foreground text-lg leading-relaxed mb-10 max-w-2xl mx-auto">
          No appointment needed. No pressure. Drop in during open hours, ask Jessie anything, and bring your dog if you'd like. We'll have the kettle on.
        </p>
        <div className="flex flex-col sm:flex-row gap-6 justify-center">
          <a
            href="#contact"
            className="inline-block px-12 py-4 rounded-lg bg-primary text-primary-foreground font-bold text-lg tracking-wide hover:bg-primary/90 transition-all shadow-xl hover:shadow-2xl hover:-translate-y-0.5"
          >
            Visit Us
          </a>
          <a
            href="#contact"
            className="inline-block px-12 py-4 rounded-lg border-2 border-primary text-primary font-bold text-lg tracking-wide hover:bg-primary/10 transition-all"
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
