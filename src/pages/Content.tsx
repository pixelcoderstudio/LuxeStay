import { useMemo, useState } from "react";
import { Link, useParams, useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Search, ArrowRight, ChevronDown, MapPin, Mail, Phone, Clock, Send, Check, Share2, Heart, RotateCcw, Compass, Globe2, ShieldCheck, Sparkles, AtSign, Camera, Link2, Ticket, BedDouble, CalendarDays, Users, Trash2 } from "lucide-react";
import { ARTICLES, REVIEWS, FAQS, BRAND, hotelById, roomById, money, fmtDate } from "../data/data";
import { PageHero, SectionHeading, Reveal, Pagination, HotelCard, RoomCard, Stars, IMG } from "../components/ui";
import { StatTile } from "../components/extras";
import { useApp } from "../context/AppContext";
import { cn } from "../utils/cn";

/* ── About ────────────────────────────────────────────────── */
export function AboutPage() {
  const team = [
    ["Clara Beaumont","Founder & Editor-in-Chief",IMG.rooms[6],"Former palace-hotel GM; believes breakfast is a love language."],
    ["Daniel Reyes","Head of Curation",IMG.lobbies[1],"Has slept in 300+ hotels so you only need the best 24."],
    ["Amara Chen","Wellness Director",IMG.pools[7],"Spa rituals, sleep science and the perfect pillow menu."],
    ["Felix Moreau","Design Correspondent",IMG.rooms[2],"Chases light, marble and quiet corridors across five continents."],
  ];
  return (
    <main>
      <PageHero eyebrow="About LuxeStay" title="Hospitality with a point of view" sub="Exceptional Stays. Unforgettable Moments. We curate independent hotels worth the journey — and this template is yours to make your own." image={IMG.lobbies[0]}/>
      <section className="mx-auto grid max-w-7xl items-center gap-10 px-5 py-16 sm:px-8 lg:grid-cols-2 lg:py-24">
        <Reveal><div className="relative"><img src={IMG.hero} alt="LuxeStay partner villa at sunset" className="h-[480px] w-full rounded-[2rem] object-cover"/><img src={IMG.rooms[0]} alt="Hotel bedroom detail" className="absolute -bottom-6 -right-2 hidden h-48 w-64 rounded-3xl border-8 border-ivory object-cover shadow-luxe dark:border-charcoal sm:block lg:-right-6"/></div></Reveal>
        <div>
          <SectionHeading align="left" eyebrow="Our story" title="Born from a notebook of favourite hotels" sub="LuxeStay began as a travelling notebook — the addresses friends actually returned to. Today it is a collection of independent boutique hotels, resorts and villas, presented here as a fully editable frontend template."/>
          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            {[["Our mission","Surface exceptional, independent stays with honest pricing and human service — designed to be customised by hoteliers everywhere."],["Our vision","A world where booking direct feels as considered as the stay itself."]].map(([t,s])=>(
              <div key={t} className="rounded-3xl bg-white p-5 shadow-soft dark:bg-charcoal"><p className="flex items-center gap-2 font-display text-lg text-charcoal dark:text-ivory"><Compass size={18} className="text-gold"/>{t}</p><p className="mt-2 text-sm leading-relaxed text-muted">{s}</p></div>
            ))}
          </div>
          <Reveal delay={0.15}><p className="mt-6 text-[15px] leading-[1.85] text-charcoal/85 dark:text-ivory/85">Our hospitality philosophy is simple: design the feeling first. Light, scent, silence and small remembered gestures matter more than thread counts. Every screen in this template — from the booking wizard to the lightbox gallery — is built to honour that feeling.</p></Reveal>
        </div>
      </section>

      <section className="bg-charcoal py-14 text-white dark:bg-[#171a18]">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-8 px-5 text-center sm:px-8 lg:grid-cols-4">
          <Reveal><StatTile value={24} label="Curated hotels" note="Editable sample properties"/></Reveal>
          <Reveal delay={0.07}><StatTile value={18} label="Destinations" note="Across six continents"/></Reveal>
          <Reveal delay={0.14}><StatTile value={24} label="Room categories" note="Standard to presidential"/></Reveal>
          <Reveal delay={0.21}><StatTile value={9.3} decimals={1} suffix=" / 10" label="Avg. demo rating" note="From sample reviews"/></Reveal>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:py-24">
        <SectionHeading eyebrow="Brand values" title="What we optimise for" sub="Four values guide every property, partner and (demo) price in the collection."/>
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {[[Globe2,"Independent spirit","Character over chains — every hotel has a name, a neighbourhood and a story."],[ShieldCheck,"Honest pricing","Itemised demo taxes and fees. No dark patterns, no fake scarcity."],[Sparkles,"Considered detail","From handwritten notes to blackout serenity — the small things, done properly."],[Heart,"Guests first","Sample reviews say it best: staff who remember your name and your tea."]].map(([Icon,t,s]:any,i)=>(
            <Reveal key={t} delay={i*0.07}><div className="h-full rounded-3xl border border-beige bg-white p-6 shadow-soft transition hover:-translate-y-1 hover:shadow-luxe dark:border-white/10 dark:bg-charcoal"><span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-beige text-forest dark:bg-white/10 dark:text-gold"><Icon size={21}/></span><h3 className="font-display mt-4 text-xl text-charcoal dark:text-ivory">{t}</h3><p className="mt-2 text-sm leading-relaxed text-muted">{s}</p></div></Reveal>
          ))}
        </div>

        <div className="mt-16">
          <SectionHeading eyebrow="The people" title="Meet the curators" sub="Sample team profiles — swap in your own founders and photos."/>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {team.map(([n,r,img,bio],i)=>(
              <Reveal key={n} delay={i*0.07}><article className="group overflow-hidden rounded-3xl bg-white shadow-soft transition hover:shadow-luxe dark:bg-charcoal">
                <div className="overflow-hidden"><img src={img} alt={n} className="img-zoom h-64 w-full object-cover"/></div>
                <div className="p-5"><h3 className="font-display text-xl text-charcoal dark:text-ivory">{n}</h3><p className="mt-0.5 text-[12px] font-bold uppercase tracking-widest text-forest dark:text-gold">{r}</p><p className="mt-2 text-sm text-muted">{bio}</p></div>
              </article></Reveal>
            ))}
          </div>
        </div>

        <Reveal><div className="mt-16 rounded-[2rem] bg-forest px-7 py-12 text-center text-white dark:bg-forest-deep">
          <h2 className="font-display mx-auto max-w-2xl text-3xl sm:text-4xl">Why choose LuxeStay? <span className="italic text-gold">Start with one night.</span></h2>
          <p className="mx-auto mt-3 max-w-xl text-sm text-white/75">Browse the collection, save favourites to your wishlist, and run the demo booking wizard — every interaction works, offline-ready.</p>
          <div className="mt-7 flex flex-wrap justify-center gap-3"><Link to="/hotels" className="rounded-full bg-gold px-6 py-3 text-[12px] font-bold uppercase tracking-widest text-charcoal hover:bg-white">Explore hotels</Link><Link to="/contact" className="rounded-full border border-white/50 px-6 py-3 text-[12px] font-bold uppercase tracking-widest hover:bg-white/10">Talk to us</Link></div>
        </div></Reveal>
      </section>
    </main>
  );
}

