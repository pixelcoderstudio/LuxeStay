import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { Search, MapPin, ArrowRight, Star, Sparkles, Clock } from "lucide-react";
import { DESTINATIONS, OFFERS, EXPERIENCES, expCats, HOTELS, money } from "../data/data";
import { PageHero, SectionHeading, Reveal, DestinationCard, OfferCard, ExperienceCard, Pagination, IMG } from "../components/ui";
import { cn } from "../utils/cn";
import { useApp } from "../context/AppContext";

/* ── Destinations ─────────────────────────────────────────── */
export function DestinationsPage() {
  const { currency } = useApp();
  const [query,setQuery]=useState(""); const [region,setRegion]=useState("All"); const [country,setCountry]=useState("All");
  const [page,setPage]=useState(1); const PER=9;
  const regions=["All",...new Set(DESTINATIONS.map(d=>d.region))];
  const countries=["All",...new Set(DESTINATIONS.map(d=>d.country))];
  const filtered=useMemo(()=>DESTINATIONS.filter(d=>{
    const q=query.toLowerCase();
    return (region==="All"||d.region===region)&&(country==="All"||d.country===country)&&(!q||`${d.name} ${d.country} ${d.tag}`.toLowerCase().includes(q));
  }),[query,region,country]);
  const pages=Math.max(1,Math.ceil(filtered.length/PER));
  const shown=filtered.slice((page-1)*PER,page*PER);
  const featuredHotels=(name:string)=>HOTELS.filter(h=>h.destination.toLowerCase()===name.toLowerCase()||h.country.toLowerCase()===name.toLowerCase()).slice(0,2);

  return (
    <main>
      <PageHero eyebrow="Destinations" title="Where will you wake up?" sub={`${DESTINATIONS.length} sample destinations — search by place, filter by region or country, then explore matching demo hotels.`} image={IMG.santorini}>
        <div className="mt-8 flex max-w-xl items-center gap-2 rounded-full bg-white p-1.5 shadow-luxe">
          <Search size={17} className="ml-3 text-muted"/>
          <label className="sr-only" htmlFor="dest-search">Search destinations</label>
          <input id="dest-search" value={query} onChange={e=>{setQuery(e.target.value);setPage(1);}} placeholder="Search Bali, Paris, Maldives…" className="w-full bg-transparent text-sm text-charcoal outline-none placeholder:text-muted"/>
        </div>
      </PageHero>
      <section className="mx-auto max-w-7xl px-5 py-12 sm:px-8 lg:py-16">
        <div className="flex flex-wrap items-center gap-3">
          <div className="flex flex-wrap gap-1.5" role="group" aria-label="Region filter">
            {regions.map(r=>(<button key={r} onClick={()=>{setRegion(r);setPage(1);}} className={cn("rounded-full px-4 py-2 text-[12.5px] font-bold transition", region===r?"bg-charcoal text-white dark:bg-gold dark:text-charcoal":"bg-white shadow-sm hover:bg-beige dark:bg-charcoal")}>{r}</button>))}
          </div>
          <label className="flex items-center gap-2 rounded-full bg-white px-4 py-2 shadow-sm dark:bg-charcoal">
            <span className="text-[12px] font-bold uppercase tracking-widest text-muted">Country</span>
            <select aria-label="Country filter" value={country} onChange={e=>{setCountry(e.target.value);setPage(1);}} className="bg-transparent text-[13px] font-semibold outline-none dark:[&>option]:text-charcoal">
              {countries.map(c=><option key={c}>{c}</option>)}
            </select>
          </label>
          <p className="text-sm text-muted"><b className="text-charcoal dark:text-ivory">{filtered.length}</b> destinations</p>
        </div>

        {shown.length===0 ? <EmptyState reset={()=>{setQuery("");setRegion("All");setCountry("All");}}/> : (
          <div className="mt-9 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {shown.map((d,i)=>(
              <div key={d.id}>
                <DestinationCard d={d} i={i}/>
                {featuredHotels(d.name)[0] && (
                  <Reveal delay={0.05}><div className="mt-3 rounded-2xl border border-beige bg-white p-4 dark:border-white/10 dark:bg-charcoal">
                    <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-forest dark:text-gold">Featured demo hotels</p>
                    {featuredHotels(d.name).map(h=>(
                      <Link key={h.id} to={`/hotels/${h.id}`} className="mt-2.5 flex items-center gap-3 rounded-xl px-1 py-1 transition hover:bg-beige/60 dark:hover:bg-white/5">
                        <img src={h.image} alt={h.name} className="h-11 w-14 shrink-0 rounded-lg object-cover"/>
                        <span className="min-w-0 flex-1"><span className="block truncate text-[13.5px] font-semibold">{h.name}</span><span className="flex items-center gap-1 text-[12px] text-muted"><Star size={11} className="text-gold" fill="currentColor"/>{h.rating.toFixed(1)} · from {money(h.price,currency)}/night</span></span>
                        <ArrowRight size={15} className="text-gold"/>
                      </Link>
                    ))}
                  </div></Reveal>
                )}
              </div>
            ))}
          </div>
        )}
        <Pagination page={page} total={pages} setPage={p=>{setPage(p);window.scrollTo({top:0,behavior:"smooth"});}}/>
      </section>
    </main>
  );
}
function EmptyState({reset}:{reset:()=>void}){
  return <div className="mt-10 rounded-3xl border border-dashed border-beige px-6 py-16 text-center dark:border-white/15"><p className="font-display text-3xl">No destinations match</p><button onClick={reset} className="mt-5 rounded-full bg-forest px-6 py-3 text-sm font-semibold text-white dark:bg-gold dark:text-charcoal">Reset filters</button></div>;
}

