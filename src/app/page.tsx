import {
  ArrowRight, BadgeCheck, Crown, Flame, Gamepad2, Gem, Instagram,
  MessageCircle, Shield, Sparkles, Star, Sword, Zap
} from 'lucide-react';
import Header from '@/components/Header';
import ProductCard from '@/components/ProductCard';
import { supabase, isSupabaseConfigured } from '@/lib/supabase';
import type { Product } from '@/lib/types';

const discord = process.env.NEXT_PUBLIC_DISCORD_URL || 'https://discord.gg/ab4gWB8D9x';
const instagram = process.env.NEXT_PUBLIC_INSTAGRAM_URL || 'https://instagram.com/marian.officiall_/';

async function getProducts(): Promise<Product[]> {
  if (!isSupabaseConfigured) return [];
  const { data } = await supabase.from('products').select('*').order('created_at', { ascending: false });
  return (data || []) as Product[];
}

const highlights = [
  { icon: Crown, title: 'Bundle-uri OG', text: 'Ținute rare și colecții vechi.' },
  { icon: Sword, title: 'Evo Guns', text: 'Arme evoluate și skin-uri speciale.' },
  { icon: Gem, title: 'Diamante', text: 'Detalii clare despre fiecare cont.' },
  { icon: Star, title: 'Elite Pass', text: 'Conturi cu pass-uri din sezoane vechi.' },
];