/* ── Reviews ──────────────────────────────────────────────── */
export function ReviewsPage() {
  const [query,setQuery]=useState(""); const [hotel,setHotel]=useState("All"); const [cat,setCat]=useState("All"); const [page,setPage]=useState(1);
  const PER=6;
  const hotels=["All",...new Set(REVIEWS.map(r=>r.hotel))];
  const cats=["All",...new Set(REVIEWS.map(r=>r.category))];
  const filtered=useMemo(()=>REVIEWS.filter(r=>(hotel==="All"||r.hotel===hotel)&&(cat==="All"||r.category===cat)&&(!query||`${r.guest} ${r.title} ${r.text} ${r.hotel}`.toLowerCase().includes(query.toLowerCase()))),[query,hotel,cat]);
  const pages=Math.max(1,Math.ceil(filtered.length/PER));
  const shown=filtered.slice((page-1)*PER,page*PER);
  useMemo(()=>{ setPage(1); },[query,hotel,cat]);
  const avg=(REVIEWS.reduce((s,r)=>s+r.rating,0)/REVIEWS.length).toFixed(1);
  return (
    <main>
      <PageHero eyebrow="Guest reviews" title="Stories from recent stays" sub="All reviews on this page are sample demonstration content, clearly labelled — replace with verified guest feedback in production." image={IMG.pools[3]}/>
      <section className="mx-auto max-w-7xl px-5 py-12 sm:px-8 lg:py-16">
        <div className="grid gap-4 sm:grid-cols-3">
          <div className="rounded-3xl bg-charcoal p-6 text-center text-white"><p className="font-display text-5xl text-gold">{avg}</p><p className="mt-1 text-[11px] font-bold uppercase tracking-[0.22em] text-white/60">Average demo rating</p><Stars n={5}/></div>
          <div className="rounded-3xl bg-white p-6 shadow-soft dark:bg-charcoal"><p className="text-[11px] font-bold uppercase tracking-[0.22em] text-muted">Most praised</p><p className="font-display mt-2 text-2xl text-charcoal dark:text-ivory">Service & breakfast</p><p className="mt-1 text-sm text-muted">The two words that appear in nearly every sample review.</p></div>
          <div className="rounded-3xl bg-white p-6 shadow-soft dark:bg-charcoal"><p className="text-[11px] font-bold uppercase tracking-[0.22em] text-muted">Sample volume</p><p className="font-display mt-2 text-2xl text-charcoal dark:text-ivory">{REVIEWS.length} reviews shown</p><p className="mt-1 text-sm text-muted">Full demo catalogue across {hotels.length-1} hotels.</p></div>
        </div>

        <div className="mt-8 flex flex-wrap items-center gap-3">
          <div className="flex min-w-[220px] flex-1 items-center gap-2 rounded-full border border-beige bg-white px-4 py-3 shadow-sm dark:border-white/15 dark:bg-charcoal sm:max-w-sm">
            <Search size={16} className="text-muted"/>
            <label className="sr-only" htmlFor="rev-search">Search reviews</label>
            <input id="rev-search" value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search reviews, guests, hotels…" className="w-full bg-transparent text-sm outline-none placeholder:text-muted"/>
          </div>
          <select aria-label="Filter by hotel" value={hotel} onChange={e=>setHotel(e.target.value)} className="rounded-full border border-beige bg-white px-4 py-3 text-[13px] font-semibold shadow-sm outline-none dark:border-white/15 dark:bg-charcoal">{hotels.map(h=><option key={h}>{h}</option>)}</select>
          <div className="flex flex-wrap gap-1.5">{cats.map(c=>(<button key={c} onClick={()=>setCat(c)} className={cn("rounded-full px-3.5 py-2 text-[12px] font-bold transition", cat===c?"bg-forest text-white dark:bg-gold dark:text-charcoal":"bg-white shadow-sm dark:bg-charcoal")}>{c}</button>))}</div>
        </div>
        <p className="mt-4 inline-flex items-center gap-2 rounded-full bg-gold/25 px-3.5 py-1.5 text-[12px] font-semibold text-charcoal dark:text-gold"><Sparkles size={13}/> Sample demonstration content — not verified guest reviews.</p>

        {shown.length===0 ? <div className="mt-10 rounded-3xl border border-dashed border-beige px-6 py-16 text-center dark:border-white/15"><p className="font-display text-3xl">No reviews match</p><button onClick={()=>{setQuery("");setHotel("All");setCat("All");}} className="mt-5 rounded-full bg-forest px-6 py-3 text-sm font-semibold text-white dark:bg-gold dark:text-charcoal">Reset</button></div> : (
          <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {shown.map(r=>(
              <article key={r.id} className="flex flex-col rounded-3xl bg-white p-6 shadow-soft transition hover:shadow-luxe dark:bg-charcoal">
                <div className="flex items-center gap-3">
                  <img src={r.avatar} alt="" className="h-12 w-12 rounded-full object-cover"/>
                  <div><p className="text-sm font-semibold">{r.guest}</p><p className="text-[12px] text-muted">{r.country} · {r.date}</p></div>
                  <span className="ml-auto rounded-lg bg-forest px-2.5 py-1.5 font-display text-lg text-white dark:bg-gold dark:text-charcoal">{r.rating.toFixed(1)}</span>
                </div>
                <p className="mt-4"><Stars n={Math.round(r.rating/2)}/></p>
                <h3 className="font-display mt-2 text-xl leading-snug text-charcoal dark:text-ivory">“{r.title}”</h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">{r.text}</p>
                <p className="mt-4 flex items-center justify-between border-t border-beige pt-4 text-[12.5px] dark:border-white/10"><span className="font-semibold text-forest dark:text-gold">{r.hotel}</span><span className="rounded-full bg-beige px-2.5 py-1 font-semibold dark:bg-white/10">{r.category}</span></p>
                <p className="mt-2 text-[11px] text-muted">Sample review · {r.destination}</p>
              </article>
            ))}
          </div>
        )}
        <Pagination page={page} total={pages} setPage={p=>{setPage(p);window.scrollTo({top:0,behavior:"smooth"});}}/>
      </section>
    </main>
  );
}

