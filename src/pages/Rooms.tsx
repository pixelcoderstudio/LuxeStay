import { useMemo, useState } from "react";
import { Link, useParams, useNavigate } from "react-router-dom";
import { Search, Users, Maximize, BedDouble, Eye, Check, ChevronRight, Coffee, ShieldCheck, Clock } from "lucide-react";
import { ROOMS, hotelById, money } from "../data/data";
import { RoomCard, Gallery, PageHero, Reveal, SectionHeading, Pagination, FavButton, MobileBookBar, amenityIcon, IMG } from "../components/ui";
import { cn } from "../utils/cn";
import { useApp } from "../context/AppContext";

const CATS = ["All","Standard","Deluxe","Executive","Suite","Presidential"];
const CAT_META: Record<string,[string,string]> = {
  Standard:["Essential comfort","Smart, serene rooms for city nights and short stays."],
  Deluxe:["Elevated everyday","More space, better views, richer breakfasts."],
  Executive:["Work, beautifully","Lounge access, late checkout and desk-perfect light."],
  Suite:["Room to live in","Separate living space, spa bathrooms and sunset terraces."],
  Presidential:["The signature","Residence-scale privacy with dedicated host service."],
};

export function RoomsPage() {
  const [query,setQuery]=useState(""); const [cat,setCat]=useState("All");
  const [guests,setGuests]=useState(1); const [sort,setSort]=useState("popular");
  const [page,setPage]=useState(1); const PER=9;
  const filtered = useMemo(()=>{
    let l = ROOMS.filter(r=>{
      const h = hotelById(r.hotelId);
      const q = query.toLowerCase();
      return (cat==="All"||r.category===cat) && r.capacity>=guests &&
        (!q || `${r.name} ${r.category} ${h?.name} ${h?.destination}`.toLowerCase().includes(q));
    });
    if(sort==="price-low") l=[...l].sort((a,b)=>a.price-b.price);
    if(sort==="price-high") l=[...l].sort((a,b)=>b.price-a.price);
    if(sort==="size") l=[...l].sort((a,b)=>b.size-a.size);
    return l;
  },[query,cat,guests,sort]);
  const pages=Math.max(1,Math.ceil(filtered.length/PER));
  const shown=filtered.slice((page-1)*PER,page*PER);

  return (
    <main>
      <PageHero eyebrow="Rooms & suites" title="Choose how you'll sleep" sub={`${ROOMS.length} sample rooms across the LuxeStay collection — from essential comfort to presidential signatures.`} image={IMG.rooms[1]}>
        <div className="mt-8 flex max-w-2xl flex-wrap items-center gap-2 rounded-full bg-white p-1.5 shadow-luxe">
          <Search size={17} className="ml-3 text-muted"/>
          <label className="sr-only" htmlFor="room-search">Search rooms</label>
          <input id="room-search" value={query} onChange={e=>{setQuery(e.target.value);setPage(1);}} placeholder="Search rooms or hotels…" className="min-w-[140px] flex-1 bg-transparent text-sm text-charcoal outline-none placeholder:text-muted"/>
          <label className="flex items-center gap-2 rounded-full bg-beige px-3 py-2 text-[12px] font-semibold text-charcoal">
            <Users size={14} className="text-forest"/> Min guests
            <select aria-label="Minimum guests" value={guests} onChange={e=>{setGuests(+e.target.value);setPage(1);}} className="bg-transparent outline-none">
              {[1,2,3,4,5].map(n=><option key={n} value={n}>{n}+</option>)}
            </select>
          </label>
          <label className="sr-only" htmlFor="room-sort">Sort rooms</label>
          <select id="room-sort" value={sort} onChange={e=>setSort(e.target.value)} className="rounded-full bg-charcoal px-4 py-2.5 text-[12px] font-semibold text-white outline-none">
            <option value="popular">Popular first</option><option value="price-low">Price ↑</option><option value="price-high">Price ↓</option><option value="size">Largest first</option>
          </select>
        </div>
      </PageHero>

      <section className="mx-auto max-w-7xl px-5 py-14 sm:px-8 lg:py-16">
        <div className="flex gap-2 overflow-x-auto pb-2 no-scrollbar" role="tablist" aria-label="Room categories">
          {CATS.map(c=>(
            <button key={c} role="tab" aria-selected={cat===c} onClick={()=>{setCat(c);setPage(1);}} className={cn("shrink-0 rounded-full px-5 py-2.5 text-[13px] font-bold transition", cat===c?"bg-charcoal text-white shadow-soft dark:bg-gold dark:text-charcoal":"bg-white shadow-sm hover:bg-beige dark:bg-charcoal dark:hover:bg-white/10")}>
              {c} <span className="opacity-60 font-semibold">{c==="All"?ROOMS.length:ROOMS.filter(r=>r.category===c).length}</span>
            </button>
          ))}
        </div>

        {cat!=="All" && <Reveal><div className="mt-6 flex flex-wrap items-baseline gap-3 rounded-3xl bg-forest px-6 py-5 text-white dark:bg-forest-deep"><h2 className="font-display text-2xl">{cat}: {CAT_META[cat][0]}</h2><p className="text-sm text-white/70">{CAT_META[cat][1]}</p></div></Reveal>}

        <p className="mt-8 text-sm text-muted"><b className="font-display text-xl text-charcoal dark:text-ivory">{filtered.length}</b> rooms match your search</p>
        {shown.length===0 ? (
          <div className="mt-8 rounded-3xl border border-dashed border-beige px-6 py-16 text-center dark:border-white/15">
            <p className="font-display text-3xl">No rooms fit that combination</p>
            <button onClick={()=>{setQuery("");setCat("All");setGuests(1);}} className="mt-5 rounded-full bg-forest px-6 py-3 text-sm font-semibold text-white dark:bg-gold dark:text-charcoal">Reset room search</button>
          </div>
        ) : (
          <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">{shown.map(r=><RoomCard key={r.id} room={r} hotelName={hotelById(r.hotelId)?.name}/>)}</div>
        )}
        <Pagination page={page} total={pages} setPage={p=>{setPage(p);window.scrollTo({top:0,behavior:"smooth"});}}/>

        <div className="mt-16 grid gap-5 md:grid-cols-3">
          {CATS.slice(1).slice(0,3).map(c=>(
            <Reveal key={c}><button onClick={()=>{setCat(c);setPage(1);window.scrollTo({top:320,behavior:"smooth"});}} className="group relative block w-full overflow-hidden rounded-3xl text-left">
              <img src={ROOMS.find(r=>r.category===c)?.image||IMG.rooms[0]} alt={`${c} rooms`} className="img-zoom h-56 w-full object-cover"/>
              <span className="absolute inset-0 bg-gradient-to-t from-black/75 to-transparent"/>
              <span className="absolute bottom-4 left-5 text-white"><span className="font-display block text-2xl">{c} Rooms</span><span className="text-[13px] text-white/75">{CAT_META[c][1]}</span></span>
            </button></Reveal>
          ))}
        </div>
      </section>
    </main>
  );
}

