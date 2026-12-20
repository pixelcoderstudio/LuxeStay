import { useState, useEffect, useRef, ReactNode } from "react";
import { Link, NavLink, useNavigate, useLocation } from "react-router-dom";
import { motion, AnimatePresence, useReducedMotion, useScroll, useTransform } from "framer-motion";
import {
  Heart, MapPin, Star, Search, Menu, X, Sun, Moon, ChevronLeft, ChevronRight,
  CalendarDays, Users, BedDouble, Maximize, Wifi, Coffee, Car, Sparkles,
  ArrowRight, Check, Minus, Plus, Bath, Tv, Wind, ShieldCheck, Clock, RotateCcw, ChevronUp,
} from "lucide-react";
import { useApp } from "../context/AppContext";
import { Hotel, Room, Destination, Experience, Offer, money, IMG, BRAND, CURRENCIES, Currency, hotelById } from "../data/data";
import { cn } from "../utils/cn";

/* ── Reveal on scroll ─────────────────────────────────────── */
export function Reveal({ children, delay = 0, className }: { children: ReactNode; delay?: number; className?: string }) {
  return (
    <motion.div className={className} initial={{ opacity: 0, y: 28 }} whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }} transition={{ duration: 0.65, delay, ease: [0.22, 1, 0.36, 1] }}>
      {children}
    </motion.div>
  );
}

export function SectionHeading({ eyebrow, title, sub, align = "center", dark=false }: { eyebrow: string; title: string; sub?: string; align?: string; dark?: boolean }) {
  return (
    <Reveal className={align === "center" ? "mx-auto max-w-2xl text-center" : "max-w-2xl"}>
      <p className={cn("text-[11px] font-semibold uppercase tracking-[0.28em]", dark ? "text-gold" : "text-forest dark:text-gold")}>{eyebrow}</p>
      <h2 className={cn("font-display mt-3 text-3xl leading-tight sm:text-4xl lg:text-[2.75rem]", dark ? "text-white" : "text-charcoal dark:text-ivory")}>{title}</h2>
      {sub && <p className={cn("mt-4 text-[15px] leading-relaxed", dark ? "text-white/70" : "text-muted")}>{sub}</p>}
      <div className="gold-line mx-auto mt-6 w-24" style={{ marginLeft: align === "center" ? undefined : 0 }} />
    </Reveal>
  );
}

/* ── Image with shimmer placeholder ───────────────────────── */
export function Img({ src, alt, className, eager = false }: { src: string; alt: string; className?: string; eager?: boolean }) {
  const [loaded, setLoaded] = useState(false);
  return (
    <>
      <img src={src} alt={alt} loading={eager ? "eager" : "lazy"} onLoad={() => setLoaded(true)}
        className={cn(className, "transition-opacity duration-700", loaded ? "opacity-100" : "opacity-0")}/>
      {!loaded && <span aria-hidden="true" className="pointer-events-none absolute inset-0 animate-pulse bg-gradient-to-br from-beige via-ivory to-beige dark:from-white/10 dark:via-white/[0.06] dark:to-white/10"/>}
    </>
  );
}

/* ── Recently viewed strip ────────────────────────────────── */
export function RecentStrip({ ids }: { ids: string[] }) {
  const { clearRecent, currency } = useApp();
  const hotels = ids.map(id => hotelById(id)).filter(Boolean) as Hotel[];
  if (hotels.length === 0) return null;
  return (
    <section className="mx-auto max-w-7xl px-5 sm:px-8" aria-label="Recently viewed hotels">
      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-beige pt-8 dark:border-white/10">
        <div>
          <p className="text-[11px] font-bold uppercase tracking-[0.24em] text-forest dark:text-gold">Pick up where you left off</p>
          <h2 className="font-display mt-1.5 text-2xl text-charcoal dark:text-ivory">Recently viewed</h2>
        </div>
        <button onClick={clearRecent} className="rounded-full border border-charcoal/25 px-4 py-2 text-[11px] font-bold uppercase tracking-widest transition hover:border-gold hover:text-forest dark:border-white/25">Clear</button>
      </div>
      <div className="mt-5 flex gap-4 overflow-x-auto pb-3 no-scrollbar">
        {hotels.map(h => (
          <Link key={h.id} to={`/hotels/${h.id}`} className="group flex w-[290px] shrink-0 items-center gap-3 rounded-2xl border border-beige bg-white p-3 shadow-soft transition hover:-translate-y-0.5 hover:shadow-luxe dark:border-white/10 dark:bg-charcoal">
            <Img src={h.image} alt={h.name} className="h-16 w-20 shrink-0 rounded-xl object-cover"/>
            <span className="min-w-0 flex-1">
              <span className="block truncate text-[13.5px] font-semibold text-charcoal dark:text-ivory">{h.name}</span>
              <span className="mt-0.5 block truncate text-[12px] text-muted">{h.destination}, {h.country}</span>
              <span className="mt-1 flex items-center gap-2 text-[12px]"><RatingBadge rating={h.rating}/><span className="font-display text-[15px]">{money(h.price,currency)}</span><span className="text-[10px] uppercase tracking-widest text-muted">/night</span></span>
            </span>
            <ArrowRight size={15} className="shrink-0 text-gold transition group-hover:translate-x-0.5"/>
          </Link>
        ))}
      </div>
    </section>
  );
}

/* ── Stars ────────────────────────────────────────────────── */
export function Stars({ n, size = 13 }: { n: number; size?: number }) {
  return <span className="inline-flex gap-0.5 text-gold" aria-label={`${n} star`}>{Array.from({length:n}).map((_,i)=><Star key={i} size={size} fill="currentColor" strokeWidth={0}/>)}</span>;
}
export function RatingBadge({ rating }: { rating: number }) {
  return <span className="inline-flex items-center gap-1 rounded-md bg-forest px-2 py-1 text-[12px] font-bold text-white">{rating.toFixed(1)}</span>;
}