/* ── Blog ─────────────────────────────────────────────────── */
export function BlogPage() {
  const [query,setQuery]=useState(""); const [cat,setCat]=useState("All"); const [page,setPage]=useState(1);
  const PER=6;
  const cats=["All",...new Set(ARTICLES.map(a=>a.category))];
  const filtered=useMemo(()=>ARTICLES.filter(a=>(cat==="All"||a.category===cat)&&(!query||`${a.title} ${a.excerpt} ${a.author}`.toLowerCase().includes(query.toLowerCase()))),[query,cat]);
  const pages=Math.max(1,Math.ceil(filtered.length/PER));
  const shown=filtered.slice((page-1)*PER,page*PER);
  const featured=ARTICLES.find(a=>a.featured);
  return (
    <main>
      <PageHero eyebrow="Travel journal" title="Notes from the road" sub="Destination guides, room wisdom and slow-travel essays by the LuxeStay editorial team." image={IMG.lobbies[5]}>
        <div className="mt-8 flex max-w-xl items-center gap-2 rounded-full bg-white p-1.5 shadow-luxe">
          <Search size={17} className="ml-3 text-muted"/>
          <label className="sr-only" htmlFor="blog-search">Search articles</label>
          <input id="blog-search" value={query} onChange={e=>{setQuery(e.target.value);setPage(1);}} placeholder="Search the journal…" className="w-full bg-transparent text-sm text-charcoal outline-none placeholder:text-muted"/>
        </div>
      </PageHero>
      <section className="mx-auto max-w-7xl px-5 py-12 sm:px-8 lg:py-16">
        {featured && cat==="All" && !query && (
          <Reveal><Link to={`/blog/${featured.id}`} className="group relative grid overflow-hidden rounded-[2rem] md:grid-cols-2">
            <img src={featured.image} alt={featured.title} className="img-zoom h-72 w-full object-cover md:h-full md:min-h-[380px]"/>
            <span className="flex flex-col justify-center bg-charcoal p-8 text-white sm:p-12">
              <span className="text-[11px] font-bold uppercase tracking-[0.26em] text-gold">Featured · {featured.category}</span>
              <span className="font-display mt-3 block text-3xl leading-tight sm:text-4xl">{featured.title}</span>
              <span className="mt-3 block text-sm leading-relaxed text-white/70">{featured.excerpt}</span>
              <span className="mt-5 flex items-center gap-3 text-[13px] text-white/70"><span className="flex h-9 w-9 items-center justify-center rounded-full bg-gold font-display text-charcoal">{featured.author[0]}</span>{featured.author} · {featured.date} · {featured.readTime}</span>
              <span className="mt-6 inline-flex w-fit items-center gap-2 rounded-full bg-white px-5 py-2.5 text-[12px] font-bold uppercase tracking-widest text-charcoal transition group-hover:bg-gold">Read article <ArrowRight size={14}/></span>
            </span>
          </Link></Reveal>
        )}
        <div className="mt-10 flex flex-wrap gap-1.5">{cats.map(c=>(<button key={c} onClick={()=>{setCat(c);setPage(1);}} className={cn("rounded-full px-4 py-2 text-[12.5px] font-bold transition", cat===c?"bg-charcoal text-white dark:bg-gold dark:text-charcoal":"bg-white shadow-sm hover:bg-beige dark:bg-charcoal")}>{c}</button>))}</div>
        <p className="mt-6 text-sm text-muted"><b className="font-display text-xl text-charcoal dark:text-ivory">{filtered.length}</b> articles</p>
        {shown.length===0 ? <div className="mt-8 rounded-3xl border border-dashed border-beige px-6 py-16 text-center dark:border-white/15"><p className="font-display text-3xl">Nothing in the journal matches</p><button onClick={()=>{setQuery("");setCat("All");}} className="mt-5 rounded-full bg-forest px-6 py-3 text-sm font-semibold text-white dark:bg-gold dark:text-charcoal">Reset search</button></div> : (
          <div className="mt-7 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">{shown.map(a=><BlogCard key={a.id} a={a}/>)}</div>
        )}
        <Pagination page={page} total={pages} setPage={p=>{setPage(p);window.scrollTo({top:0,behavior:"smooth"});}}/>
      </section>
    </main>
  );
}
function BlogCard({a}:{a:typeof ARTICLES[0]}){
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-3xl bg-white shadow-soft transition hover:-translate-y-1 hover:shadow-luxe dark:bg-charcoal">
      <Link to={`/blog/${a.id}`} className="relative block overflow-hidden" aria-label={`Read: ${a.title}`}>
        <img src={a.image} alt={a.title} className="img-zoom h-52 w-full object-cover" loading="lazy"/>
        <span className="absolute left-3 top-3 rounded-full bg-white/90 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-charcoal backdrop-blur">{a.category}</span>
      </Link>
      <div className="flex flex-1 flex-col p-5">
        <p className="text-[12px] text-muted">{a.date} · {a.readTime}</p>
        <Link to={`/blog/${a.id}`} className="font-display mt-1.5 text-[21px] leading-snug text-charcoal hover:text-forest dark:text-ivory">{a.title}</Link>
        <p className="mt-2 line-clamp-2 flex-1 text-sm leading-relaxed text-muted">{a.excerpt}</p>
        <p className="mt-4 flex items-center gap-2.5 border-t border-beige pt-4 text-[13px] dark:border-white/10"><span className="flex h-8 w-8 items-center justify-center rounded-full bg-forest font-display text-white dark:bg-gold dark:text-charcoal">{a.author[0]}</span><span><b className="block leading-tight">{a.author}</b><span className="text-[11px] text-muted">{a.role}</span></span><span className="ml-auto inline-flex items-center gap-1 font-bold text-forest dark:text-gold">Read <ArrowRight size={13}/></span></p>
      </div>
    </article>
  );
}

