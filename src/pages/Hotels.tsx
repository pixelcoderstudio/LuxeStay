import { useMemo, useState, useEffect } from "react";
import { Link, useParams, useSearchParams, useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Search, SlidersHorizontal, LayoutGrid, Rows3, X, MapPin, Star, Wifi, Coffee, Car, Sparkles, Check, ChevronRight, Clock, CalendarDays } from "lucide-react";
import { HOTELS, ROOMS, REVIEWS, DESTINATIONS, ALL_AMENITIES, money, hotelById, roomsForHotel, fmtDate } from "../data/data";
import { HotelCard, RoomCard, Gallery, PageHero, Reveal, SectionHeading, Stars, RatingBadge, Pagination, FavButton, MobileBookBar, amenityIcon, IMG } from "../components/ui";
import { useApp } from "../context/AppContext";
import { cn } from "../utils/cn";

const TYPES = [...new Set(HOTELS.map(h=>h.type))];
const REGIONS = [...new Set(HOTELS.map(h=>h.region))];

export function HotelsPage() {
  const [params] = useSearchParams();
  const { toast, currency } = useApp();
  const [query,setQuery]=useState(params.get("dest")||"");
  const [dest,setDest]=useState(params.get("dest")||"All");
  const [type,setType]=useState(params.get("type")||"All");
  const [region,setRegion]=useState("All");
  const [stars,setStars]=useState<number[]>([]);
  const [minRating,setMinRating]=useState(0);
  const [maxPrice,setMaxPrice]=useState(1500);
  const [amenities,setAmenities]=useState<string[]>([]);
  const [sort,setSort]=useState("popular");
  const [view,setView]=useState<"grid"|"list">("grid");
  const [page,setPage]=useState(1);
  const [drawer,setDrawer]=useState(false);
  const PER = 9;

  useEffect(()=>{ setPage(1); },[query,dest,type,region,stars,minRating,maxPrice,amenities,sort]);
  useEffect(()=>{ const d=params.get("dest"); if(d){ setDest(d); setQuery(d);} const t=params.get("type"); if(t) setType(t); },[params]);

  const filtered = useMemo(()=>{
    let list = HOTELS.filter(h=>{
      const q = query.trim().toLowerCase();
      const hitQ = !q || `${h.name} ${h.destination} ${h.country} ${h.type}`.toLowerCase().includes(q);
      const hitDest = dest==="All" || h.destination.toLowerCase()===dest.toLowerCase() || h.country.toLowerCase()===dest.toLowerCase() || h.destination.toLowerCase().includes(dest.toLowerCase());
      return hitQ && hitDest && (type==="All"||h.type===type) && (region==="All"||h.region===region)
        && (stars.length===0||stars.includes(h.stars)) && h.rating>=minRating && h.price<=maxPrice
        && amenities.every(a=>h.amenities.includes(a));
    });
    if(sort==="price-low") list=[...list].sort((a,b)=>a.price-b.price);
    if(sort==="price-high") list=[...list].sort((a,b)=>b.price-a.price);
    if(sort==="rating") list=[...list].sort((a,b)=>b.rating-a.rating);
    if(sort==="popular") list=[...list].sort((a,b)=>b.popular-a.popular);
    return list;
  },[query,dest,type,region,stars,minRating,maxPrice,amenities,sort]);
  const pages = Math.max(1, Math.ceil(filtered.length/PER));
  const shown = filtered.slice((page-1)*PER, page*PER);
  const activeCount = [type!=="All", region!=="All", dest!=="All", stars.length>0, minRating>0, maxPrice<1500, amenities.length>0].filter(Boolean).length + (query?1:0);
  const clearAll = ()=>{ setQuery(""); setDest("All"); setType("All"); setRegion("All"); setStars([]); setMinRating(0); setMaxPrice(1500); setAmenities([]); toast("Filters cleared"); };

  const Filters = (
    <div className="space-y-7">
      <div>
        <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-forest dark:text-gold">Destination</p>
        <select aria-label="Destination" value={dest} onChange={e=>setDest(e.target.value)} className="mt-2.5 w-full rounded-xl border border-beige bg-white px-3.5 py-3 text-sm shadow-sm outline-none focus:border-gold dark:border-white/15 dark:bg-charcoal">
          <option>All</option>{DESTINATIONS.map(d=><option key={d.id}>{d.name}</option>)}
        </select>
      </div>
      <div>
        <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-forest dark:text-gold">Region</p>
        <div className="mt-2.5 flex flex-wrap gap-1.5">{["All",...REGIONS].map(r=>(<button key={r} onClick={()=>setRegion(r)} className={cn("rounded-full px-3 py-1.5 text-[12px] font-semibold transition", region===r?"bg-forest text-white dark:bg-gold dark:text-charcoal":"bg-beige hover:bg-gold/40 dark:bg-white/10")}>{r}</button>))}</div>
      </div>
      <div>
        <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-forest dark:text-gold">Property type</p>
        <div className="mt-2.5 space-y-1.5">{["All",...TYPES].map(t=>(
          <label key={t} className="flex cursor-pointer items-center gap-2.5 rounded-lg px-2 py-1.5 text-sm hover:bg-beige/70 dark:hover:bg-white/5">
            <input type="radio" name="type" checked={type===t} onChange={()=>setType(t)} className="accent-[#34594A]"/>{t}
            <span className="ml-auto text-[11px] text-muted">{t==="All"?HOTELS.length:HOTELS.filter(h=>h.type===t).length}</span>
          </label>))}
        </div>
      </div>
      <div>
        <p className="flex justify-between text-[11px] font-bold uppercase tracking-[0.2em] text-forest dark:text-gold"><span>Max nightly price · USD base</span><span className="text-charcoal dark:text-ivory">{money(maxPrice,currency)}</span></p>
        <input type="range" min={200} max={1500} step={10} value={maxPrice} onChange={e=>setMaxPrice(+e.target.value)} className="mt-3 w-full" aria-label="Maximum price"/>
        <div className="flex justify-between text-[11px] text-muted"><span>{money(200,currency)}</span><span>{money(1500,currency)}+</span></div>
      </div>
      <div>
        <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-forest dark:text-gold">Star category <span className="normal-case tracking-normal text-muted">(demo)</span></p>
        <div className="mt-2.5 flex gap-2">{[4,5].map(s=>(
          <button key={s} onClick={()=>setStars(stars.includes(s)?stars.filter(x=>x!==s):[...stars,s])} aria-pressed={stars.includes(s)} className={cn("flex items-center gap-1.5 rounded-full px-3.5 py-2 text-[12px] font-semibold transition", stars.includes(s)?"bg-charcoal text-white dark:bg-gold dark:text-charcoal":"bg-beige dark:bg-white/10")}>{s} <Star size={12} fill="currentColor" className="text-gold"/></button>
        ))}</div>
      </div>
      <div>
        <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-forest dark:text-gold">Guest rating (demo)</p>
        <div className="mt-2.5 flex flex-wrap gap-1.5">{[{v:0,l:"Any"},{v:9,l:"9.0+"},{v:9.3,l:"9.3+"},{v:9.5,l:"9.5+"}].map(o=>(
          <button key={o.l} onClick={()=>setMinRating(o.v)} className={cn("rounded-full px-3 py-1.5 text-[12px] font-semibold", minRating===o.v?"bg-forest text-white dark:bg-gold dark:text-charcoal":"bg-beige dark:bg-white/10")}>{o.l}</button>
        ))}</div>
      </div>
      <div>
        <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-forest dark:text-gold">Amenities</p>
        <div className="mt-2.5 space-y-1.5">{ALL_AMENITIES.slice(0,10).map(a=>(
          <label key={a} className="flex cursor-pointer items-center gap-2.5 rounded-lg px-2 py-1.5 text-sm hover:bg-beige/70 dark:hover:bg-white/5">
            <input type="checkbox" checked={amenities.includes(a)} onChange={()=>setAmenities(amenities.includes(a)?amenities.filter(x=>x!==a):[...amenities,a])} className="h-4 w-4 rounded accent-[#34594A]"/>{a}
          </label>))}
        </div>
      </div>
      <button onClick={clearAll} className="w-full rounded-full border border-charcoal/25 py-3 text-[12px] font-bold uppercase tracking-widest transition hover:border-gold hover:text-forest dark:border-white/25 dark:text-ivory">Clear all filters</button>
    </div>
  );

  return (
    <main>
      <PageHero eyebrow="Hotels directory" title="Exceptional stays, worldwide" sub={`${HOTELS.length} sample hotels across ${DESTINATIONS.length} destinations. Ratings and prices are illustrative demo data.`} image={IMG.pools[2]}>
        <div className="mt-8 flex max-w-xl items-center gap-2 rounded-full bg-white p-1.5 shadow-luxe">
          <Search size={17} className="ml-3 shrink-0 text-muted"/>
          <label className="sr-only" htmlFor="hotel-search">Search hotels</label>
          <input id="hotel-search" value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search hotels, cities, countries…" className="w-full bg-transparent text-sm text-charcoal outline-none placeholder:text-muted"/>
          {query && <button onClick={()=>setQuery("")} aria-label="Clear search" className="rounded-full bg-beige p-1.5"><X size={13}/></button>}
        </div>
      </PageHero>

      {(params.get("checkin")||params.get("checkout")) && (
        <div className="border-b border-beige bg-beige/60 dark:border-white/10 dark:bg-white/5">
          <p className="mx-auto flex max-w-7xl flex-wrap items-center gap-2 px-5 py-3 text-[13px] text-charcoal dark:text-ivory sm:px-8">
            <CalendarDays size={15} className="text-forest dark:text-gold"/>
            Showing a demo search: <b>{fmtDate(params.get("checkin")||"")}</b> → <b>{fmtDate(params.get("checkout")||"")}</b>
            · {params.get("adults")||2} adults{params.get("children")&&params.get("children")!=="0"?`, ${params.get("children")} children`:""} · {params.get("rooms")||1} room(s)
            <span className="text-muted">(availability is illustrative)</span>
          </p>
        </div>
      )}

      <div className="mx-auto grid max-w-7xl gap-8 px-5 py-12 sm:px-8 lg:grid-cols-[280px_1fr] lg:py-16">
        <aside className="hidden lg:block" aria-label="Hotel filters">
          <div className="sticky top-24 rounded-3xl border border-beige bg-white p-6 shadow-soft dark:border-white/10 dark:bg-charcoal">{Filters}</div>
        </aside>

        <section>
          <div className="flex flex-wrap items-center justify-between gap-3">
            <p className="text-sm text-muted"><b className="font-display text-xl text-charcoal dark:text-ivory">{filtered.length}</b> {filtered.length===1?"hotel":"hotels"} found {activeCount>0 && <span className="ml-1 rounded-full bg-gold px-2 py-0.5 text-[11px] font-bold text-charcoal">{activeCount} filter{activeCount>1?"s":""} active</span>}</p>
            <div className="flex items-center gap-2">
              <button onClick={()=>setDrawer(true)} className="inline-flex items-center gap-2 rounded-full border border-beige bg-white px-4 py-2.5 text-[13px] font-semibold shadow-sm lg:hidden dark:bg-charcoal dark:border-white/15"><SlidersHorizontal size={15}/> Filters {activeCount>0&&`(${activeCount})`}</button>
              <label className="sr-only" htmlFor="sort">Sort hotels</label>
              <select id="sort" value={sort} onChange={e=>setSort(e.target.value)} className="rounded-full border border-beige bg-white px-4 py-2.5 text-[13px] font-semibold shadow-sm outline-none dark:border-white/15 dark:bg-charcoal">
                <option value="popular">Most popular</option><option value="rating">Highest rating</option><option value="price-low">Price: low to high</option><option value="price-high">Price: high to low</option>
              </select>
              <div className="flex overflow-hidden rounded-full border border-beige bg-white shadow-sm dark:border-white/15 dark:bg-charcoal" role="group" aria-label="View mode">
                <button onClick={()=>setView("grid")} aria-pressed={view==="grid"} aria-label="Grid view" className={cn("p-2.5", view==="grid"?"bg-charcoal text-white dark:bg-gold dark:text-charcoal":"text-muted")}><LayoutGrid size={16}/></button>
                <button onClick={()=>setView("list")} aria-pressed={view==="list"} aria-label="List view" className={cn("p-2.5", view==="list"?"bg-charcoal text-white dark:bg-gold dark:text-charcoal":"text-muted")}><Rows3 size={16}/></button>
              </div>
            </div>
          </div>

          {activeCount>0 && <div className="mt-4 flex flex-wrap gap-2">
            {query && <Chip label={`"${query}"`} clear={()=>setQuery("")}/>}
            {dest!=="All" && <Chip label={dest} clear={()=>setDest("All")}/>}
            {type!=="All" && <Chip label={type} clear={()=>setType("All")}/>}
            {region!=="All" && <Chip label={region} clear={()=>setRegion("All")}/>}
            {stars.map(s=><Chip key={s} label={`${s}★`} clear={()=>setStars(stars.filter(x=>x!==s))}/>)}
            {minRating>0 && <Chip label={`${minRating}+ rating`} clear={()=>setMinRating(0)}/>}
            {maxPrice<1500 && <Chip label={`Under ${money(maxPrice,currency)}`} clear={()=>setMaxPrice(1500)}/>}
            {amenities.map(a=><Chip key={a} label={a} clear={()=>setAmenities(amenities.filter(x=>x!==a))}/>)}
            <button onClick={clearAll} className="text-[12px] font-bold text-forest underline dark:text-gold">Clear all</button>
          </div>}

          {filtered.length===0 ? (
            <div className="mt-12 rounded-3xl border border-dashed border-beige bg-white/60 px-6 py-20 text-center dark:border-white/15 dark:bg-white/5">
              <p className="font-display text-3xl text-charcoal dark:text-ivory">No hotels match — yet</p>
              <p className="mx-auto mt-3 max-w-md text-sm text-muted">Try widening your price range or removing a filter. The collection is small (24 demo hotels) by design.</p>
              <button onClick={clearAll} className="mt-6 rounded-full bg-forest px-6 py-3 text-sm font-semibold text-white dark:bg-gold dark:text-charcoal">Reset filters</button>
            </div>
          ) : view==="grid" ? (
            <div className="mt-7 grid gap-6 sm:grid-cols-2 xl:grid-cols-3">{shown.map(h=><HotelCard key={h.id} hotel={h}/>)}</div>
          ) : (
            <div className="mt-7 space-y-5">{shown.map(h=><HotelCard key={h.id} hotel={h} layout="list"/>)}</div>
          )}
          <Pagination page={page} total={pages} setPage={p=>{setPage(p); window.scrollTo({top:0,behavior:"smooth"});}}/>
          <p className="mt-6 text-center text-[12px] text-muted">Page {page} of {pages} · Demo listings — nightly prices are illustrative estimates.</p>
        </section>
      </div>

      <AnimatePresence>{drawer && (
        <motion.div initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} className="fixed inset-0 z-[80] bg-black/55 lg:hidden" onClick={()=>setDrawer(false)}>
          <motion.div initial={{x:"-100%"}} animate={{x:0}} exit={{x:"-100%"}} transition={{type:"tween",duration:.3}} onClick={e=>e.stopPropagation()} className="h-full w-[86%] max-w-sm overflow-y-auto bg-ivory p-6 dark:bg-charcoal" role="dialog" aria-label="Filters">
            <div className="mb-5 flex items-center justify-between"><p className="font-display text-2xl">Filters</p><button onClick={()=>setDrawer(false)} aria-label="Close filters" className="rounded-full bg-beige p-2 dark:bg-white/10"><X size={17}/></button></div>
            {Filters}
            <button onClick={()=>setDrawer(false)} className="mt-6 w-full rounded-full bg-forest py-3.5 text-sm font-bold text-white dark:bg-gold dark:text-charcoal">Show {filtered.length} hotels</button>
          </motion.div>
        </motion.div>)}
      </AnimatePresence>
    </main>
  );
}
function Chip({label,clear}:{label:string;clear:()=>void}){
  return <span className="inline-flex items-center gap-1.5 rounded-full bg-charcoal py-1.5 pl-3 pr-2 text-[12px] font-semibold text-white dark:bg-gold dark:text-charcoal">{label}<button onClick={clear} aria-label={`Remove filter ${label}`} className="rounded-full bg-white/20 p-0.5 hover:bg-white/40"><X size={11}/></button></span>;
}

