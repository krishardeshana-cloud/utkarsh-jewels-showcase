import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { ArrowDown, ArrowRight, ArrowUpRight, Menu, Search, ShoppingBag, Sparkles, X } from "lucide-react";

import { Button } from "@/components/ui/button";
import campaignImage from "@/assets/dark-campaign.jpg.asset.json";
import earringsImage from "@/assets/emerald-earrings.jpg.asset.json";
import pendantImage from "@/assets/emerald-pendant.jpg.asset.json";
import portraitImage from "@/assets/emerald-portrait.jpg.asset.json";
import heroImage from "@/assets/hero-necklace.jpg.asset.json";

type Category = "Rings" | "Necklaces" | "Earrings" | "Diamonds";

const collectionItems: Record<Category, { name: string; note: string; image: string; alt: string }[]> = {
  Rings: [
    { name: "The Heirloom Ring", note: "Sculpted in light", image: campaignImage.url, alt: "Gemstone ring styled against a dark sculptural backdrop" },
    { name: "A Study in Green", note: "Natural character", image: pendantImage.url, alt: "Emerald pendant with a fine gold chain" },
    { name: "The Keepsake", note: "Made to be treasured", image: portraitImage.url, alt: "Model wearing emerald jewelry" },
    { name: "Modern Heirlooms", note: "An enduring point of view", image: earringsImage.url, alt: "Pair of emerald drop earrings" },
  ],
  Necklaces: [
    { name: "The Emerald Line", note: "A luminous statement", image: heroImage.url, alt: "Model wearing a statement emerald necklace" },
    { name: "The Solstice Pendant", note: "A singular stone", image: pendantImage.url, alt: "Emerald pendant on a fine chain" },
    { name: "The Keepsake", note: "Made to be treasured", image: portraitImage.url, alt: "Model wearing emerald jewelry" },
    { name: "Modern Heirlooms", note: "An enduring point of view", image: campaignImage.url, alt: "Emerald jewelry styled against dark fabric" },
  ],
  Earrings: [
    { name: "The Emerald Drop", note: "A little unexpected", image: earringsImage.url, alt: "Emerald drop earrings with gold settings" },
    { name: "The Solstice Pendant", note: "A singular stone", image: pendantImage.url, alt: "Emerald pendant on a fine chain" },
    { name: "The Keepsake", note: "Made to be treasured", image: portraitImage.url, alt: "Model wearing emerald jewelry" },
    { name: "Modern Heirlooms", note: "An enduring point of view", image: heroImage.url, alt: "Emerald statement necklace" },
  ],
  Diamonds: [
    { name: "The Lightcatcher", note: "Every facet considered", image: campaignImage.url, alt: "Gemstone jewelry against a dark sculptural backdrop" },
    { name: "The Solstice Pendant", note: "A singular stone", image: pendantImage.url, alt: "Pendant with a vivid green center stone" },
    { name: "The Keepsake", note: "Made to be treasured", image: portraitImage.url, alt: "Model wearing fine jewelry" },
    { name: "Modern Heirlooms", note: "An enduring point of view", image: earringsImage.url, alt: "Emerald earrings with sparkling accents" },
  ],
};