export function BlogDetailPage() {
  const { id } = useParams(); const { toast } = useApp();
  const a = ARTICLES.find(x=>x.id===id);
  if(!a) return <main className="mx-auto max-w-3xl px-5 pb-24 pt-40 text-center"><p className="font-display text-5xl">Article not found</p><Link to="/blog" className="mt-6 inline-block rounded-full bg-forest px-6 py-3 text-sm font-semibold text-white dark:bg-gold dark:text-charcoal">Back to journal</Link></main>;
  const related=ARTICLES.filter(x=>x.id!==a.id&&(x.category===a.category)).concat(ARTICLES.filter(x=>x.id!==a.id&&x.category!==a.category)).slice(0,3);
  const toc=[["The light we chase",0],["Ritual over résumé",1],["Book one step up",2],["Leave space",3]];
  const copy=()=>{ navigator.clipboard?.writeText(window.location.href); toast("Link copied","Share this article with anyone planning a beautiful trip."); };
  return (
    <main>
      <header className="relative overflow-hidden">
        <img src={a.image} alt={a.title} className="absolute inset-0 h-full w-full object-cover"/>
        <div className="absolute inset-0 bg-gradient-to-b from-charcoal/75 via-charcoal/55 to-charcoal/85"/>
        <div className="relative mx-auto max-w-4xl px-5 pb-16 pt-40 text-center sm:px-8 lg:pt-48">
          <motion.div initial={{opacity:0,y:24}} animate={{opacity:1,y:0}} transition={{duration:.7}}>
            <p className="inline-block rounded-full bg-gold px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.22em] text-charcoal">{a.category}</p>
            <h1 className="font-display mt-5 text-4xl leading-[1.12] text-white sm:text-5xl">{a.title}</h1>
            <p className="mx-auto mt-4 max-w-2xl text-[15px] leading-relaxed text-white/80">{a.excerpt}</p>
            <p className="mt-6 flex flex-wrap items-center justify-center gap-3 text-[13px] text-white/75">
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-gold font-display text-charcoal">{a.author[0]}</span>
              <span className="text-left"><b className="block text-white">{a.author}</b><span>{a.role}</span></span><span aria-hidden>·</span><span>{a.date}</span><span aria-hidden>·</span><span>{a.readTime}</span>
            </p>
          </motion.div>
        </div>
      </header>

      <article className="mx-auto grid max-w-7xl gap-10 px-5 py-14 sm:px-8 lg:grid-cols-[240px_1fr_220px] lg:py-16">
        <aside className="lg:sticky lg:top-28 lg:self-start" aria-label="Table of contents">
          <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-forest dark:text-gold">In this article</p>
          <nav className="mt-4 space-y-1">{toc.map(([t,i])=>(<a key={t as string} href={`#sec-${i}`} className="block rounded-xl px-3 py-2.5 text-sm font-medium text-muted transition hover:bg-beige hover:text-charcoal dark:hover:bg-white/10 dark:hover:text-ivory">{t as string}</a>))}</nav>
          <div className="mt-6 rounded-3xl bg-beige/70 p-5 dark:bg-white/5">
            <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-muted">Share</p>
            <div className="mt-3 flex gap-2">
              <button onClick={copy} aria-label="Copy article link" className="flex h-10 w-10 items-center justify-center rounded-full bg-white shadow-sm transition hover:bg-gold dark:bg-charcoal"><Link2 size={16}/></button>
              <button onClick={()=>toast("Shared (demo)","Native share opened where supported.")} aria-label="Share article" className="flex h-10 w-10 items-center justify-center rounded-full bg-white shadow-sm transition hover:bg-gold dark:bg-charcoal"><Share2 size={16}/></button>
              <button onClick={copy} aria-label="Share on social (demo)" className="flex h-10 w-10 items-center justify-center rounded-full bg-white shadow-sm transition hover:bg-gold dark:bg-charcoal"><AtSign size={16}/></button>
              <button onClick={copy} aria-label="Share photos (demo)" className="flex h-10 w-10 items-center justify-center rounded-full bg-white shadow-sm transition hover:bg-gold dark:bg-charcoal"><Camera size={16}/></button>
            </div>
            <p className="mt-3 text-[12px] text-muted">Demo share actions — wire to your social links in production.</p>
          </div>
        </aside>

        <div className="min-w-0 max-w-3xl">
          {a.content.map((p,i)=>(
            <section key={i} id={`sec-${i}`} className="scroll-mt-32">
              <h2 className="font-display mt-2 text-[28px] leading-snug text-charcoal dark:text-ivory">{toc[i][0] as string}</h2>
              <p className="mt-4 text-[16.5px] leading-[1.9] text-charcoal/85 dark:text-ivory/85">{p}</p>
              {i===1 && <blockquote className="font-display my-8 rounded-3xl bg-forest px-7 py-8 text-center text-2xl italic leading-relaxed text-white dark:bg-forest-deep">“The memories that endure are rarely the scheduled ones.”</blockquote>}
            </section>
          ))}
          <div className="mt-10 flex flex-wrap items-center justify-between gap-4 rounded-3xl border border-beige p-6 dark:border-white/10">
            <p className="flex items-center gap-3"><span className="flex h-12 w-12 items-center justify-center rounded-full bg-forest font-display text-xl text-white dark:bg-gold dark:text-charcoal">{a.author[0]}</span><span><b className="block">{a.author}</b><span className="text-[13px] text-muted">{a.role} · LuxeStay Journal</span></span></p>
            <Link to="/blog" className="rounded-full bg-charcoal px-5 py-2.5 text-[12px] font-bold uppercase tracking-widest text-white hover:bg-forest dark:bg-gold dark:text-charcoal">More stories</Link>
          </div>
        </div>

        <aside className="lg:sticky lg:top-28 lg:self-start" aria-label="More to explore">
          <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-forest dark:text-gold">Keep reading</p>
          <div className="mt-4 space-y-4">{related.map(r=>(
            <Link key={r.id} to={`/blog/${r.id}`} className="group flex gap-3">
              <img src={r.image} alt="" className="h-16 w-20 shrink-0 rounded-xl object-cover"/>
              <span><span className="block text-[11px] font-bold uppercase tracking-widest text-muted">{r.category}</span><span className="font-display mt-0.5 block leading-snug group-hover:text-forest dark:group-hover:text-gold">{r.title}</span></span>
            </Link>))}
          </div>
        </aside>
      </article>

      <section className="mx-auto max-w-7xl px-5 pb-20 sm:px-8">
        <SectionHeading align="left" eyebrow="Related articles" title="More from the journal"/>
        <div className="mt-9 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">{related.map(r=><BlogCard key={r.id} a={r}/>)}</div>
      </section>
    </main>
  );
}