/* ── Offers ───────────────────────────────────────────────── */
export function OffersPage() {
  const [cat,setCat]=useState("All");
  const cats=["All",...new Set(OFFERS.map(o=>o.category))];
  const list=OFFERS.filter(o=>cat==="All"||o.category===cat);
  return (
    <main>
      <PageHero eyebrow="Special offers" title="Seasonal escapes, member pricing" sub="Limited-time demo promotions — edit packages, codes and dates in the offers data file." image={IMG.pools[0]}>
        <div className="mt-7 flex flex-wrap gap-2">
          {cats.map(c=>(<button key={c} onClick={()=>setCat(c)} className={cn("rounded-full px-4 py-2 text-[12.5px] font-bold backdrop-blur transition", cat===c?"bg-gold text-charcoal":"bg-white/15 text-white hover:bg-white/25")}>{c}</button>))}
        </div>
      </PageHero>
      <section className="mx-auto max-w-7xl px-5 py-14 sm:px-8 lg:py-16">
        <SectionHeading eyebrow="This season" title="Offers worth packing for" sub="Weekend getaways, honeymoons and family resets. All prices are illustrative demo values."/>
        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {list.map(o=><OfferCard key={o.id} o={o}/>)}
        </div>

        <Reveal><div className="relative mt-16 overflow-hidden rounded-[2rem]">
          <img src={IMG.maldives} alt="Maldives overwater villas at golden hour" className="h-[420px] w-full object-cover"/>
          <div className="absolute inset-0 bg-gradient-to-r from-charcoal/85 via-charcoal/45 to-transparent"/>
          <div className="absolute inset-0 flex items-center px-7 sm:px-12">
            <div className="max-w-lg text-white">
              <p className="text-[11px] font-bold uppercase tracking-[0.28em] text-gold">Honeymoon collection</p>
              <h2 className="font-display mt-3 text-4xl leading-tight">Begin somewhere<br/><span className="italic">unforgettable.</span></h2>
              <p className="mt-3 text-sm leading-relaxed text-white/80">Overwater mornings, private sandbanks and spa rituals for two — our honeymoon packages are demo content ready for your own imagery and rates.</p>
              <Link to="/booking" className="mt-6 inline-flex items-center gap-2 rounded-full bg-gold px-6 py-3 text-[12px] font-bold uppercase tracking-widest text-charcoal hover:bg-white">Book a honeymoon <ArrowRight size={15}/></Link>
            </div>
          </div>
        </div></Reveal>

        <div className="mt-12 grid gap-4 rounded-3xl bg-beige/70 p-7 dark:bg-white/5 sm:grid-cols-3">
          {[["Best-rate promise","Demo pricing is transparent — taxes itemised in the booking wizard."],["Flexible by design","Sample 72-hour cancellation policy. Confirm real terms in production."],["Codes that copy","Tap 'Copy' on any offer to reuse its promo code at booking."]].map(([t,s])=>(
            <div key={t}><p className="flex items-center gap-2 font-semibold text-charcoal dark:text-ivory"><Sparkles size={16} className="text-gold"/>{t}</p><p className="mt-1.5 text-sm text-muted">{s}</p></div>
          ))}
        </div>
      </section>
    </main>
  );
}