export function RoomDetailPage() {
  const { id } = useParams(); const nav = useNavigate();
  const { currency } = useApp();
  const room = ROOMS.find(r=>r.id===id);
  if (!room) return (
    <main className="mx-auto max-w-3xl px-5 pb-24 pt-40 text-center">
      <p className="font-display text-5xl">Room not found</p>
      <Link to="/rooms" className="mt-6 inline-block rounded-full bg-forest px-6 py-3 text-sm font-semibold text-white dark:bg-gold dark:text-charcoal">Browse rooms</Link>
    </main>);
  const hotel = hotelById(room.hotelId);
  const related = ROOMS.filter(r=>r.id!==room.id && (r.category===room.category||r.hotelId===room.hotelId)).slice(0,3);

  return (
    <main className="pb-20 lg:pb-0">
      <section className="mx-auto max-w-7xl px-5 pt-28 sm:px-8 lg:pt-32">
        <nav className="flex flex-wrap items-center gap-1.5 text-[12.5px] text-muted" aria-label="Breadcrumb">
          <Link to="/" className="hover:text-forest">Home</Link><ChevronRight size={13}/><Link to="/rooms" className="hover:text-forest">Rooms</Link><ChevronRight size={13}/>
          {hotel && <><Link to={`/hotels/${hotel.id}`} className="hover:text-forest">{hotel.name}</Link><ChevronRight size={13}/></>}
          <span className="font-semibold text-charcoal dark:text-ivory">{room.name}</span>
        </nav>
        <div className="mt-5 flex flex-wrap items-start justify-between gap-4">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.28em] text-forest dark:text-gold">Experience luxury · {room.category}</p>
            <h1 className="font-display mt-2 text-4xl leading-tight text-charcoal sm:text-5xl dark:text-ivory">{room.name}</h1>
            {hotel && <Link to={`/hotels/${hotel.id}`} className="mt-2 block text-[15px] text-muted hover:text-forest">at {hotel.name} · {hotel.destination}</Link>}
          </div>
          <span className="mt-1"><FavButton favKey={`room:${room.id}`} label={room.name}/></span>
        </div>
        <div className="mt-7 grid gap-8 lg:grid-cols-[1fr_360px]">
          <div>
            <Gallery images={room.gallery} name={room.name}/>
            <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
              {[[Maximize,`${room.size} m²`,"Room size"],[Users,`${room.capacity} guests`,"Capacity"],[BedDouble,room.bed,"Bedding"],[Eye,room.view,"View"]].map(([Icon,v,l]:any,i)=>(
                <div key={i} className="rounded-2xl bg-white p-4 text-center shadow-soft dark:bg-charcoal"><Icon size={19} className="mx-auto text-gold"/><p className="mt-2 text-[13px] font-bold">{v}</p><p className="text-[11px] uppercase tracking-widest text-muted">{l}</p></div>
              ))}
            </div>
            <Reveal><div className="mt-8">
              <h2 className="font-display text-2xl text-charcoal dark:text-ivory">About this room</h2>
              <p className="mt-3 text-[15.5px] leading-[1.85] text-charcoal/85 dark:text-ivory/85">{room.description}</p>
              <p className="mt-3 text-[15.5px] leading-[1.85] text-charcoal/85 dark:text-ivory/85">Floor {room.floor.replace("Floor ","")} · {room.view} · {room.breakfast?"Breakfast included in displayed rate — confirm at booking.":"Breakfast can be added in the booking wizard."} Sample copy — replace with your property's own room story.</p>
            </div></Reveal>

            <Reveal><div className="mt-10">
              <h2 className="font-display text-2xl text-charcoal dark:text-ivory">Advantages & amenities</h2>
              <div className="mt-5 grid gap-3 sm:grid-cols-2">
                {room.amenities.map(a=>(
                  <div key={a} className="flex items-center gap-3 rounded-2xl bg-white p-4 shadow-soft dark:bg-charcoal"><span className="text-forest dark:text-gold">{amenityIcon(a)}</span><span className="text-sm font-medium">{a}</span></div>
                ))}
              </div>
            </div></Reveal>

            <Reveal><div className="mt-10 rounded-3xl border border-beige bg-white p-6 shadow-soft dark:border-white/10 dark:bg-charcoal">
              <h2 className="font-display text-2xl text-charcoal dark:text-ivory">House rules</h2>
              <ul className="mt-4 grid gap-3 text-sm text-muted sm:grid-cols-2">
                <li className="flex gap-2"><Clock size={16} className="mt-0.5 shrink-0 text-gold"/> Check-in from 15:00 · Check-out by 11:00</li>
                <li className="flex gap-2"><Users size={16} className="mt-0.5 shrink-0 text-gold"/> Maximum {room.capacity} guests in this room</li>
                <li className="flex gap-2"><ShieldCheck size={16} className="mt-0.5 shrink-0 text-gold"/> Non-smoking · ID required at check-in</li>
                <li className="flex gap-2"><Coffee size={16} className="mt-0.5 shrink-0 text-gold"/> Quiet hours 22:00–08:00 (demo policy)</li>
              </ul>
            </div></Reveal>
          </div>

          <aside className="lg:sticky lg:top-24 lg:self-start" aria-label="Rate summary">
            <div className="overflow-hidden rounded-3xl bg-white shadow-luxe dark:bg-charcoal">
              <div className="bg-forest p-6 text-white dark:bg-forest-deep">
                <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-gold">From {money(room.price,currency)} / night</p>
                <p className="font-display mt-2 text-3xl leading-snug">Your {room.category.toLowerCase()} escape</p>
                {room.oldPrice && <p className="mt-1 text-sm text-white/65"><span className="line-through">{money(room.oldPrice,currency)}</span> demo saving today</p>}
              </div>
              <div className="p-6">
                <ul className="space-y-2.5 text-[13.5px] text-muted">
                  <li className="flex gap-2"><Check size={15} className="mt-0.5 text-forest dark:text-gold"/> {room.bed} · {room.size} m² · {room.floor}</li>
                  <li className="flex gap-2"><Check size={15} className="mt-0.5 text-forest dark:text-gold"/> Sleeps {room.capacity} · {room.view}</li>
                  <li className="flex gap-2"><Check size={15} className="mt-0.5 text-forest dark:text-gold"/> {room.breakfast?"Breakfast included":"Breakfast add-on available"}</li>
                  <li className="flex gap-2"><Check size={15} className="mt-0.5 text-forest dark:text-gold"/> Free cancellation 72h before arrival (demo)</li>
                </ul>
                <button onClick={()=>nav(`/booking?hotel=${room.hotelId}&room=${room.id}`)} className="mt-6 w-full rounded-full bg-forest py-3.5 text-[13px] font-bold uppercase tracking-widest text-white transition hover:bg-charcoal dark:bg-gold dark:text-charcoal">Book this room</button>
                <p className="mt-3 text-center text-[11.5px] text-muted">Demo only — no real reservation or payment.</p>
                {hotel && <Link to={`/hotels/${hotel.id}`} className="mt-4 block text-center text-[13px] font-bold text-forest hover:underline dark:text-gold">View {hotel.name} →</Link>}
              </div>
            </div>
          </aside>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 pb-20 sm:px-8">
        <SectionHeading align="left" eyebrow="You may also like" title="Related rooms"/>
        <div className="mt-9 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">{related.map(r=><RoomCard key={r.id} room={r} hotelName={hotelById(r.hotelId)?.name}/>)}</div>
      </section>
      <MobileBookBar price={room.price} to={`/booking?hotel=${room.hotelId}&room=${room.id}`} label="Book this room"/>
    </main>
  );
}