/* ── Contact ──────────────────────────────────────────────── */
export function ContactPage() {
  const { toast } = useApp();
  const [f,setF]=useState({name:"",email:"",subject:"General enquiry",message:""});
  const [err,setErr]=useState<Record<string,string>>({}); const [sent,setSent]=useState(false);
  const submit=(e:React.FormEvent)=>{
    e.preventDefault(); const er:Record<string,string>={};
    if(f.name.trim().length<2) er.name="Please enter your name";
    if(!/^\S+@\S+\.\S+$/.test(f.email)) er.email="Please enter a valid email";
    if(!f.subject) er.subject="Please choose a subject";
    if(f.message.trim().length<10) er.message="Please write at least 10 characters";
    setErr(er); if(Object.keys(er).length){ toast("Please check the form"); return; }
    setSent(true); toast("Demo message prepared","In production this would reach your inbox — nothing was sent.");
  };
  const inp="mt-1.5 w-full rounded-xl border border-beige bg-white px-4 py-3 text-sm shadow-sm outline-none transition focus:border-gold dark:border-white/15 dark:bg-charcoal dark:text-ivory";
  const lab="block text-[12px] font-bold uppercase tracking-[0.14em] text-forest dark:text-gold";
  return (
    <main>
      <PageHero eyebrow="Contact" title="We reply like good hosts" sub="Questions, partnerships or press — send a note. This demo form validates and confirms locally; it does not send real email." image={IMG.lobbies[3]}/>
      <section className="mx-auto grid max-w-7xl gap-8 px-5 py-14 sm:px-8 lg:grid-cols-[380px_1fr] lg:py-16">
        <div className="space-y-4">
          {[[Mail,"Email (placeholder)",BRAND.email],[Phone,"Phone (placeholder)",BRAND.phone],[MapPin,"Office (placeholder)",BRAND.address],[Clock,"Business hours","Mon–Sat · 08:00–22:00 (demo)"]].map(([Icon,t,v]:any,i)=>(
            <Reveal key={i} delay={i*0.06}><div className="flex gap-4 rounded-3xl bg-white p-5 shadow-soft dark:bg-charcoal"><span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-forest text-white dark:bg-gold dark:text-charcoal"><Icon size={18}/></span><span><span className="block text-[11px] font-bold uppercase tracking-[0.18em] text-muted">{t}</span><span className="mt-1 block text-sm font-semibold">{v}</span></span></div></Reveal>
          ))}
          <Reveal delay={0.25}><div className="relative overflow-hidden rounded-3xl">
            <img src={IMG.santorini} alt="Map illustration placeholder — Santorini" className="h-56 w-full object-cover"/>
            <div className="absolute inset-0 bg-charcoal/50"/>
            <div className="absolute inset-0 flex flex-col items-center justify-center text-center text-white px-4">
              <span className="flex h-12 w-12 items-center justify-center rounded-full bg-gold text-charcoal"><MapPin size={20}/></span>
              <p className="font-display mt-3 text-xl">Find us, eventually</p>
              <p className="text-[13px] text-white/75">Illustrative map placeholder — embed your map here.</p>
              <a href="https://www.google.com/maps/search/London" target="_blank" rel="noreferrer" className="mt-4 rounded-full bg-white px-4 py-2 text-[11px] font-bold uppercase tracking-widest text-charcoal hover:bg-gold">Open Maps ↗</a>
            </div>
          </div></Reveal>
        </div>

        <Reveal><div className="rounded-3xl border border-beige bg-white p-6 shadow-soft dark:border-white/10 dark:bg-charcoal sm:p-8">
          {sent ? (
            <div className="py-10 text-center">
              <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-forest text-white dark:bg-gold dark:text-charcoal"><Check size={28}/></span>
              <h2 className="font-display mt-5 text-3xl">Thank you, {f.name.split(" ")[0]}.</h2>
              <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-muted">Your demo message about “{f.subject}” has been prepared on this device. <b>No email was sent</b> — connect a form service in production to receive real enquiries at {BRAND.email}.</p>
              <button onClick={()=>{setSent(false);setF({name:"",email:"",subject:"General enquiry",message:""});}} className="mt-6 rounded-full border border-charcoal/25 px-6 py-3 text-[13px] font-bold dark:border-white/25">Write another message</button>
            </div>
          ) : (
            <form onSubmit={submit} noValidate>
              <h2 className="font-display text-3xl text-charcoal dark:text-ivory">Send a message</h2>
              <p className="mt-2 text-sm text-muted">Fields marked * are required. Demo only — nothing leaves your browser.</p>
              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                <div><label className={lab} htmlFor="c-name">Name *</label><input id="c-name" value={f.name} onChange={e=>setF({...f,name:e.target.value})} placeholder="Your full name" className={inp} autoComplete="name"/>{err.name&&<E m={err.name}/>}</div>
                <div><label className={lab} htmlFor="c-email">Email *</label><input id="c-email" type="email" value={f.email} onChange={e=>setF({...f,email:e.target.value})} placeholder="you@example.com" className={inp} autoComplete="email"/>{err.email&&<E m={err.email}/>}</div>
                <div className="sm:col-span-2"><label className={lab} htmlFor="c-subject">Subject *</label>
                  <select id="c-subject" value={f.subject} onChange={e=>setF({...f,subject:e.target.value})} className={inp}>
                    {["General enquiry","Booking help","Partnerships","Press","Careers","Something else"].map(s=><option key={s}>{s}</option>)}
                  </select>{err.subject&&<E m={err.subject}/>}</div>
                <div className="sm:col-span-2"><label className={lab} htmlFor="c-msg">Message *</label><textarea id="c-msg" rows={6} value={f.message} onChange={e=>setF({...f,message:e.target.value})} placeholder="Tell us how we can help…" className={inp}/>{err.message&&<E m={err.message}/>}</div>
              </div>
              <button className="mt-6 inline-flex items-center gap-2 rounded-full bg-forest px-7 py-3.5 text-[12px] font-bold uppercase tracking-widest text-white transition hover:bg-charcoal dark:bg-gold dark:text-charcoal"><Send size={15}/> Send message (demo)</button>
            </form>
          )}
        </div></Reveal>
      </section>
    </main>
  );
}
function E({m}:{m:string}){ return <p className="mt-1.5 text-[12.5px] font-medium text-red-600 dark:text-red-400" role="alert">{m}</p>; }