/* ── Guest counter ────────────────────────────────────────── */
export function Counter({ label, sub, value, set, min = 1, max = 10 }: { label:string; sub?:string; value:number; set:(n:number)=>void; min?:number; max?:number }) {
  return (
    <div className="flex items-center justify-between py-3">
      <div><p className="text-sm font-medium text-charcoal dark:text-ivory">{label}</p>{sub && <p className="text-xs text-muted">{sub}</p>}</div>
      <div className="flex items-center gap-3">
        <button type="button" aria-label={`Decrease ${label}`} disabled={value<=min} onClick={()=>set(Math.max(min,value-1))} className="flex h-8 w-8 items-center justify-center rounded-full border border-beige bg-white text-charcoal transition hover:border-gold disabled:opacity-35 dark:bg-charcoal dark:text-ivory dark:border-white/15"><Minus size={14}/></button>
        <span className="w-5 text-center text-sm font-semibold" aria-live="polite">{value}</span>
        <button type="button" aria-label={`Increase ${label}`} disabled={value>=max} onClick={()=>set(Math.min(max,value+1))} className="flex h-8 w-8 items-center justify-center rounded-full border border-beige bg-white text-charcoal transition hover:border-gold disabled:opacity-35 dark:bg-charcoal dark:text-ivory dark:border-white/15"><Plus size={14}/></button>
      </div>
    </div>
  );
}

/* ── Date helpers for inputs ──────────────────────────────── */
const localISODate = (date:Date) => `${date.getFullYear()}-${String(date.getMonth()+1).padStart(2,"0")}-${String(date.getDate()).padStart(2,"0")}`;
export const todayISO = () => localISODate(new Date());
export const addDaysISO = (value:string, days:number) => {
  const [year,month,day]=value.split("-").map(Number);
  const date=new Date(year,month-1,day);
  date.setDate(date.getDate()+days);
  return localISODate(date);
};
export const plusDaysISO = (days:number) => addDaysISO(todayISO(),days);

/* ── Booking search bar (homepage hero) ───────────────────── */
export function BookingSearchBar({ compact=false }: { compact?: boolean }) {
  const nav = useNavigate();
  const [dest, setDest] = useState(""); const [ci,setCi]=useState(plusDaysISO(7)); const [co,setCo]=useState(plusDaysISO(10));
  const [adults,setAdults]=useState(2); const [childrenN,setChildrenN]=useState(0); const [roomsN,setRoomsN]=useState(1);
  const [open,setOpen]=useState(false);
  const submit = (e:React.FormEvent)=>{ e.preventDefault(); nav(`/hotels?dest=${encodeURIComponent(dest)}&checkin=${ci}&checkout=${co}&adults=${adults}&children=${childrenN}&rooms=${roomsN}`); };
  const field = "w-full bg-transparent text-[15px] font-medium text-charcoal dark:text-ivory outline-none";
  const label = "flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.18em] text-muted";
  return (
    <form onSubmit={submit} className="relative rounded-2xl bg-white/95 p-3 shadow-luxe backdrop-blur dark:bg-charcoal/95 sm:rounded-full sm:p-2 sm:pl-6" aria-label="Hotel search">
      <div className="grid grid-cols-2 gap-x-4 gap-y-3 lg:grid-cols-[1.3fr_1fr_1fr_1.4fr_auto] lg:items-center lg:gap-0">
        <label className="px-2 lg:border-r lg:border-beige lg:dark:border-white/10 lg:pr-5">
          <span className={label}><MapPin size={12} className="text-gold"/> Destination</span>
          <input value={dest} onChange={e=>setDest(e.target.value)} placeholder="Where to?" className={cn(field,"mt-1 placeholder:text-muted/70")} list="dest-list"/>
          <datalist id="dest-list">{["Dubai","Paris","Maldives","Bali","London","Santorini","Tokyo","New York","Rome","Venice"].map(d=><option key={d} value={d}/>)}</datalist>
        </label>
          <label className="px-2 lg:border-r lg:border-beige lg:pr-5 lg:dark:border-white/10"><span className={label}><CalendarDays size={12} className="text-gold"/> Check-in</span><input type="date" value={ci} min={todayISO()} onChange={e=>{setCi(e.target.value); if(co<=e.target.value) setCo(addDaysISO(e.target.value,2));}} className={cn(field,"mt-1")}/></label>
        <label className="px-2 lg:border-r lg:border-beige lg:pr-5 lg:dark:border-white/10"><span className={label}><CalendarDays size={12} className="text-gold"/> Check-out</span><input type="date" value={co} min={ci} onChange={e=>setCo(e.target.value)} className={cn(field,"mt-1")}/></label>
        <div className="relative px-2">
          <span className={label}><Users size={12} className="text-gold"/> Guests & Rooms</span>
          <button type="button" onClick={()=>setOpen(!open)} aria-expanded={open} className={cn(field,"mt-1 flex items-center justify-between text-left")}>{adults} Adult{adults!==1?"s":""}{childrenN?`, ${childrenN} Child${childrenN!==1?"ren":""}`:""} · {roomsN} Room{roomsN!==1?"s":""} <span className="text-muted">▾</span></button>
          <AnimatePresence>{open && (
            <motion.div initial={{opacity:0,y:8}} animate={{opacity:1,y:0}} exit={{opacity:0,y:8}} className="absolute left-0 top-full z-30 mt-3 w-64 rounded-2xl border border-beige bg-white p-4 shadow-luxe dark:border-white/10 dark:bg-charcoal">
              <Counter label="Adults" sub="Ages 13+" value={adults} set={setAdults} min={1} max={10}/>
              <Counter label="Children" sub="Ages 0–12" value={childrenN} set={setChildrenN} min={0} max={6}/>
              <Counter label="Rooms" value={roomsN} set={setRoomsN} min={1} max={6}/>
              <button type="button" onClick={()=>setOpen(false)} className="mt-2 w-full rounded-full bg-forest py-2.5 text-sm font-semibold text-white">Done</button>
            </motion.div>)}
          </AnimatePresence>
        </div>
        <button className="col-span-2 flex items-center justify-center gap-2 rounded-full bg-charcoal px-7 py-3.5 text-sm font-semibold text-white transition hover:bg-forest lg:col-span-1 lg:ml-3 dark:bg-gold dark:text-charcoal dark:hover:bg-ivory">
          <Search size={16}/> Search Hotels
        </button>
      </div>
      {compact && <p className="px-3 pt-2 text-center text-[11px] text-muted">Demo search — prices & availability are illustrative samples.</p>}
    </form>
  );
}