const categories: Category[] = ["Rings", "Necklaces", "Earrings", "Diamonds"];

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Utkarsh Jewels — The Art of Adornment" },
      { name: "description", content: "Discover Utkarsh Jewels: expressive emerald pieces, considered forms, and modern heirlooms made to be treasured." },
      { property: "og:title", content: "Utkarsh Jewels — The Art of Adornment" },
      { property: "og:description", content: "Expressive emerald pieces, considered forms, and modern heirlooms made to be treasured." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  const [activeCategory, setActiveCategory] = useState<Category>("Earrings");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const closeMenu = () => setMobileMenuOpen(false);

  return (
    <main className="overflow-hidden bg-background text-foreground">
      <div className="announcement flex min-h-7 items-center justify-center px-4 text-center text-[10px] uppercase">
        A new expression of heirloom jewellery <span className="mx-2">·</span> Utkarsh Jewels
      </div>

      <header className="site-header relative z-20 flex h-[68px] items-center justify-between px-5 md:px-10">
        <a href="#top" className="wordmark flex flex-col leading-none" aria-label="Utkarsh Jewels home" onClick={closeMenu}>
          <span>UTKARSH</span>
          <span className="wordmark-sub">JEWELS</span>
        </a>

        <nav className="hidden items-center gap-8 md:flex" aria-label="Main navigation">
          <a className="nav-link" href="#collections">Shop</a>
          <a className="nav-link" href="#signature">Collections</a>
          <a className="nav-link" href="#story">Our story</a>
        </nav>

        <div className="flex items-center gap-1">
          <Button asChild size="icon" variant="ghost" className="h-9 w-9" aria-label="Explore pieces">
            <a href="#signature"><Search aria-hidden="true" /></a>
          </Button>
          <Button asChild size="icon" variant="ghost" className="hidden h-9 w-9 sm:inline-flex" aria-label="Shop the collection">
            <a href="#collections"><ShoppingBag aria-hidden="true" /></a>
          </Button>
          <Button
            size="icon"
            variant="ghost"
            className="h-9 w-9 md:hidden"
            aria-label={mobileMenuOpen ? "Close navigation" : "Open navigation"}
            aria-expanded={mobileMenuOpen}
            onClick={() => setMobileMenuOpen((open) => !open)}
          >
            {mobileMenuOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
          </Button>
        </div>

        {mobileMenuOpen && (
          <nav className="mobile-menu absolute inset-x-0 top-full flex flex-col px-6 py-5 md:hidden" aria-label="Mobile navigation">
            <a href="#collections" onClick={closeMenu}>Shop</a>
            <a href="#signature" onClick={closeMenu}>Collections</a>
            <a href="#story" onClick={closeMenu}>Our story</a>
          </nav>
        )}
      </header>

      <section id="top" className="hero relative isolate flex items-end">
        <img className="hero-image absolute inset-0 -z-10 h-full w-full object-cover" src={heroImage.url} alt="Model wearing an emerald statement necklace" />
        <div className="hero-wash absolute inset-0 -z-10" />

        <div className="hero-note absolute right-6 top-8 hidden w-44 md:block lg:right-10 lg:top-10">
          <img className="aspect-[4/3] w-full object-cover" src={pendantImage.url} alt="Emerald pendant on a fine gold chain" />
          <p className="mt-2 text-[10px] leading-relaxed">A singular stone.<br />A story all your own.</p>
        </div>

        <div className="hero-content grid w-full items-end gap-6 px-6 pb-8 md:grid-cols-[1fr_auto] md:px-10 md:pb-10">
          <div>
            <p className="eyebrow mb-3">Jewellery with a point of view</p>
            <h1 className="font-editorial text-[clamp(3.4rem,7vw,6.8rem)] leading-[0.83]">The art of<br />adornment</h1>
          </div>
          <div className="flex items-end justify-between gap-5 md:flex-col md:items-end md:pb-1">
            <Button asChild className="cta-button h-10 rounded-full px-6 text-[10px] uppercase">
              <a href="#collections">Explore <ArrowUpRight aria-hidden="true" /></a>
            </Button>
            <p className="hidden text-right text-[10px] uppercase leading-relaxed md:block">Distinctive forms.<br />Timeless elegance.</p>
          </div>
        </div>
        <a href="#pieces" className="hero-scroll absolute bottom-9 right-6 hidden items-center gap-2 text-[9px] uppercase md:flex">
          Discover <ArrowDown className="size-3" aria-hidden="true" />
        </a>
      </section>

      <section id="pieces" className="pieces-section px-6 py-16 md:px-10 md:py-24">
        <div className="section-intro grid gap-8 border-b border-border pb-8 md:grid-cols-[1fr_2fr_1fr] md:items-end">
          <p className="eyebrow">01 / A closer look</p>
          <h2 className="font-editorial text-4xl leading-[0.92] md:text-6xl">Pieces with<br className="hidden md:block" /> presence</h2>
          <p className="max-w-xs text-xs leading-relaxed text-muted-foreground md:justify-self-end">Created to be noticed. Chosen to feel like you.</p>
        </div>
        <div className="feature-grid grid gap-5 pt-8 md:grid-cols-[1fr_1.7fr_0.9fr] md:items-end md:gap-8 md:pt-12">
          <div className="flex h-full flex-col justify-between gap-8 md:pb-7">
            <p className="max-w-[190px] text-sm leading-relaxed">Every form, every stone, every detail—considered with intention.</p>
            <a href="#collections" className="text-[10px] uppercase underline underline-offset-4">Discover the collection <ArrowRight className="ml-1 inline size-3" aria-hidden="true" /></a>
          </div>
          <a href="#signature" className="feature-main group relative block overflow-hidden">
            <img className="aspect-[1/1.08] w-full object-cover transition-transform duration-700 group-hover:scale-[1.025]" src={earringsImage.url} alt="Emerald drop earrings with gold settings" />
            <span className="image-caption flex justify-between py-3 text-[10px] uppercase"><span>Emerald drop earrings</span><span>01 / 04</span></span>
          </a>
          <a href="#signature" className="feature-side group block md:pb-8">
            <img className="aspect-[0.85/1] w-full object-cover transition-transform duration-700 group-hover:scale-[1.025]" src={pendantImage.url} alt="Emerald pendant on a fine gold chain" />
            <span className="image-caption mt-3 block text-[10px] uppercase">The Solstice pendant <ArrowUpRight className="ml-2 inline size-3" aria-hidden="true" /></span>
          </a>
        </div>
        <div className="new-collection mt-12 flex items-end justify-between border-t border-border pt-5 md:mt-20 md:pt-8">
          <p className="font-editorial text-6xl leading-none md:text-8xl">New <span className="text-muted-foreground/40">perspective</span></p>
          <a href="#collections" className="hidden items-center gap-2 pb-2 text-[10px] uppercase md:flex">View all pieces <ArrowUpRight className="size-3" aria-hidden="true" /></a>
        </div>
      </section>

      <section id="story" className="campaign relative isolate overflow-hidden px-6 py-16 text-primary-foreground md:px-10 md:py-20">
        <img className="campaign-image absolute inset-0 -z-10 h-full w-full object-cover" src={campaignImage.url} alt="Emerald jewelry styled against a dark sculptural backdrop" />
        <div className="campaign-shade absolute inset-0 -z-10" />
        <div className="flex min-h-[430px] flex-col justify-between md:min-h-[560px]">
          <div className="grid gap-8 md:grid-cols-[2fr_1fr]">
            <h2 className="max-w-3xl font-editorial text-4xl uppercase leading-[0.95] md:text-6xl">Beauty in every detail.<br />Crafted to last a lifetime.</h2>
            <p className="max-w-xs text-xs leading-relaxed md:justify-self-end">The pieces we keep close become part of our stories. Make yours unforgettable.</p>
          </div>
          <div className="flex items-end justify-between">
            <a href="#signature" className="inline-flex items-center gap-2 text-[10px] uppercase">Discover our story <ArrowUpRight className="size-3" aria-hidden="true" /></a>
            <p className="font-editorial text-5xl italic md:text-7xl">Est. with intention</p>
          </div>
        </div>
      </section>

      <section id="collections" className="category-section px-6 py-16 md:px-10 md:py-24">
        <div className="grid gap-8 md:grid-cols-[1fr_1.4fr] md:items-end">
          <h2 className="font-editorial text-4xl leading-[0.95] md:text-5xl">Discover your<br />kind of luxury</h2>
          <p className="max-w-sm text-xs leading-relaxed text-muted-foreground md:justify-self-end">Explore expressive forms and thoughtful details, made to feel entirely your own.</p>
        </div>
        <div className="category-layout mt-10 grid gap-8 border-t border-border pt-6 md:mt-14 md:grid-cols-[minmax(150px,0.8fr)_2fr] md:gap-12">
          <div className="flex flex-row gap-2 overflow-x-auto md:flex-col md:gap-0" role="tablist" aria-label="Jewelry categories">
            {categories.map((category) => (
              <Button
                key={category}
                type="button"
                role="tab"
                aria-selected={activeCategory === category}
                variant="ghost"
                className={`category-tab shrink-0 justify-start rounded-none px-0 text-left font-editorial text-3xl md:text-4xl ${activeCategory === category ? "category-tab-active" : "text-muted-foreground"}`}
                onClick={() => setActiveCategory(category)}
              >
                {category}
              </Button>
            ))}
          </div>
          <div className="grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-4" role="tabpanel" aria-label={`${activeCategory} pieces`}>
            {collectionItems[activeCategory].map((item, index) => (
              <a href="#signature" key={`${activeCategory}-${item.name}`} className={`category-item group block ${index === 0 ? "category-item-featured" : ""}`}>
                <img className="aspect-[0.8/1] w-full object-cover transition-transform duration-700 group-hover:scale-[1.025]" src={item.image} alt={item.alt} />
                <span className="mt-2 block text-[10px] uppercase">{item.name}</span>
                <span className="mt-1 block text-[10px] text-muted-foreground">{item.note}</span>
              </a>
            ))}
          </div>
        </div>
      </section>

      <section id="signature" className="signature-section px-6 py-16 md:px-10 md:py-24">
        <div className="flex flex-col justify-between gap-6 border-t border-border pt-6 md:flex-row md:items-end md:pt-8">
          <p className="eyebrow">02 / Signatures</p>
          <div className="md:max-w-[470px]">
            <h2 className="font-editorial text-4xl leading-[0.95] md:text-6xl">Distinctive forms.<br />Timeless elegance.</h2>
            <p className="mt-4 max-w-xs text-xs leading-relaxed text-muted-foreground">A collection of enduring silhouettes, made for the moments that matter.</p>
          </div>
          <Button asChild variant="outline" className="h-10 w-fit rounded-full px-5 text-[10px] uppercase">
            <a href="#collections">Shop the collection <ArrowUpRight aria-hidden="true" /></a>
          </Button>
        </div>
        <div className="signature-grid mt-10 grid grid-cols-2 gap-3 md:mt-14 md:grid-cols-4 md:gap-4">
          {collectionItems[activeCategory].map((item, index) => (
            <a href="#collections" key={`signature-${activeCategory}-${item.name}`} className="group block">
              <div className="overflow-hidden">
                <img className="aspect-[0.85/1] w-full object-cover transition-transform duration-700 group-hover:scale-[1.025]" src={item.image} alt={item.alt} />
              </div>
              <div className="flex items-start justify-between gap-2 pt-3">
                <div>
                  <p className="text-[10px] uppercase">{item.name}</p>
                  <p className="mt-1 text-[10px] text-muted-foreground">{item.note}</p>
                </div>
                <span className="text-[10px]">0{index + 1}</span>
              </div>
            </a>
          ))}
        </div>
        <div className="signature-end mt-16 flex items-end justify-between border-t border-border pt-6 md:mt-24 md:pt-8">
          <p className="font-editorial text-6xl leading-none md:text-8xl">Signature</p>
          <p className="hidden max-w-xs text-xs leading-relaxed text-muted-foreground md:block">Considered details. A lasting impression. Pieces to hold on to.</p>
          <a href="#top" className="text-[10px] uppercase underline underline-offset-4">Back to top</a>
        </div>
      </section>

      <footer className="site-footer px-6 pb-8 pt-12 text-primary-foreground md:px-10 md:pt-16">
        <div className="footer-top grid gap-10 md:grid-cols-[1.3fr_1fr_1fr]">
          <div>
            <p className="footer-wordmark font-editorial">Utkarsh</p>
            <div className="mt-8 max-w-sm">
              <p className="eyebrow">A note from us</p>
              <p className="mt-2 text-xs leading-relaxed">Thoughtful design, expressive stones, and the pleasure of finding a piece that feels like yours.</p>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-8 text-xs">
            <div>
              <p className="eyebrow mb-4">Explore</p>
              <a className="footer-link" href="#collections">Rings</a>
              <a className="footer-link" href="#collections">Necklaces</a>
              <a className="footer-link" href="#collections">Earrings</a>
              <a className="footer-link" href="#collections">Diamonds</a>
            </div>
            <div>
              <p className="eyebrow mb-4">Discover</p>
              <a className="footer-link" href="#story">Our story</a>
              <a className="footer-link" href="#pieces">Craft & detail</a>
              <a className="footer-link" href="#signature">Signature pieces</a>
            </div>
          </div>
          <div className="md:justify-self-end">
            <p className="eyebrow mb-4">Follow along</p>
            <a className="footer-social" href="https://www.instagram.com/" aria-label="Instagram"><Sparkles className="size-4" aria-hidden="true" /> Instagram <ArrowUpRight className="size-3" aria-hidden="true" /></a>
            <p className="mt-8 max-w-[220px] text-xs leading-relaxed text-primary-foreground/70">A considered collection for the everyday and the unforgettable.</p>
          </div>
        </div>
        <div className="mt-12 flex flex-col justify-between gap-3 border-t border-primary-foreground/20 pt-4 text-[9px] uppercase text-primary-foreground/70 md:flex-row">
          <p>© 2026 Utkarsh Jewels</p>
          <p>Made for the moments that matter</p>
        </div>
      </footer>
    </main>
  );
}