/* ── FAQ ──────────────────────────────────────────────────── */
export function FaqPage() {
  const [query,setQuery]=useState(""); const [cat,setCat]=useState("All"); const [open,setOpen]=useState(0);
  const cats=["All",...new Set(FAQS.map(f=>f.category))];
  const filtered=FAQS.filter(f=>(cat==="All"||f.category===cat)&&(!query||`${f.q} ${f.a}`.toLowerCase().includes(query.toLowerCase())));
  return (
    <main>
      <PageHero eyebrow="FAQ" title="Answers, before you ask" sub="Reservations, check-in, cancellation, payments and rooms — searchable and sample-tuned for this template." image={IMG.pools[5]}>
        <div className="mt-8 flex max-w-xl items-center gap-2 rounded-full bg-white p-1.5 shadow-luxe">
          <Search size={17} className="ml-3 text-muted"/>
          <label className="sr-only" htmlFor="faq-search">Search questions</label>
          <input id="faq-search" value={query} onChange={e=>{setQuery(e.target.value);setOpen(0);}} placeholder="Search cancellation, check-in…" className="w-full bg-transparent text-sm text-charcoal outline-none placeholder:text-muted"/>
        </div>
      </PageHero>
      <section className="mx-auto max-w-4xl px-5 py-14 sm:px-8 lg:py-16">
        <div className="flex flex-wrap justify-center gap-1.5">{cats.map(c=>(<button key={c} onClick={()=>{setCat(c);setOpen(0);}} aria-pressed={cat===c} className={cn("rounded-full px-4 py-2 text-[12.5px] font-bold transition", cat===c?"bg-charcoal text-white dark:bg-gold dark:text-charcoal":"bg-white shadow-sm hover:bg-beige dark:bg-charcoal")}>{c}</button>))}</div>
        <p className="mt-6 text-center text-sm text-muted">{filtered.length} question{filtered.length!==1?"s":""} found</p>
        {filtered.length===0 ? (
          <div className="mt-8 rounded-3xl border border-dashed border-beige px-6 py-14 text-center dark:border-white/15"><p className="font-display text-3xl">No answers match “{query}”</p><button onClick={()=>{setQuery("");setCat("All");}} className="mt-5 rounded-full bg-forest px-6 py-3 text-sm font-semibold text-white dark:bg-gold dark:text-charcoal">Clear search</button></div>
        ) : (
          <div className="mt-8 space-y-3">
            {filtered.map((f,i)=>(
              <div key={f.q} className={cn("overflow-hidden rounded-3xl border bg-white shadow-soft transition dark:bg-charcoal", open===i?"border-gold":"border-beige dark:border-white/10")}>
                <button onClick={()=>setOpen(open===i?-1:i)} aria-expanded={open===i} className="flex w-full items-center gap-4 px-6 py-5 text-left">
                  <span><span className="block text-[10px] font-bold uppercase tracking-[0.2em] text-forest dark:text-gold">{f.category}</span><span className="font-display mt-1 block text-[19px] leading-snug text-charcoal dark:text-ivory">{f.q}</span></span>
                  <motion.span animate={{rotate:open===i?180:0}} className="ml-auto flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-beige dark:bg-white/10"><ChevronDown size={17}/></motion.span>
                </button>
                <AnimatePresence initial={false}>{open===i && (
                  <motion.div initial={{height:0,opacity:0}} animate={{height:"auto",opacity:1}} exit={{height:0,opacity:0}} transition={{duration:.3}}>
                    <p className="px-6 pb-6 text-[14.5px] leading-[1.8] text-muted">{f.a}</p>
                  </motion.div>)}
                </AnimatePresence>
              </div>
            ))}
          </div>
        )}
        <Reveal><div className="mt-12 rounded-[2rem] bg-charcoal px-7 py-10 text-center text-white">
          <p className="text-[11px] font-bold uppercase tracking-[0.28em] text-gold">Still curious?</p>
          <h2 className="font-display mt-3 text-3xl">Our concierge replies within a day (demo)</h2>
          <p className="mt-2 text-sm text-white/70">{BRAND.email} · {BRAND.phone}</p>
          <Link to="/contact" className="mt-6 inline-flex items-center gap-2 rounded-full bg-gold px-6 py-3 text-[12px] font-bold uppercase tracking-widest text-charcoal hover:bg-white">Contact us <ArrowRight size={15}/></Link>
        </div></Reveal>
      </section>
    </main>
  );
}