/* ── Gallery + Lightbox ───────────────────────────────────── */
export function Gallery({ images, name }: { images: string[]; name: string }) {
  const [open, setOpen] = useState<number|null>(null);
  useEffect(()=>{
    if(open===null) return;
    const previousOverflow=document.body.style.overflow;
    document.body.style.overflow="hidden";
    const onKeyDown=(event:KeyboardEvent)=>{
      if(event.key==="Escape") setOpen(null);
      if(event.key==="ArrowLeft") setOpen(current=>current===null?null:(current-1+images.length)%images.length);
      if(event.key==="ArrowRight") setOpen(current=>current===null?null:(current+1)%images.length);
    };
    window.addEventListener("keydown",onKeyDown);
    return ()=>{ document.body.style.overflow=previousOverflow; window.removeEventListener("keydown",onKeyDown); };
  },[open,images.length]);
  return (
    <div>
      <div className="grid gap-3 md:grid-cols-3">
        <button onClick={()=>setOpen(0)} className="group relative overflow-hidden rounded-2xl md:col-span-2 md:row-span-2" aria-label={`Open photo 1 of ${name}`}>
          <Img src={images[0]} alt={`${name} main photo`} eager className="img-zoom h-72 w-full object-cover md:h-full md:min-h-[420px]"/>
          <span className="absolute inset-0 bg-gradient-to-t from-black/35 to-transparent opacity-0 transition group-hover:opacity-100"/>
        </button>
        {images.slice(1,3).map((src,i)=>(
          <button key={i} onClick={()=>setOpen(i+1)} className="group relative hidden overflow-hidden rounded-2xl md:block" aria-label={`Open photo ${i+2} of ${name}`}>
            <img src={src} alt={`${name} photo ${i+2}`} className="img-zoom h-[204px] w-full object-cover"/>
          </button>
        ))}
      </div>
      <div className="mt-3 flex gap-3 overflow-x-auto no-scrollbar md:hidden">
        {images.map((src,i)=>(<button key={i} onClick={()=>setOpen(i)} className="shrink-0 overflow-hidden rounded-xl"><img src={src} alt={`${name} thumbnail ${i+1}`} className="h-20 w-32 object-cover"/></button>))}
      </div>
      <AnimatePresence>{open!==null && (
        <motion.div initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} className="fixed inset-0 z-[90] flex items-center justify-center bg-black/95 p-4" role="dialog" aria-modal="true" aria-label={`${name} photo viewer`} onClick={e=>{if(e.target===e.currentTarget) setOpen(null);}}>
          <button onClick={()=>setOpen(null)} aria-label="Close viewer" className="absolute right-5 top-5 rounded-full bg-white/10 p-2.5 text-white hover:bg-gold hover:text-charcoal"><X/></button>
          <button onClick={()=>{setOpen((open-1+images.length)%images.length)}} aria-label="Previous photo" className="absolute left-3 z-10 rounded-full bg-white/10 p-2.5 text-white hover:bg-gold hover:text-charcoal sm:left-6"><ChevronLeft/></button>
          <motion.img key={open} initial={{opacity:0,scale:.97}} animate={{opacity:1,scale:1}} src={images[open]} alt={`${name} photo ${open+1}`} className="max-h-[82vh] max-w-5xl rounded-2xl object-contain"/>
          <button onClick={()=>{setOpen((open+1)%images.length)}} aria-label="Next photo" className="absolute right-3 z-10 rounded-full bg-white/10 p-2.5 text-white hover:bg-gold hover:text-charcoal sm:right-6"><ChevronRight/></button>
          <p className="absolute bottom-6 text-sm tracking-widest text-white/70">{open+1} / {images.length} — {name}</p>
          <div className="absolute bottom-16 flex gap-2">{images.map((_s,i)=>(<button key={i} onClick={()=>setOpen(i)} aria-label={`Photo ${i+1}`} className={cn("h-1.5 rounded-full transition-all", i===open?"w-8 bg-gold":"w-3 bg-white/40")}/>))}</div>
        </motion.div>)}
      </AnimatePresence>

    </div>
  );
}

/* ── Favourite button ─────────────────────────────────────── */
export function FavButton({ favKey, label }: { favKey:string; label:string }) {
  const { isFav, toggleFav } = useApp();
  const on = isFav(favKey);
  return (
    <button onClick={(e)=>{e.preventDefault(); e.stopPropagation(); toggleFav(favKey,label);}} aria-label={on?`Remove ${label} from wishlist`:`Save ${label} to wishlist`} aria-pressed={on}
      className={cn("flex h-9 w-9 items-center justify-center rounded-full shadow-soft backdrop-blur transition hover:scale-110", on?"bg-gold text-charcoal":"bg-white/90 text-charcoal hover:text-forest")}>
      <Heart size={17} fill={on?"currentColor":"none"}/>
    </button>
  );
}