/* ── Experiences ──────────────────────────────────────────── */
export function ExperiencesPage() {
  const [cat,setCat]=useState("All"); const [query,setQuery]=useState("");
  const list=EXPERIENCES.filter(e=>(cat==="All"||e.category===cat)&&(!query||`${e.title} ${e.hotel} ${e.category}`.toLowerCase().includes(query.toLowerCase())));
  return (
    <main>
      <PageHero eyebrow="Experiences" title="The moments between the stay" sub="Spa rituals, fine dining, beach escapes and cultural mornings — attach any experience to a LuxeStay booking." image={IMG.lobbies[2]}>
        <div className="mt-8 flex max-w-xl items-center gap-2 rounded-full bg-white p-1.5 shadow-luxe">
          <Search size={17} className="ml-3 text-muted"/>
          <label className="sr-only" htmlFor="exp-search">Search experiences</label>
          <input id="exp-search" value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search spa, dining, gondola…" className="w-full bg-transparent text-sm text-charcoal outline-none placeholder:text-muted"/>
        </div>
      </PageHero>
      <section className="mx-auto max-w-7xl px-5 py-14 sm:px-8 lg:py-16">
        <div className="flex gap-2 overflow-x-auto pb-2 no-scrollbar" role="group" aria-label="Experience categories">
          {["All",...expCats].map(c=>(<button key={c} onClick={()=>setCat(c)} className={cn("shrink-0 rounded-full px-4 py-2.5 text-[12.5px] font-bold transition", cat===c?"bg-charcoal text-white shadow-soft dark:bg-gold dark:text-charcoal":"bg-white shadow-sm hover:bg-beige dark:bg-charcoal")}>{c}</button>))}
        </div>
        <p className="mt-6 text-sm text-muted"><b className="font-display text-xl text-charcoal dark:text-ivory">{list.length}</b> experiences</p>
        {list.length===0 ? <EmptyState reset={()=>{setCat("All");setQuery("");}}/> : (
          <div className="mt-7 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">{list.map(e=><ExperienceCard key={e.id} e={e}/>)}</div>
        )}

        <div className="mt-16 grid gap-5 md:grid-cols-3">
          {expCats.slice(0,3).map((c,i)=>(
            <Reveal key={c} delay={i*0.07}><button onClick={()=>setCat(c)} className="group relative block w-full overflow-hidden rounded-3xl text-left">
              <img src={EXPERIENCES.find(e=>e.category===c)?.image||IMG.pools[i]} alt={c} className="img-zoom h-48 w-full object-cover"/>
              <span className="absolute inset-0 bg-gradient-to-t from-black/75 to-transparent"/>
              <span className="absolute bottom-4 left-5 text-white"><span className="font-display block text-2xl">{c}</span><span className="flex items-center gap-1 text-[12px] text-white/75"><Clock size={12}/> Explore this mood <ArrowRight size={13} className="transition group-hover:translate-x-1"/></span></span>
            </button></Reveal>
          ))}
        </div>

        <Reveal><div className="mt-16 rounded-[2rem] bg-charcoal px-7 py-12 text-center text-white sm:px-12">
          <p className="flex items-center justify-center gap-2 text-[11px] font-bold uppercase tracking-[0.28em] text-gold"><MapPin size={14}/> Concierge-curated</p>
          <h2 className="font-display mx-auto mt-3 max-w-2xl text-3xl sm:text-4xl">Tell us the occasion — we'll compose the day.</h2>
          <p className="mx-auto mt-3 max-w-xl text-sm text-white/70">Experiences shown are sample content with demo pricing. In production, link each card to your property's bookable activities.</p>
          <Link to="/booking" className="mt-7 inline-flex items-center gap-2 rounded-full bg-gold px-6 py-3 text-[12px] font-bold uppercase tracking-widest text-charcoal hover:bg-white">Start a booking <ArrowRight size={15}/></Link>
        </div></Reveal>
      </section>
    </main>
  );
}