/* ── Hotel detail ─────────────────────────────────────────── */
export function HotelDetailPage() {
  const { id } = useParams(); const nav = useNavigate();
  const { currency, pushRecent, toast } = useApp();
  const hotel = hotelById(id||"");
  const [tab,setTab]=useState("rooms");
  useEffect(()=>{ if(hotel) pushRecent(hotel.id); },[hotel?.id]);
  if (!hotel) return (
    <main className="mx-auto max-w-3xl px-5 pb-24 pt-40 text-center">
      <p className="font-display text-5xl">Hotel not found</p><p className="mt-3 text-muted">This sample property isn't in the collection.</p>
      <Link to="/hotels" className="mt-6 inline-block rounded-full bg-forest px-6 py-3 text-sm font-semibold text-white dark:bg-gold dark:text-charcoal">Browse hotels</Link>
    </main>);
  const hotelRooms = roomsForHotel(hotel.id);
  const roomPool = hotelRooms.length ? hotelRooms : ROOMS.slice(0,3);
  const similar = HOTELS.filter(h=>h.id!==hotel.id && (h.destination===hotel.destination||h.type===hotel.type)).slice(0,3);
  const reviews = REVIEWS.filter(r=>r.hotel===hotel.name).concat(REVIEWS.slice(0,3)).slice(0,3);

  return (
    <main className="pb-20 lg:pb-0">
      {/* Full-bleed parallax hero */}
      <section className="relative flex min-h-[70svh] items-end overflow-hidden">
        <motion.img initial={{scale:1.08}} animate={{scale:1}} transition={{duration:1.6,ease:[0.22,1,0.36,1]}}
          src={hotel.image} alt={`${hotel.name} — exterior view`} className="absolute inset-0 h-full w-full object-cover"/>
        <div className="absolute inset-0 bg-gradient-to-t from-charcoal via-charcoal/55 to-charcoal/35"/>
        <div className="relative mx-auto w-full max-w-7xl px-5 pb-12 pt-36 sm:px-8">
          <motion.nav initial={{opacity:0,y:14}} animate={{opacity:1,y:0}} transition={{duration:.6}}
            className="flex flex-wrap items-center gap-1.5 text-[12.5px] text-white/70" aria-label="Breadcrumb">
            <Link to="/" className="hover:text-gold">Home</Link><ChevronRight size={13}/><Link to="/hotels" className="hover:text-gold">Hotels</Link><ChevronRight size={13}/><span className="font-semibold text-white">{hotel.name}</span>
          </motion.nav>
          <motion.div initial={{opacity:0,y:22}} animate={{opacity:1,y:0}} transition={{duration:.7,delay:.12}} className="mt-5 flex flex-wrap items-start justify-between gap-6">
            <div>
              <div className="flex flex-wrap items-center gap-2.5">
                <Stars n={hotel.stars}/>
                <span className="rounded-full border border-white/30 bg-white/10 px-3 py-1 text-[11px] font-bold uppercase tracking-widest text-white backdrop-blur">{hotel.type}</span>
                {hotel.tag && <span className="rounded-full bg-gold px-3 py-1 text-[11px] font-bold text-charcoal">{hotel.tag}</span>}
              </div>
              <h1 className="font-display mt-4 max-w-3xl text-[42px] leading-[1.05] text-white sm:text-5xl lg:text-[64px]">{hotel.name}</h1>
              <p className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-2 text-[15px] text-white/80">
                <span className="flex items-center gap-1.5"><MapPin size={16} className="text-gold"/>{hotel.destination}, {hotel.country}</span>
                <span aria-hidden className="text-white/30">·</span>
                <span className="flex items-center gap-2"><RatingBadge rating={hotel.rating}/><span>{hotel.rating>=9.5?"Exceptional":"Excellent"} · {hotel.reviewsCount.toLocaleString()} sample reviews</span></span>
              </p>
            </div>
            <div className="flex items-center gap-2">
              <FavButton favKey={`hotel:${hotel.id}`} label={hotel.name}/>
              <button onClick={()=>{
                const data={title:hotel.name,text:`${hotel.name} in ${hotel.destination} — via LuxeStay`,url:window.location.href};
                if((navigator as any).share) (navigator as any).share(data).catch(()=>{});
                else { navigator.clipboard?.writeText(window.location.href); toast("Link copied","Share this property with anyone planning a trip."); }
              }} className="rounded-full border border-white/35 bg-white/10 px-5 py-2.5 text-[13px] font-semibold text-white backdrop-blur transition hover:border-gold hover:text-gold">Share</button>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 pt-12 sm:px-8">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="font-display text-2xl text-charcoal dark:text-ivory">Gallery</h2>
          <p className="text-[12px] text-muted">Tap any photo to open the full-screen viewer · arrow keys navigate</p>
        </div>
        <div className="mt-5"><Gallery images={hotel.gallery} name={hotel.name}/></div>
      </section>

      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-12 sm:px-8 lg:grid-cols-[1fr_360px] lg:py-16">
        <div className="min-w-0">
          <Reveal><p className="text-[17px] leading-[1.85] text-charcoal/85 dark:text-ivory/85">{hotel.longDescription}</p></Reveal>

          <Reveal><nav className="mt-10 flex gap-2 overflow-x-auto no-scrollbar border-b border-beige pb-3 dark:border-white/10" aria-label="Hotel sections">
            {[["rooms","Rooms & Rates"],["amenities","Amenities"],["location","Location"],["reviews","Guest Reviews"]].map(([k,l])=>(
              <button key={k} onClick={()=>setTab(k)} aria-pressed={tab===k} className={cn("shrink-0 rounded-full px-4 py-2 text-[13px] font-semibold transition", tab===k?"bg-charcoal text-white dark:bg-gold dark:text-charcoal":"bg-beige/70 hover:bg-beige dark:bg-white/10")}>{l}</button>
            ))}
          </nav></Reveal>

          {tab==="rooms" && (
            <section className="mt-8" aria-label="Available rooms">
              <h2 className="font-display text-3xl text-charcoal dark:text-ivory">Rooms & rates <span className="text-base text-muted">(demo)</span></h2>
              <div className="mt-6 grid gap-5 sm:grid-cols-2">
                {roomPool.map(r=><RoomCard key={r.id} room={r}/>)}
              </div>
              <p className="mt-4 text-[12px] text-muted">Showing {roomPool.length} sample room categories. Rates recalculate in the booking wizard.</p>
            </section>
          )}
          {tab==="amenities" && (
            <section className="mt-8" aria-label="Amenities and facilities">
              <h2 className="font-display text-3xl text-charcoal dark:text-ivory">Amenities & facilities</h2>
              <div className="mt-6 grid gap-3 sm:grid-cols-2">
                {hotel.amenities.map(a=>(
                  <div key={a} className="flex items-center gap-3 rounded-2xl bg-white p-4 shadow-soft dark:bg-charcoal"><span className="flex h-10 w-10 items-center justify-center rounded-full bg-beige text-forest dark:bg-white/10 dark:text-gold">{amenityIcon(a)}</span><span className="text-sm font-medium">{a}</span><span className="ml-auto text-[10px] font-bold uppercase tracking-widest text-muted">Included*</span></div>
                ))}
              </div>
              <div className="mt-6 grid gap-3 rounded-3xl bg-beige/60 p-6 dark:bg-white/5 sm:grid-cols-3">
                <p className="flex items-center gap-2 text-sm"><Clock size={16} className="text-gold"/> Check-in from {hotel.checkIn}</p>
                <p className="flex items-center gap-2 text-sm"><Clock size={16} className="text-gold"/> Check-out by {hotel.checkOut}</p>
                <p className="flex items-center gap-2 text-sm"><Wifi size={16} className="text-gold"/> High-speed Wi-Fi</p>
                <p className="flex items-center gap-2 text-sm"><Coffee size={16} className="text-gold"/> Breakfast restaurant</p>
                <p className="flex items-center gap-2 text-sm"><Car size={16} className="text-gold"/> Valet / transfers on request</p>
                <p className="flex items-center gap-2 text-sm"><Sparkles size={16} className="text-gold"/> 24h concierge (demo)</p>
              </div>
              <p className="mt-3 text-[12px] text-muted">*Sample amenity list for template illustration — confirm facilities with the property in production.</p>
            </section>
          )}
          {tab==="location" && (
            <section className="mt-8" aria-label="Location">
              <h2 className="font-display text-3xl text-charcoal dark:text-ivory">Location</h2>
              <div className="relative mt-6 overflow-hidden rounded-3xl">
                <img src={hotel.image} alt={`Map illustration placeholder — ${hotel.destination}`} className="h-80 w-full object-cover"/>
                <div className="absolute inset-0 bg-charcoal/45"/>
                <div className="absolute inset-0 flex flex-col items-center justify-center text-center text-white">
                  <span className="flex h-14 w-14 items-center justify-center rounded-full bg-gold text-charcoal"><MapPin size={24}/></span>
                  <p className="font-display mt-4 text-2xl">{hotel.destination}, {hotel.country}</p>
                  <p className="mt-1 max-w-sm px-4 text-sm text-white/75">Illustrative location placeholder · {hotel.address}</p>
                  <a href={`https://www.google.com/maps/search/${encodeURIComponent(hotel.destination+" "+hotel.country)}`} target="_blank" rel="noreferrer" className="mt-5 rounded-full bg-white px-5 py-2.5 text-[12px] font-bold uppercase tracking-widest text-charcoal hover:bg-gold">Open in Maps ↗</a>
                </div>
              </div>
              <div className="mt-5 grid gap-3 sm:grid-cols-3">{[["Airport (demo)","25 min drive"],["City centre","8 min walk"],["Beach / sights","Nearby — see concierge"]].map(([k,v])=>(
                <div key={k} className="rounded-2xl bg-white p-4 shadow-soft dark:bg-charcoal"><p className="text-[11px] font-bold uppercase tracking-widest text-muted">{k}</p><p className="mt-1 text-sm font-semibold">{v}</p></div>
              ))}</div>
            </section>
          )}
          {tab==="reviews" && (
            <section className="mt-8" aria-label="Guest reviews">
              <h2 className="font-display text-3xl text-charcoal dark:text-ivory">Guest reviews <span className="rounded-full bg-beige px-3 py-1 align-middle text-[11px] font-bold uppercase tracking-widest dark:bg-white/10">Sample content</span></h2>
              <div className="mt-6 space-y-4">
                {reviews.map(r=>(
                  <article key={r.id} className="rounded-3xl bg-white p-6 shadow-soft dark:bg-charcoal">
                    <div className="flex items-center gap-3"><img src={r.avatar} alt="" className="h-11 w-11 rounded-full object-cover"/><div><p className="text-sm font-semibold">{r.guest} <span className="font-normal text-muted">· {r.country}</span></p><p className="text-[12px] text-muted">{r.date} · stayed in {r.category}</p></div><span className="ml-auto"><RatingBadge rating={r.rating}/></span></div>
                    <p className="font-display mt-3 text-lg">“{r.title}”</p><p className="mt-1.5 text-sm leading-relaxed text-muted">{r.text}</p>
                  </article>
                ))}
              </div>
              <Link to="/reviews" className="mt-5 inline-flex items-center gap-1 text-[13px] font-bold text-forest dark:text-gold">Read more sample reviews <ChevronRight size={15}/></Link>
            </section>
          )}

          <section className="mt-16" aria-label="Similar hotels">
            <SectionHeading align="left" eyebrow="Keep exploring" title="Similar stays"/>
            <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{similar.map(h=><HotelCard key={h.id} hotel={h}/>)}</div>
          </section>
        </div>

        {/* Sticky booking summary */}
        <aside className="lg:sticky lg:top-24 lg:self-start" aria-label="Booking summary">
          <div className="overflow-hidden rounded-3xl bg-charcoal text-white shadow-luxe">
            <img src={hotel.image} alt="" className="h-36 w-full object-cover opacity-90"/>
            <div className="p-6">
              <p className="flex items-center justify-between text-[13px] text-white/65"><span>From</span><span className="flex items-center gap-1"><Stars n={hotel.stars} size={11}/></span></p>
              <p className="mt-1">{hotel.oldPrice && <span className="mr-2 text-white/50 line-through">{money(hotel.oldPrice,currency)}</span>}<span className="font-display text-4xl">{money(hotel.price,currency)}</span><span className="text-white/60"> / night</span></p>
              <ul className="mt-5 space-y-2.5 text-[13.5px] text-white/80">
                <li className="flex gap-2"><Check size={15} className="mt-0.5 text-gold"/> Free cancellation up to 72h (demo policy)</li>
                <li className="flex gap-2"><Check size={15} className="mt-0.5 text-gold"/> Breakfast available — see room rates</li>
                <li className="flex gap-2"><Clock size={15} className="mt-0.5 text-gold"/> Check-in {hotel.checkIn} · Check-out {hotel.checkOut}</li>
                <li className="flex gap-2"><Star size={15} className="mt-0.5 text-gold"/> {hotel.rating.toFixed(1)}/10 from {hotel.reviewsCount.toLocaleString()} sample reviews</li>
              </ul>
              <button onClick={()=>nav(`/booking?hotel=${hotel.id}`)} className="mt-6 w-full rounded-full bg-gold py-3.5 text-[13px] font-bold uppercase tracking-widest text-charcoal transition hover:bg-white">Reserve — demo</button>
              <p className="mt-3 text-center text-[11.5px] leading-relaxed text-white/55">Frontend demonstration only. No real reservation or payment is processed.</p>
              <div className="mt-5 flex flex-wrap gap-1.5">{hotel.amenities.slice(0,4).map(a=><span key={a} className="flex items-center gap-1 rounded-full bg-white/10 px-2.5 py-1 text-[11px]">{amenityIcon(a)}{a}</span>)}</div>
            </div>
          </div>
          <div className="mt-4 rounded-3xl border border-beige bg-white p-5 shadow-soft dark:border-white/10 dark:bg-charcoal">
            <p className="flex items-center gap-2 text-sm font-semibold"><Sparkles size={16} className="text-gold"/> Direct-booking perks (demo)</p>
            <p className="mt-2 text-[13px] leading-relaxed text-muted">Guaranteed late check-out requests, spa credit on suites and a welcome ritual — exact perks are your template content to edit.</p>
          </div>
        </aside>
      </div>
      <MobileBookBar price={hotel.price} to={`/booking?hotel=${hotel.id}`} label="Reserve — demo"/>
    </main>
  );
}