/* ── Hotel card ───────────────────────────────────────────── */
export function HotelCard({ hotel, layout="grid" }: { hotel: Hotel; layout?: "grid"|"list" }) {
  const { currency } = useApp();
  const discount = hotel.oldPrice ? Math.round((1-hotel.price/hotel.oldPrice)*100) : 0;
  if (layout === "list") return (
    <motion.article layout initial={{opacity:0,y:18}} animate={{opacity:1,y:0}} className="group flex flex-col overflow-hidden rounded-3xl bg-white shadow-soft transition hover:shadow-luxe dark:bg-charcoal sm:flex-row">
      <Link to={`/hotels/${hotel.id}`} className="relative block shrink-0 overflow-hidden sm:w-[340px]">
        <Img src={hotel.image} alt={`${hotel.name} in ${hotel.destination}`} className="img-zoom h-56 w-full object-cover sm:h-full"/>
        {discount>0 && <span className="absolute left-3 top-3 rounded-full bg-gold px-2.5 py-1 text-[11px] font-bold text-charcoal">-{discount}% demo</span>}
      </Link>
      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-start justify-between gap-3">
          <div><div className="flex items-center gap-2"><Stars n={hotel.stars}/><span className="text-[11px] font-semibold uppercase tracking-widest text-forest dark:text-gold">{hotel.type}</span></div>
          <Link to={`/hotels/${hotel.id}`} className="font-display mt-1.5 block text-[22px] leading-snug text-charcoal hover:text-forest dark:text-ivory">{hotel.name}</Link>
          <p className="mt-1 flex items-center gap-1 text-[13px] text-muted"><MapPin size={13} className="text-gold"/>{hotel.destination}, {hotel.country}</p></div>
          <FavButton favKey={`hotel:${hotel.id}`} label={hotel.name}/>
        </div>
        <p className="mt-3 line-clamp-2 text-sm leading-relaxed text-muted">{hotel.description}</p>
        <div className="mt-3 flex flex-wrap gap-1.5">{hotel.amenities.slice(0,4).map(a=><span key={a} className="rounded-full bg-beige px-2.5 py-1 text-[11px] font-medium text-charcoal/80 dark:bg-white/10 dark:text-ivory/80">{a}</span>)}</div>
        <div className="mt-auto flex items-end justify-between border-t border-beige pt-4 dark:border-white/10" style={{marginTop:"auto"}}>
          <span className="flex items-center gap-2 text-sm"><RatingBadge rating={hotel.rating}/><span className="text-muted"><b className="text-charcoal dark:text-ivory">{hotel.rating>=9.5?"Exceptional":hotel.rating>=9?"Excellent":"Very Good"}</b> · {hotel.reviewsCount.toLocaleString()} reviews</span></span>
          <span className="text-right">{hotel.oldPrice && <span className="mr-2 text-sm text-muted line-through">{money(hotel.oldPrice,currency)}</span>}<span className="font-display text-2xl text-charcoal dark:text-ivory">{money(hotel.price,currency)}</span><span className="text-xs text-muted"> /night</span></span>
        </div>
        <Link to={`/hotels/${hotel.id}`} className="mt-3 inline-flex items-center justify-center gap-2 rounded-full bg-forest py-3 text-sm font-semibold text-white transition hover:bg-charcoal dark:bg-gold dark:text-charcoal">View Details <ArrowRight size={15}/></Link>
      </div>
    </motion.article>
  );
  return (
    <motion.article layout initial={{opacity:0,y:22}} animate={{opacity:1,y:0}} transition={{duration:.5}} className="group flex h-full flex-col overflow-hidden rounded-3xl bg-white shadow-soft transition hover:-translate-y-1 hover:shadow-luxe dark:bg-charcoal">
      <Link to={`/hotels/${hotel.id}`} className="relative block overflow-hidden" aria-label={`View ${hotel.name}`}>
        <Img src={hotel.image} alt={`${hotel.name}, ${hotel.destination}`} className="img-zoom h-60 w-full object-cover"/>
        <span className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent opacity-80"/>
        {hotel.tag && <span className="absolute bottom-3 left-3 rounded-full bg-white/90 px-3 py-1 text-[11px] font-semibold text-charcoal backdrop-blur">{hotel.tag}</span>}
        {discount>0 && <span className="absolute left-3 top-3 rounded-full bg-gold px-2.5 py-1 text-[11px] font-bold text-charcoal">-{discount}% demo</span>}
        <span className="absolute right-3 top-3"><FavButton favKey={`hotel:${hotel.id}`} label={hotel.name}/></span>
        <span className="absolute bottom-3 right-3 flex items-center gap-1.5 rounded-full bg-black/45 px-2.5 py-1 text-[12px] font-semibold text-white backdrop-blur"><Star size={12} className="text-gold" fill="currentColor"/>{hotel.rating.toFixed(1)} <span className="font-normal text-white/70">({hotel.reviewsCount.toLocaleString()})</span></span>
      </Link>
      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-center justify-between"><Stars n={hotel.stars}/><span className="text-[10px] font-bold uppercase tracking-[0.18em] text-forest dark:text-gold">{hotel.type}</span></div>
        <Link to={`/hotels/${hotel.id}`} className="font-display mt-2 text-[21px] leading-snug text-charcoal hover:text-forest dark:text-ivory">{hotel.name}</Link>
        <p className="mt-1 flex items-center gap-1 text-[13px] text-muted"><MapPin size={13} className="text-gold"/>{hotel.destination}, {hotel.country}</p>
        <div className="mt-3 flex flex-wrap gap-1.5">{hotel.amenities.slice(0,3).map(a=><span key={a} className="rounded-full bg-beige px-2.5 py-1 text-[11px] text-charcoal/80 dark:bg-white/10 dark:text-ivory/80">{a}</span>)}</div>
        <div className="mt-auto flex items-end justify-between pt-5">
          <div>{hotel.oldPrice && <span className="block text-[13px] text-muted line-through">{money(hotel.oldPrice,currency)}</span>}<span className="font-display text-[22px] text-charcoal dark:text-ivory">{money(hotel.price,currency)}</span><span className="text-xs text-muted"> /night</span></div>
          <Link to={`/hotels/${hotel.id}`} className="inline-flex items-center gap-1.5 rounded-full bg-charcoal px-4 py-2.5 text-[13px] font-semibold text-white transition hover:bg-forest dark:bg-gold dark:text-charcoal">Details <ArrowRight size={14}/></Link>
        </div>
        <p className="mt-2 text-[11px] text-muted">Demo rating · illustrative price</p>
      </div>
    </motion.article>
  );
}

/* ── Room card ────────────────────────────────────────────── */
export function RoomCard({ room, hotelName }: { room: Room; hotelName?: string }) {
  const { currency } = useApp();
  return (
    <motion.article layout initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} className="group flex h-full flex-col overflow-hidden rounded-3xl bg-white shadow-soft transition hover:-translate-y-1 hover:shadow-luxe dark:bg-charcoal">
      <Link to={`/rooms/${room.id}`} className="relative block overflow-hidden" aria-label={`View ${room.name}`}>
        <Img src={room.image} alt={`${room.name} at ${hotelName||""}`} className="img-zoom h-56 w-full object-cover"/>
        <span className="absolute left-3 top-3 rounded-full bg-white/90 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-charcoal backdrop-blur">{room.category}</span>
        <span className="absolute right-3 top-3"><FavButton favKey={`room:${room.id}`} label={room.name}/></span>
        {room.breakfast && <span className="absolute bottom-3 left-3 flex items-center gap-1 rounded-full bg-forest px-2.5 py-1 text-[11px] font-semibold text-white"><Coffee size={12}/> Breakfast included</span>}
      </Link>
      <div className="flex flex-1 flex-col p-5">
        <Link to={`/rooms/${room.id}`} className="font-display text-xl leading-snug text-charcoal hover:text-forest dark:text-ivory">{room.name}</Link>
        {hotelName && <p className="mt-1 text-[13px] text-muted">{hotelName}</p>}
        <p className="mt-3 line-clamp-2 text-sm leading-relaxed text-muted">{room.description}</p>
        <div className="mt-4 grid grid-cols-3 gap-2 text-center">
          <span className="rounded-xl bg-beige/70 px-2 py-2 dark:bg-white/5"><Maximize size={14} className="mx-auto text-gold"/><span className="mt-1 block text-[11px] font-semibold">{room.size} m²</span></span>
          <span className="rounded-xl bg-beige/70 px-2 py-2 dark:bg-white/5"><Users size={14} className="mx-auto text-gold"/><span className="mt-1 block text-[11px] font-semibold">{room.capacity} guests</span></span>
          <span className="rounded-xl bg-beige/70 px-2 py-2 dark:bg-white/5"><BedDouble size={14} className="mx-auto text-gold"/><span className="mt-1 block text-[11px] font-semibold">{room.bed}</span></span>
        </div>
        <div className="mt-auto flex items-end justify-between pt-5">
          <div>{room.oldPrice && <span className="block text-[13px] text-muted line-through">{money(room.oldPrice,currency)}</span>}<span className="font-display text-[22px] text-charcoal dark:text-ivory">{money(room.price,currency)}</span><span className="text-xs text-muted"> /night</span></div>
          <Link to={`/rooms/${room.id}`} className="inline-flex items-center gap-1.5 rounded-full bg-charcoal px-4 py-2.5 text-[13px] font-semibold text-white transition hover:bg-forest dark:bg-gold dark:text-charcoal">View Details <ArrowRight size={14}/></Link>
        </div>
      </div>
    </motion.article>
  );
}