/* ── Wishlist ─────────────────────────────────────────────── */
export function WishlistPage() {
  const { favorites, resetDemo, toast } = useApp(); const nav=useNavigate();
  const hotels=favorites.filter(k=>k.startsWith("hotel:")).map(k=>hotelById(k.slice(6))).filter(Boolean) as NonNullable<ReturnType<typeof hotelById>>[];
  const rooms=favorites.filter(k=>k.startsWith("room:")).map(k=>roomById(k.slice(5))).filter(Boolean) as NonNullable<ReturnType<typeof roomById>>[];
  return (
    <main>
      <PageHero eyebrow="Wishlist" title="Saved for someday soon" sub="Your wishlist lives in this browser (localStorage) — no account needed. Tap the heart on any card to add or remove." image={IMG.pools[8]}/>
      <section className="mx-auto max-w-7xl px-5 py-14 sm:px-8 lg:py-16">
        {favorites.length===0 ? (
          <div className="rounded-[2rem] border border-dashed border-beige px-6 py-20 text-center dark:border-white/15">
            <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-beige text-forest dark:bg-white/10 dark:text-gold"><Heart size={26}/></span>
            <h2 className="font-display mt-5 text-3xl">Nothing saved yet</h2>
            <p className="mx-auto mt-3 max-w-md text-sm text-muted">Browse the collection and tap the heart on any hotel or room — it will wait for you here, on this device.</p>
            <div className="mt-7 flex flex-wrap justify-center gap-3"><Link to="/hotels" className="rounded-full bg-forest px-6 py-3 text-[12px] font-bold uppercase tracking-widest text-white dark:bg-gold dark:text-charcoal">Explore hotels</Link><Link to="/rooms" className="rounded-full border border-charcoal/25 px-6 py-3 text-[12px] font-bold uppercase tracking-widest dark:border-white/25">Browse rooms</Link></div>
          </div>
        ) : (
          <>
            <div className="flex flex-wrap items-center justify-between gap-3">
              <p className="text-sm text-muted"><b className="font-display text-2xl text-charcoal dark:text-ivory">{favorites.length}</b> saved · {hotels.length} hotel{hotels.length!==1?"s":""} · {rooms.length} room{rooms.length!==1?"s":""}</p>
              <div className="flex gap-2">
                <button onClick={()=>nav("/booking")} className="rounded-full bg-forest px-5 py-2.5 text-[12px] font-bold uppercase tracking-widest text-white dark:bg-gold dark:text-charcoal">Book a saved stay</button>
                <button onClick={()=>{resetDemo(); toast("Wishlist cleared");}} className="inline-flex items-center gap-1.5 rounded-full border border-charcoal/25 px-4 py-2.5 text-[12px] font-bold dark:border-white/25"><RotateCcw size={13}/> Reset demo data</button>
              </div>
            </div>
            {hotels.length>0 && <><h2 className="font-display mt-10 text-3xl text-charcoal dark:text-ivory">Saved hotels</h2><div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">{hotels.map(h=><HotelCard key={h.id} hotel={h}/>)}</div></>}
            {rooms.length>0 && <><h2 className="font-display mt-12 text-3xl text-charcoal dark:text-ivory">Saved rooms</h2><div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">{rooms.map(r=><RoomCard key={r.id} room={r} hotelName={hotelById(r.hotelId)?.name}/>)}</div></>}
          </>
        )}
        <Reveal><div className="mt-14 grid gap-4 rounded-3xl bg-beige/70 p-6 dark:bg-white/5 sm:grid-cols-3">
          {[["Stored locally","Wishlist, theme and booking draft persist in your browser only."],["No account needed","A frontend template convention — connect auth only if your product needs it."],["Reset anytime","Use 'Reset demo data' in the footer or wishlist to start clean."]].map(([t,s])=>(
            <p key={t} className="text-sm"><b className="block text-charcoal dark:text-ivory">{t}</b><span className="mt-1 block text-muted">{s}</span></p>
          ))}
        </div></Reveal>
      </section>
    </main>
  );
}

/* ── My Bookings (demo history) ───────────────────────────── */
export function MyBookingsPage() {
  const { bookings, removeBooking, resetDemo } = useApp();
  const sorted = [...bookings].sort((a,b)=>b.createdAt.localeCompare(a.createdAt));
  const spent = bookings.reduce((s,b)=>s+b.total,0);
  return (
    <main>
      <PageHero eyebrow="My bookings" title="Your demo reservations" sub="Each completed booking wizard run is saved to this browser so you can review the flow. Nothing is sent to a server — this is demonstration history, not live reservations." image={IMG.lobbies[4]}/>
      <section className="mx-auto max-w-5xl px-5 py-14 sm:px-8 lg:py-16">
        {sorted.length === 0 ? (
          <div className="rounded-[2rem] border border-dashed border-beige px-6 py-20 text-center dark:border-white/15">
            <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-beige text-forest dark:bg-white/10 dark:text-gold"><Ticket size={26}/></span>
            <h2 className="font-display mt-5 text-3xl">No demo reservations yet</h2>
            <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-muted">Complete the booking wizard and your summary will appear here — including reference code, dates, add-ons and the itemised demo total.</p>
            <div className="mt-7 flex flex-wrap justify-center gap-3">
              <Link to="/booking" className="rounded-full bg-forest px-6 py-3 text-[12px] font-bold uppercase tracking-widest text-white dark:bg-gold dark:text-charcoal">Run the booking wizard</Link>
              <Link to="/hotels" className="rounded-full border border-charcoal/25 px-6 py-3 text-[12px] font-bold uppercase tracking-widest dark:border-white/25">Browse hotels</Link>
            </div>
          </div>
        ) : (
          <>
            <div className="flex flex-wrap items-end justify-between gap-4">
              <p className="text-sm text-muted"><b className="font-display text-2xl text-charcoal dark:text-ivory">{sorted.length}</b> saved demo reservation{sorted.length!==1?"s":""} · estimated total <b className="font-display text-xl text-forest dark:text-gold">{money(spent,"USD")}</b> (illustrative)</p>
              <div className="flex gap-2">
                <Link to="/booking" className="rounded-full bg-forest px-5 py-2.5 text-[12px] font-bold uppercase tracking-widest text-white dark:bg-gold dark:text-charcoal">New demo booking</Link>
                <button onClick={resetDemo} className="inline-flex items-center gap-1.5 rounded-full border border-charcoal/25 px-4 py-2.5 text-[12px] font-bold dark:border-white/25"><RotateCcw size={13}/> Reset demo data</button>
              </div>
            </div>
            <p className="mt-3 inline-flex items-center gap-2 rounded-full bg-gold/25 px-3.5 py-1.5 text-[12px] font-semibold text-charcoal dark:text-gold"><Sparkles size={13}/> Stored locally in this browser · no real reservation, payment or email</p>

            <div className="mt-8 space-y-4">
              {sorted.map(b=>(
                <article key={b.ref} className="overflow-hidden rounded-3xl border border-beige bg-white shadow-soft dark:border-white/10 dark:bg-charcoal">
                  <div className="flex flex-wrap items-start justify-between gap-3 bg-forest px-6 py-4 text-white dark:bg-forest-deep">
                    <div>
                      <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-gold">Reference {b.ref}</p>
                      <p className="font-display mt-1 text-xl">{b.hotelName}</p>
                      <p className="text-[13px] text-white/70">{b.destination}, {b.country}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-white/60">Estimated total (demo)</p>
                      <p className="font-display text-2xl text-gold">{money(b.total,b.currency)}</p>
                    </div>
                  </div>
                  <div className="grid gap-4 px-6 py-5 sm:grid-cols-2 lg:grid-cols-4">
                    {[[BedDouble,"Room",`${b.roomName} · ${b.roomCategory}`],[CalendarDays,"Dates",`${fmtDate(b.checkin)} → ${fmtDate(b.checkout)}`],[Users,"Guests",`${b.adults+b.children} guest${(b.adults+b.children)!==1?"s":""} · ${b.rooms} room${b.rooms!==1?"s":""} · ${b.nights} night${b.nights!==1?"s":""}`],[Sparkles,"Extras",`${b.addons.length} add-on${b.addons.length===1?"":"s"}${b.promoCode?` · ${b.promoCode}`:""}`]].map(([label,value],i)=>(
                      <div key={i} className="rounded-2xl bg-beige/60 p-4 dark:bg-white/5">
                        <p className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.18em] text-muted">{(i===0?<BedDouble size={12} className="text-gold"/>:i===1?<CalendarDays size={12} className="text-gold"/>:i===2?<Users size={12} className="text-gold"/>:<Sparkles size={12} className="text-gold"/>) as any} {label as string}</p>
                        <p className="mt-1.5 text-[13px] font-semibold leading-snug text-charcoal dark:text-ivory">{value as string}</p>
                      </div>
                    ))}
                  </div>
                  <div className="flex flex-wrap items-center justify-between gap-3 border-t border-beige px-6 py-4 dark:border-white/10">
                    <p className="text-[12px] text-muted">Created {new Date(b.createdAt).toLocaleString("en-GB",{day:"numeric",month:"short",year:"numeric",hour:"2-digit",minute:"2-digit"})} · saved on this device</p>
                    <div className="flex gap-2">
                      <Link to={`/hotels/${b.hotelId}`} className="rounded-full border border-charcoal/25 px-4 py-2 text-[12px] font-bold dark:border-white/25">View hotel</Link>
                      <Link to={`/booking?hotel=${b.hotelId}&room=${b.roomId}`} className="rounded-full bg-charcoal px-4 py-2 text-[12px] font-bold text-white dark:bg-gold dark:text-charcoal">Book again</Link>
                      <button onClick={()=>removeBooking(b.ref)} aria-label={`Remove demo reservation ${b.ref}`} className="inline-flex items-center gap-1.5 rounded-full border border-red-300 px-3.5 py-2 text-[12px] font-bold text-red-600 transition hover:bg-red-50 dark:border-red-500/40 dark:text-red-400 dark:hover:bg-red-500/10"><Trash2 size={13}/> Remove</button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
            <p className="mt-6 text-[12.5px] leading-relaxed text-muted">All reservations above are sample demonstrations generated by the booking wizard. To take real bookings, connect the wizard to a property-management system and a PCI-compliant payment provider.</p>
          </>
        )}
      </section>
    </main>
  );
}

/* ── 404 ──────────────────────────────────────────────────── */
export function NotFoundPage() {
  const [q,setQ]=useState(""); const nav=useNavigate();
  return (
    <main className="relative flex min-h-[100svh] items-center overflow-hidden">
      <img src={IMG.hero2} alt="" className="absolute inset-0 h-full w-full object-cover"/>
      <div className="absolute inset-0 bg-charcoal/78"/>
      <div className="relative mx-auto max-w-2xl px-5 py-36 text-center sm:px-8">
        <motion.div initial={{opacity:0,y:24}} animate={{opacity:1,y:0}} transition={{duration:.7}}>
          <p className="font-display text-[88px] leading-none text-gold sm:text-[120px]">404</p>
          <h1 className="font-display mt-2 text-4xl text-white sm:text-5xl">This suite doesn't exist</h1>
          <p className="mx-auto mt-4 max-w-md text-[15px] leading-relaxed text-white/75">Even the finest concierge can't check you into a room that was never built. Let's find you a better address.</p>
          <form className="mx-auto mt-8 flex max-w-md overflow-hidden rounded-full bg-white p-1.5 shadow-luxe" onSubmit={e=>{e.preventDefault(); nav(`/hotels?dest=${encodeURIComponent(q)}`);}}>
            <span className="flex items-center pl-3 text-muted"><Search size={16}/></span>
            <label className="sr-only" htmlFor="nf-q">Search hotels</label>
            <input id="nf-q" value={q} onChange={e=>setQ(e.target.value)} placeholder="Try “Paris” or “Maldives”" className="w-full bg-transparent px-3 text-sm text-charcoal outline-none"/>
            <button className="shrink-0 rounded-full bg-forest px-5 py-2.5 text-sm font-semibold text-white hover:bg-charcoal">Search</button>
          </form>
          <div className="mt-7 flex flex-wrap justify-center gap-3">
            <Link to="/" className="rounded-full bg-gold px-6 py-3 text-[12px] font-bold uppercase tracking-widest text-charcoal hover:bg-white">Back home</Link>
            <Link to="/hotels" className="rounded-full border border-white/60 px-6 py-3 text-[12px] font-bold uppercase tracking-widest text-white hover:bg-white/15">Browse hotels</Link>
            <Link to="/booking" className="rounded-full border border-white/60 px-6 py-3 text-[12px] font-bold uppercase tracking-widest text-white hover:bg-white/15">Book a stay</Link>
          </div>
          <p className="mt-8 text-[12px] uppercase tracking-[0.22em] text-white/50">LuxeStay · Designed by PixelCoderStudio at Megamart.</p>
        </motion.div>
      </div>
    </main>
  );
}