export default async function Home() {
  const products = await getProducts();

  return <>
    <Header />
    <main className="overflow-hidden">
      <section className="hero-section relative isolate">
        <div className="hero-grid" />
        <div className="orb orb-one" />
        <div className="orb orb-two" />
        <div className="orb orb-three" />
        <div className="container relative z-10 grid min-h-[690px] items-center gap-14 py-20 lg:grid-cols-[1.05fr_.95fr]">
          <div className="hero-copy">
            <div className="eyebrow-pill"><span className="live-dot" /> MARKETPLACE FREE FIRE <Sparkles size={14} /></div>
            <h1 className="hero-title">Nu doar un cont.<br /><span className="gradient-text">Un nivel nou.</span></h1>
            <p className="mt-6 max-w-xl text-base leading-8 text-white/60 sm:text-lg">
              Descoperă conturi Free Fire cu bundle-uri rare, Evo Guns, Elite Pass-uri vechi și colecții care ies în evidență.
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <a className="btn-primary btn-shine" href="#conturi">Explorează marketplace-ul <ArrowRight size={17} /></a>
              <a className="btn-secondary" href={discord} target="_blank" rel="noreferrer"><MessageCircle size={17} /> Comunitatea Discord</a>
            </div>
            <div className="hero-proof mt-12 flex flex-wrap gap-x-7 gap-y-4 text-sm text-white/45">
              <span><BadgeCheck size={17} /> Detalii per cont</span>
              <span><Zap size={17} /> Contact direct</span>
              <span><Shield size={17} /> Discuție transparentă</span>
            </div>
          </div>

          <div className="hero-showcase relative mx-auto w-full max-w-[520px]">
            <div className="showcase-ring" />
            <div className="showcase-card">
              <div className="showcase-top"><span className="brand-mini">MM<span>.</span> EXCLUSIVE</span><span className="showcase-status"><i /> LIVE MARKET</span></div>
              <div className="showcase-art">
                <div className="art-glow" />
                <div className="art-emblem"><Crown size={58} strokeWidth={1.4} /></div>
                <div className="art-kicker">THE COLLECTION</div>
                <div className="art-title">RARE<br /><span>LEGACY</span></div>
                <div className="art-subtitle">FREE FIRE ACCOUNT MARKET</div>
                <div className="art-sparks"><i /><i /><i /><i /><i /><i /></div>
              </div>
              <div className="showcase-bottom"><div><span className="tiny-label">CURATED FOR PLAYERS</span><strong>MARIAN MARKET</strong></div><div className="showcase-stamp"><Star size={13} fill="currentColor" /> PREMIUM</div></div>
            </div>
            <div className="float-chip float-chip-left"><Crown size={17} /><span><b>OG COLLECTION</b><small>Rare finds</small></span></div>
            <div className="float-chip float-chip-right"><Flame size={17} /><span><b>NEW DROPS</b><small>Check catalog</small></span></div>
          </div>
        </div>
        <div className="hero-bottom-fade" />
      </section>

      <div className="ticker-wrap" aria-label="MARIAN MARKET highlights">
        <div className="ticker-track">
          {Array.from({ length: 2 }).map((_, i) => <div className="ticker-group" key={i}>
            <span>RARE BUNDLES</span><i>✦</i><span>EVO GUNS</span><i>✦</i><span>OLD ELITE PASSES</span><i>✦</i><span>OG ACCOUNTS</span><i>✦</i><span>MARIAN MARKET</span><i>✦</i>
          </div>)}
        </div>
      </div>

      <section className="container py-24">
        <div className="section-heading">
          <div><div className="section-kicker">WHAT'S INSIDE</div><h2 className="section-title">Colecții care <span className="gradient-text">contează.</span></h2></div>
          <p>Explorează ce poți găsi în marketplace. Fiecare cont are propriile detalii și imagini.</p>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {highlights.map(({ icon: Icon, title, text }, i) => <div className="feature-tile" key={title} style={{ animationDelay: `${i * 100}ms` }}>
            <div className="feature-icon"><Icon size={22} /></div><h3>{title}</h3><p>{text}</p><span className="feature-index">0{i + 1}</span>
          </div>)}
        </div>
      </section>

      <section className="vault-section relative overflow-hidden">
        <div className="vault-lines" />
        <div className="container relative z-10 grid items-center gap-10 py-20 lg:grid-cols-[.9fr_1.1fr]">
          <div>
            <div className="section-kicker gold-kicker"><Crown size={14} /> THE SPECIAL DROP</div>
            <h2 className="vault-title">THE OG<br /><span>VAULT.</span></h2>
            <p className="mt-5 max-w-lg text-sm leading-7 text-white/55 sm:text-base">Un spațiu dedicat conturilor cu istoric: bundle-uri vechi, Elite Pass-uri din sezoane trecute și obiecte greu de întâlnit. Când apare ceva special, îl găsești aici în catalog.</p>
            <a className="vault-button mt-8" href="#conturi">Descoperă colecția <ArrowRight size={17} /></a>
          </div>
          <div className="vault-display">
            <div className="vault-card vault-card-back"><span>ARCHIVE / 01</span><Crown size={34} /></div>
            <div className="vault-card vault-card-front">
              <div className="vault-card-top"><span>MM / ARCHIVE</span><span>LIMITED FINDS</span></div>
              <div className="vault-crown"><Crown size={72} strokeWidth={1.1} /></div>
              <div className="vault-word">OLD<br />SCHOOL</div>
              <div className="vault-card-bottom"><span>RARE COLLECTION</span><span>MM.001</span></div>
            </div>
            <div className="vault-orbit orbit-a" /><div className="vault-orbit orbit-b" />
          </div>
        </div>
      </section>

      <section id="conturi" className="container scroll-mt-24 py-24">
        <div className="mb-12 flex flex-wrap items-end justify-between gap-5">
          <div><div className="section-kicker">LIVE CATALOG</div><h2 className="section-title">Conturi <span className="gradient-text">disponibile.</span></h2><p className="mt-3 max-w-xl text-sm leading-6 text-white/45">Conturile sunt împărțite automat în funcție de prețul setat în ADMIN.</p></div>
          <span className="product-count"><span className="live-dot" /> {products.length} PRODUSE</span>
        </div>
        <div className="catalog-groups">
          <div className="catalog-group catalog-standard">
            <div className="catalog-heading"><div><div className="section-kicker">PURPLE COLLECTION</div><h3>STANDARD <span>COLLECTION</span></h3><p>Conturi cu prețuri între 10 € și 200 €</p></div><span className="catalog-range">10 € — 200 €</span></div>
            {products.filter(p => Number(p.price) >= 10 && Number(p.price) <= 200).length ? <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{products.filter(p => Number(p.price) >= 10 && Number(p.price) <= 200).map(p => <ProductCard key={p.id} product={p} />)}</div> : <div className="catalog-empty"><Gamepad2 className="mx-auto mb-3 text-violet-300" size={27}/><strong>STANDARD ACCOUNTS</strong><p>{isSupabaseConfigured ? 'Nu există momentan conturi între 10 € și 200 €.' : 'Conectează Supabase pentru a afișa aici conturile între 10 € și 200 €.'}</p></div>}
          </div>
          <div className="catalog-group catalog-exclusive mt-16">
            <div className="exclusive-glow" />
            <div className="catalog-heading"><div><div className="section-kicker gold-kicker"><Crown size={14} /> PRIVATE COLLECTION</div><h3>GOLD <span>EXCLUSIVE</span></h3><p>Conturi premium, cu prețuri de peste 200 €</p></div><span className="catalog-range">PESTE 200 €</span></div>
            {products.filter(p => Number(p.price) > 200).length ? <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{products.filter(p => Number(p.price) > 200).map(p => <div className="premium-product" key={p.id}><div className="premium-ribbon"><Crown size={12} /> EXCLUSIVE</div><ProductCard product={p} /></div>)}</div> : <div className="catalog-empty premium-empty"><Crown className="mx-auto mb-3" size={27} /><h4>THE GOLD VAULT</h4><p>{isSupabaseConfigured ? 'Conturile de peste 200 € vor apărea aici automat.' : 'Conectează Supabase pentru a afișa aici conturile premium de peste 200 €.'}</p></div>}
          </div>
        </div>
      </section>

      <section id="cum-cumperi" className="steps-section border-y border-white/5 py-24">
        <div className="container">
          <div className="mx-auto mb-14 max-w-xl text-center"><div className="section-kicker justify-center">NO CONFUSION</div><h2 className="section-title">Trei pași. <span className="gradient-text">Atât.</span></h2><p className="mt-3 text-sm text-white/45">Proces simplu, cu toate detaliile discutate înainte de cumpărare.</p></div>
          <div className="grid gap-4 md:grid-cols-3">
            {[['01','Alege contul','Intră în catalog și verifică pozele, descrierea și prețul.'],['02','Discută cu noi','Contactează-ne pe Discord sau Instagram și menționează contul.'],['03','Confirmă detaliile','Verifică disponibilitatea și condițiile înainte de orice plată.']].map(([n,t,d]) => <div className="step-card" key={n}><span className="step-number">{n}</span><div><h3>{t}</h3><p>{d}</p></div><ArrowRight className="step-arrow" size={18} /></div>)}
          </div>
        </div>
      </section>

      <section id="contact" className="container py-24">
        <div className="contact-panel">
          <div className="contact-orb" />
          <div className="relative z-10"><div className="section-kicker justify-center">LET'S CONNECT</div><h2 className="section-title">Ai găsit ceva <span className="gradient-text">interesant?</span></h2><p className="mx-auto mt-4 max-w-lg text-sm leading-7 text-white/55">Scrie-ne pentru disponibilitate, poze suplimentare și informații despre contul care te interesează.</p><div className="mt-8 flex flex-wrap justify-center gap-3"><a className="btn-primary btn-shine" href={discord} target="_blank" rel="noreferrer"><MessageCircle size={17} /> Intră pe Discord</a><a className="btn-secondary" href={instagram} target="_blank" rel="noreferrer"><Instagram size={17} /> @marian.officiall_</a></div></div>
          <div className="contact-corner">M<br />M</div>
        </div>
      </section>
    </main>
    <footer className="site-footer"><div className="container flex flex-wrap items-center justify-between gap-4"><a href="/" className="footer-brand">MARIAN <span>MARKET.</span></a><span>© {new Date().getFullYear()} MARIAN MARKET. Toate drepturile rezervate.</span><div className="flex items-center gap-5"><a href="/admin">ADMIN</a><span>Independent Free Fire marketplace</span></div></div></footer>
  </>;
}