/* ── Destination / Experience / Offer cards ───────────────── */
export function DestinationCard({ d, i=0 }: { d: Destination; i?: number }) {
  const { currency } = useApp();
  return (
    <Reveal delay={(i%4)*0.07}>
    <Link to={`/hotels?dest=${encodeURIComponent(d.name)}`} className="group relative block overflow-hidden rounded-3xl" aria-label={`Explore hotels in ${d.name}`}>
      <Img src={d.image} alt={`${d.name}, ${d.country} — ${d.tag}`} className="img-zoom h-80 w-full object-cover"/>
      <span className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent"/>
      <span className="absolute right-4 top-4 rounded-full bg-white/90 px-3 py-1 text-[11px] font-bold text-charcoal backdrop-blur">{d.tag}</span>
      <span className="absolute inset-x-0 bottom-0 p-5">
        <span className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.22em] text-gold"><MapPin size={12}/>{d.country} · {d.region}</span>
        <span className="font-display mt-1 block text-3xl text-white">{d.name}</span>
        <span className="mt-1 line-clamp-2 block text-[13px] leading-relaxed text-white/80">{d.description}</span>
        <span className="mt-3 flex items-center justify-between text-[12px] text-white/85"><span>{d.hotels} demo hotels · from {money(d.priceFrom,currency)}</span><span className="flex items-center gap-1 font-semibold text-white">Explore <ArrowRight size={14} className="transition group-hover:translate-x-1"/></span></span>
      </span>
    </Link>
    </Reveal>
  );
}
export function ExperienceCard({ e }: { e: Experience }) {
  const { currency } = useApp();
  return (
    <article className="group overflow-hidden rounded-3xl bg-white shadow-soft transition hover:shadow-luxe dark:bg-charcoal">
      <div className="relative overflow-hidden"><img src={e.image} alt={e.title} className="img-zoom h-52 w-full object-cover" loading="lazy"/>
      <span className="absolute left-3 top-3 rounded-full bg-white/90 px-3 py-1 text-[11px] font-bold text-charcoal backdrop-blur">{e.category}</span></div>
      <div className="p-5">
        <h3 className="font-display text-xl text-charcoal dark:text-ivory">{e.title}</h3>
        <p className="mt-2 text-sm leading-relaxed text-muted">{e.description}</p>
        <p className="mt-3 flex items-center gap-1.5 text-[13px] text-muted"><Sparkles size={14} className="text-gold"/>{e.hotel} · {e.duration}</p>
        <div className="mt-4 flex items-center justify-between border-t border-beige pt-4 dark:border-white/10">
          <span className="text-sm">from <b className="font-display text-xl text-charcoal dark:text-ivory">{money(e.price,currency)}</b></span>
          <Link to="/booking" className="inline-flex items-center gap-1 rounded-full bg-forest px-4 py-2 text-[13px] font-semibold text-white hover:bg-charcoal dark:bg-gold dark:text-charcoal">Plan a stay <ArrowRight size={14}/></Link>
        </div>
      </div>
    </article>
  );
}
export function OfferCard({ o }: { o: Offer }) {
  const { toast, currency } = useApp(); const nav = useNavigate();
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-3xl bg-white shadow-soft transition hover:-translate-y-1 hover:shadow-luxe dark:bg-charcoal">
      <div className="relative overflow-hidden"><img src={o.image} alt={o.title} className="img-zoom h-56 w-full object-cover" loading="lazy"/>
      <span className="absolute left-3 top-3 rounded-full bg-gold px-3 py-1 text-[12px] font-bold text-charcoal">{o.discount}</span>
      <span className="absolute bottom-3 right-3 rounded-full bg-black/50 px-3 py-1 text-[11px] font-semibold text-white backdrop-blur">Valid to {o.validUntil}</span></div>
      <div className="flex flex-1 flex-col p-5">
        <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-forest dark:text-gold">{o.category} · {o.nights}</p>
        <h3 className="font-display mt-2 text-[22px] leading-snug text-charcoal dark:text-ivory">{o.title}</h3>
        <p className="mt-2 text-sm leading-relaxed text-muted">{o.description}</p>
        <p className="mt-3 inline-flex w-fit items-center gap-2 rounded-lg bg-beige px-3 py-1.5 text-[12px] font-semibold tracking-widest dark:bg-white/10">CODE: {o.code} <button aria-label={`Copy code ${o.code}`} onClick={()=>{navigator.clipboard?.writeText(o.code); toast("Promo code copied", o.code);}} className="text-forest underline dark:text-gold">Copy</button></p>
        <div className="mt-auto flex items-end justify-between pt-5">
          <div><span className="text-sm text-muted line-through">{money(o.oldPrice,currency)}</span> <span className="font-display text-2xl text-charcoal dark:text-ivory">{money(o.price,currency)}</span><span className="block text-[11px] text-muted">demo package price</span></div>
          <button onClick={()=>nav(`/booking?offer=${o.id}`)} className="rounded-full bg-charcoal px-5 py-2.5 text-[13px] font-semibold text-white transition hover:bg-forest dark:bg-gold dark:text-charcoal">Book Now</button>
        </div>
      </div>
    </article>
  );
}

/* ── Amenity icon ─────────────────────────────────────────── */
export function amenityIcon(a: string) {
  const s = a.toLowerCase();
  if (s.includes("wi-fi")||s.includes("wifi")) return <Wifi size={16}/>;
  if (s.includes("pool")||s.includes("beach")) return <Sparkles size={16}/>;
  if (s.includes("spa")||s.includes("wellness")) return <Sparkles size={16}/>;
  if (s.includes("dining")||s.includes("breakfast")||s.includes("chef")) return <Coffee size={16}/>;
  if (s.includes("transfer")||s.includes("parking")||s.includes("valet")) return <Car size={16}/>;
  if (s.includes("tv")) return <Tv size={16}/>;
  if (s.includes("shower")||s.includes("bath")) return <Bath size={16}/>;
  if (s.includes("safe")) return <ShieldCheck size={16}/>;
  if (s.includes("air")) return <Wind size={16}/>;
  return <Check size={16}/>;
}

/* ── Pagination ───────────────────────────────────────────── */
export function Pagination({ page, total, setPage }: { page:number; total:number; setPage:(n:number)=>void }) {
  if (total<=1) return null;
  return (
    <nav className="mt-10 flex items-center justify-center gap-2" aria-label="Pagination">
      <button disabled={page===1} onClick={()=>setPage(page-1)} aria-label="Previous page" className="flex h-10 w-10 items-center justify-center rounded-full border border-beige bg-white disabled:opacity-35 dark:bg-charcoal dark:border-white/15"><ChevronLeft size={17}/></button>
      {Array.from({length:total}).map((_,i)=>(
        <button key={i} onClick={()=>setPage(i+1)} aria-current={page===i+1?"page":undefined} className={cn("h-10 w-10 rounded-full text-sm font-semibold transition", page===i+1?"bg-forest text-white dark:bg-gold dark:text-charcoal":"border border-beige bg-white hover:border-gold dark:bg-charcoal dark:border-white/15")}>{i+1}</button>
      ))}
      <button disabled={page===total} onClick={()=>setPage(page+1)} aria-label="Next page" className="flex h-10 w-10 items-center justify-center rounded-full border border-beige bg-white disabled:opacity-35 dark:bg-charcoal dark:border-white/15"><ChevronRight size={17}/></button>
    </nav>
  );
}

export function MobileBookBar({ price, to, label="Book this stay" }: { price:number; to:string; label?:string }) {
  const { currency } = useApp();
  return (
    <motion.div initial={{y:28,opacity:0}} animate={{y:0,opacity:1}} transition={{duration:.35}} className="fixed inset-x-0 bottom-0 z-40 border-t border-beige bg-ivory/95 px-4 pt-3 shadow-[0_-10px_30px_-18px_rgba(32,37,34,.45)] backdrop-blur-lg dark:border-white/10 dark:bg-[#171a18]/95 lg:hidden" style={{paddingBottom:"max(.75rem, env(safe-area-inset-bottom))"}}>
      <div className="mx-auto flex max-w-lg items-center justify-between gap-3">
        <span><span className="block text-[10px] font-bold uppercase tracking-[0.16em] text-muted">Demo rate · per night</span><span className="font-display text-2xl text-charcoal dark:text-ivory">{money(price,currency)}</span></span>
        <Link to={to} className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-forest px-6 text-[12px] font-bold uppercase tracking-widest text-white shadow-soft transition active:scale-[.98] dark:bg-gold dark:text-charcoal">{label}<ArrowRight size={15}/></Link>
      </div>
    </motion.div>
  );
}

/* ── Page hero (inner pages) ──────────────────────────────── */
export function PageHero({ eyebrow, title, sub, image, children }: { eyebrow:string; title:string; sub?:string; image:string; children?:ReactNode }) {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : 70]);
  return (
    <header ref={ref} className="relative overflow-hidden">
      <motion.img src={image} alt="" style={{ y }} className="absolute inset-0 h-[118%] w-full object-cover"/>
      <div className="absolute inset-0 bg-gradient-to-b from-charcoal/80 via-charcoal/55 to-charcoal/80"/>
      <div className="relative mx-auto max-w-7xl px-5 pb-16 pt-36 sm:px-8 lg:pb-20 lg:pt-44">
        <motion.div initial={{opacity:0,y:24}} animate={{opacity:1,y:0}} transition={{duration:.7}}>
          <p className="flex items-center gap-3 text-[11px] font-bold uppercase tracking-[0.3em] text-gold"><span className="h-1.5 w-1.5 rotate-45 bg-gold"/>{eyebrow}</p>
          <h1 className="font-display mt-3 max-w-3xl text-4xl leading-[1.08] text-white sm:text-5xl lg:text-6xl">{title}</h1>
          {sub && <p className="mt-4 max-w-2xl text-[15px] leading-relaxed text-white/80">{sub}</p>}
          {children}
        </motion.div>
      </div>
      <div className="gold-line absolute inset-x-0 bottom-0 opacity-70"/>
    </header>
  );
}

/* ── Navbar ───────────────────────────────────────────────── */
const NAV = [
  {to:"/",label:"Home"},{to:"/hotels",label:"Hotels"},{to:"/rooms",label:"Rooms"},
  {to:"/destinations",label:"Destinations"},{to:"/experiences",label:"Experiences"},
  {to:"/offers",label:"Offers"},{to:"/about",label:"About"},{to:"/contact",label:"Contact"},
];
export function Navbar() {
  const { theme, toggleTheme, favorites, currency, setCurrency } = useApp();
  const [open,setOpen]=useState(false); const [moreOpen,setMoreOpen]=useState(false); const [scrolled,setScrolled]=useState(false);
  const loc = useLocation();
  const isHome = loc.pathname === "/";
  useEffect(()=>{ const fn=()=>setScrolled(window.scrollY>40); fn(); window.addEventListener("scroll",fn); return ()=>window.removeEventListener("scroll",fn); },[]);
  return (
    <header className={cn("fixed inset-x-0 top-0 z-50 transition-all duration-300", scrolled || !isHome ? "bg-ivory/92 shadow-soft backdrop-blur dark:bg-[#171a18]/95" : "bg-gradient-to-b from-black/45 to-transparent")}>
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-5 py-3.5 sm:px-8">
        <Link to="/" className="flex items-center gap-3" aria-label="LuxeStay home">
          <span className="flex h-11 w-11 items-center justify-center rounded-full bg-charcoal font-display text-xl text-gold ring-1 ring-gold/60 dark:bg-gold dark:text-charcoal">L</span>
          <span className="leading-none">
            <span className={cn("font-display block text-[22px]", scrolled||!isHome ? "text-charcoal dark:text-ivory":"text-white")}>Luxe<span className="italic text-gold">Stay</span></span>
            <span className={cn("mt-1 block text-[8.5px] font-semibold uppercase tracking-[0.32em]", scrolled||!isHome?"text-muted":"text-white/70")}>Hotels & Resorts</span>
          </span>
        </Link>
        <nav className="hidden items-center gap-6 xl:flex" aria-label="Primary">
          {NAV.slice(0,6).map(n=>(
            <NavLink key={n.to} to={n.to} className={({isActive})=>cn("text-[12px] font-semibold uppercase tracking-[0.14em] transition hover:text-gold", isActive?"text-gold":(scrolled||!isHome)?"text-charcoal dark:text-ivory":"text-white")}>{n.label}</NavLink>
          ))}
          <div className="relative">
            <button type="button" onClick={()=>setMoreOpen(!moreOpen)} aria-expanded={moreOpen} className={cn("flex items-center gap-1 text-[12px] font-semibold uppercase tracking-[0.14em] transition hover:text-gold", (scrolled||!isHome)?"text-charcoal dark:text-ivory":"text-white")}>More <ChevronRight size={13} className={cn("transition",moreOpen?"rotate-90":"rotate-0")}/></button>
            <AnimatePresence>{moreOpen && <motion.div initial={{opacity:0,y:8}} animate={{opacity:1,y:0}} exit={{opacity:0,y:8}} className="absolute right-0 top-full z-50 mt-4 w-52 rounded-2xl border border-beige bg-white p-2 shadow-luxe dark:border-white/10 dark:bg-charcoal">
              {[{to:"/about",label:"About LuxeStay"},{to:"/contact",label:"Contact"},{to:"/blog",label:"Travel journal"},{to:"/reviews",label:"Guest reviews"},{to:"/faq",label:"FAQ"},{to:"/wishlist",label:"Wishlist"},{to:"/bookings",label:"My bookings"}].map(item=><Link key={item.to} to={item.to} onClick={()=>setMoreOpen(false)} className="block rounded-xl px-3 py-2.5 text-[13px] font-medium text-charcoal transition hover:bg-beige dark:text-ivory dark:hover:bg-white/10">{item.label}</Link>)}
            </motion.div>}</AnimatePresence>
          </div>
        </nav>
        <div className="flex items-center gap-2 sm:gap-3">
          <label className="sr-only" htmlFor="header-currency">Display currency</label>
          <select id="header-currency" value={currency} onChange={e=>setCurrency(e.target.value as Currency)} aria-label="Display currency" title="Display currency · demo conversion rates" className={cn("h-9 w-[66px] cursor-pointer rounded-full px-2 text-[11px] font-bold outline-none transition sm:w-[76px] sm:text-xs",scrolled||!isHome?"bg-beige text-charcoal dark:bg-white/10 dark:text-ivory":"bg-white/15 text-white backdrop-blur")}>
            {CURRENCIES.map(c=><option key={c.code} value={c.code} className="bg-white text-charcoal">{c.code}</option>)}
          </select>
          <button onClick={toggleTheme} aria-label={theme==="light"?"Switch to dark theme":"Switch to light theme"} className={cn("flex h-9 w-9 items-center justify-center rounded-full transition hover:scale-105", scrolled||!isHome?"bg-beige text-charcoal dark:bg-white/10 dark:text-ivory":"bg-white/15 text-white backdrop-blur")}>{theme==="light"?<Moon size={16}/>:<Sun size={16}/>}</button>
          <Link to="/wishlist" aria-label={`Wishlist, ${favorites.length} saved`} className={cn("relative flex h-9 w-9 items-center justify-center rounded-full transition hover:scale-105", scrolled||!isHome?"bg-beige text-charcoal dark:bg-white/10 dark:text-ivory":"bg-white/15 text-white backdrop-blur")}>
            <Heart size={16} fill={favorites.length?"currentColor":"none"}/>
            {favorites.length>0 && <span className="absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full bg-gold text-[10px] font-bold text-charcoal">{favorites.length}</span>}
          </Link>
          <Link to="/booking" className="hidden rounded-full bg-gold px-5 py-2.5 text-[12px] font-bold uppercase tracking-widest text-charcoal shadow-soft transition hover:bg-charcoal hover:text-white sm:block dark:hover:bg-ivory dark:hover:text-charcoal">Book Now</Link>
          <button className={cn("flex h-9 w-9 items-center justify-center rounded-full xl:hidden", scrolled||!isHome?"bg-beige text-charcoal dark:bg-white/10 dark:text-ivory":"bg-white/15 text-white backdrop-blur")} onClick={()=>setOpen(!open)} aria-label="Toggle menu" aria-expanded={open}>{open?<X size={18}/>:<Menu size={18}/>}</button>
        </div>
      </div>
      <AnimatePresence>{open && (
        <motion.nav initial={{height:0,opacity:0}} animate={{height:"auto",opacity:1}} exit={{height:0,opacity:0}} className="overflow-hidden border-t border-beige bg-ivory dark:border-white/10 dark:bg-[#171a18] xl:hidden" aria-label="Mobile">
          <div className="space-y-1 px-5 py-4">
            {[...NAV,{to:"/wishlist",label:`Wishlist (${favorites.length})`},{to:"/bookings",label:"My bookings"},{to:"/blog",label:"Journal"},{to:"/reviews",label:"Reviews"},{to:"/faq",label:"FAQ"}].map(n=>(
              <NavLink key={n.to+n.label} to={n.to} onClick={()=>setOpen(false)} className={({isActive})=>cn("block rounded-xl px-4 py-3 text-sm font-semibold", isActive?"bg-forest text-white":"text-charcoal hover:bg-beige dark:text-ivory dark:hover:bg-white/10")}>{n.label}</NavLink>
            ))}
            <Link to="/booking" onClick={()=>setOpen(false)} className="mt-2 block rounded-full bg-gold py-3.5 text-center text-sm font-bold uppercase tracking-widest text-charcoal">Book Now</Link>
            <label className="mt-3 flex items-center justify-between rounded-xl bg-beige px-4 py-3 text-[12px] font-bold uppercase tracking-widest dark:bg-white/10" htmlFor="mobile-currency">Display currency
              <select id="mobile-currency" value={currency} onChange={e=>setCurrency(e.target.value as Currency)} className="rounded-full bg-white px-3 py-1.5 text-xs dark:bg-charcoal">
                {CURRENCIES.map(c=><option key={c.code} value={c.code}>{c.code}</option>)}
              </select>
            </label>
            <p className="px-2 pt-2 text-[10px] text-muted">Currency conversions are fixed demo rates, not live exchange quotes.</p>
            <p className="px-2 pt-3 text-[11px] text-muted">Exceptional Stays. Unforgettable Moments.</p>
          </div>
        </motion.nav>)}
      </AnimatePresence>
    </header>
  );
}


/* ── Footer ───────────────────────────────────────────────── */
export function Footer() {
  const { toggleTheme, resetDemo, toast } = useApp();
  const [email,setEmail]=useState("");
  const col = "text-[11px] font-bold uppercase tracking-[0.22em] text-gold";
  const link = "block py-1.5 text-[13.5px] text-white/65 transition hover:text-gold";
  return (
    <footer className="bg-charcoal text-white">
      <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr_1fr_1.4fr]">
          <div>
            <Link to="/" className="flex items-center gap-3"><span className="flex h-11 w-11 items-center justify-center rounded-full bg-gold font-display text-xl text-charcoal">L</span><span className="font-display text-2xl">Luxe<span className="italic text-gold">Stay</span></span></Link>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-white/60">Exceptional Stays. Unforgettable Moments. A curated collection of independent boutique hotels, resorts and villas — demo content throughout this template.</p>
            <p className="mt-5 text-sm text-white/60">{BRAND.email}<br/>{BRAND.phone}</p>
            <div className="mt-5 flex flex-wrap gap-2">
              <button onClick={toggleTheme} className="inline-flex items-center gap-2 rounded-full border border-white/20 px-4 py-2 text-xs font-semibold hover:border-gold hover:text-gold"><Moon size={13}/> Toggle light / dark</button>
              <button onClick={resetDemo} className="inline-flex items-center gap-2 rounded-full border border-white/20 px-4 py-2 text-xs font-semibold hover:border-gold hover:text-gold"><RotateCcw size={13}/> Reset demo data</button>
            </div>
          </div>
          <nav aria-label="Explore"><p className={col}>Explore</p><div className="mt-4">
            <Link className={link} to="/hotels">All Hotels</Link><Link className={link} to="/rooms">Rooms & Suites</Link><Link className={link} to="/destinations">Destinations</Link><Link className={link} to="/experiences">Experiences</Link><Link className={link} to="/offers">Special Offers</Link></div></nav>
          <nav aria-label="Company"><p className={col}>Company</p><div className="mt-4">
            <Link className={link} to="/about">About LuxeStay</Link><Link className={link} to="/reviews">Guest Reviews</Link><Link className={link} to="/blog">Travel Journal</Link><Link className={link} to="/faq">FAQ</Link><Link className={link} to="/contact">Contact</Link><Link className={link} to="/wishlist">Wishlist</Link><Link className={link} to="/bookings">My Bookings</Link></div></nav>
          <div>
            <p className={col}>The LuxeStay Letter</p>
            <p className="mt-4 text-sm leading-relaxed text-white/60">Seasonal openings, member fares and stories from the road — once a month, never more.</p>
            <form className="mt-4 flex overflow-hidden rounded-full bg-white/10 ring-1 ring-white/15 focus-within:ring-gold" onSubmit={e=>{e.preventDefault(); if(!/^\S+@\S+\.\S+$/.test(email)){toast("Please enter a valid email");return;} toast("Welcome to the LuxeStay Letter", email); setEmail("");}}>
              <label className="sr-only" htmlFor="footer-email">Email address</label>
              <input id="footer-email" value={email} onChange={e=>setEmail(e.target.value)} placeholder="Your email" className="w-full bg-transparent px-4 py-3 text-sm text-white placeholder:text-white/40 outline-none"/>
              <button className="shrink-0 bg-gold px-5 text-sm font-bold text-charcoal hover:bg-ivory">Join</button>
            </form>
            <p className="mt-3 flex items-center gap-2 text-[12px] text-white/45"><Clock size={13}/> Concierge daily 08:00–22:00 (demo hours)</p>
          </div>
        </div>
        <div className="gold-line mt-14 opacity-40"/>
        <div className="mt-7 flex flex-col items-center justify-between gap-5 text-center sm:flex-row sm:items-end sm:text-left">
          <div>
            <p className="text-[12.5px] text-white/55">© {new Date().getFullYear()} LuxeStay — Exceptional Stays. Unforgettable Moments.</p>
            <p className="mt-1 text-[11.5px] text-white/40">Frontend demonstration template · no real bookings, payments or availability.</p>
          </div>
          <div className="shrink-0">
            <p className="font-display text-[17px] leading-tight text-white">LuxeStay</p>
            <p className="mt-0.5 text-[12px] font-semibold tracking-wide text-gold">Designed by PixelCoderStudio at Megamart.</p>
          </div>
        </div>
      </div>
    </footer>
  );
}

/* ── Back to top ──────────────────────────────────────────── */
export function BackToTop() {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 720);
    onScroll(); window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return (
    <AnimatePresence>
      {visible && (
        <motion.button
          initial={{ opacity: 0, scale: 0.85 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.85 }}
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          aria-label="Back to top"
          className="fixed bottom-5 left-5 z-40 hidden h-11 w-11 items-center justify-center rounded-full bg-charcoal/90 text-gold shadow-luxe backdrop-blur transition hover:bg-forest hover:text-white sm:flex dark:bg-gold dark:text-charcoal dark:hover:bg-ivory">
          <ChevronUp size={18}/>
        </motion.button>
      )}
    </AnimatePresence>
  );
}

/* ── Toasts viewport ──────────────────────────────────────── */
export function Toasts() {
  const { toasts, dismiss } = useApp();
  return (
    <div className="pointer-events-none fixed bottom-5 right-5 z-[100] flex w-[calc(100%-2.5rem)] max-w-sm flex-col gap-2" aria-live="polite">
      <AnimatePresence>{toasts.map(t=>(
        <motion.div key={t.id} initial={{opacity:0,x:40}} animate={{opacity:1,x:0}} exit={{opacity:0,x:40}} className="pointer-events-auto flex items-start gap-3 rounded-2xl bg-charcoal p-4 text-white shadow-luxe dark:bg-gold dark:text-charcoal">
          <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-forest text-white dark:bg-charcoal"><Check size={14}/></span>
          <span className="flex-1"><span className="block text-sm font-semibold">{t.title}</span>{t.msg && <span className="mt-0.5 block text-[12.5px] opacity-75">{t.msg}</span>}</span>
          <button onClick={()=>dismiss(t.id)} aria-label="Dismiss notification" className="opacity-60 hover:opacity-100"><X size={15}/></button>
        </motion.div>))}
      </AnimatePresence>
    </div>
  );
}
export { IMG };
