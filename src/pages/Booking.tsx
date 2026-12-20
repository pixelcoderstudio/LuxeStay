import { useEffect, useMemo, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, ArrowLeft, Check, MapPin, CalendarDays, Users, BedDouble, Sparkles, ShieldCheck, Info, RotateCcw, PartyPopper, Mail, Phone, Globe2 } from "lucide-react";
import { HOTELS, ROOMS, ADDONS, OFFERS, Currency, money, calcPrice, nightsBetween, fmtDate, hotelById, roomById, roomsForHotel } from "../data/data";
import { Counter, Stars, todayISO, plusDaysISO, addDaysISO, PageHero, IMG } from "../components/ui";
import { useApp } from "../context/AppContext";
import { cn } from "../utils/cn";

const STEPS = ["Hotel","Room","Dates","Guests & Rooms","Your Details","Review & Confirm"];
const inputCls = "mt-1.5 w-full rounded-xl border border-beige bg-white px-4 py-3 text-sm text-charcoal shadow-sm outline-none transition focus:border-gold dark:border-white/15 dark:bg-charcoal dark:text-ivory";
const labelCls = "block text-[12px] font-bold uppercase tracking-[0.14em] text-forest dark:text-gold";

type Draft = {
  hotelId:string; roomId:string; checkin:string; checkout:string;
  adults:number; children:number; rooms:number; addons:string[];
  promoCode:string; promoOfferId:string;
  name:string; email:string; phone:string; country:string; requests:string;
};
const blank = ():Draft => ({ hotelId:HOTELS[2].id, roomId:"", checkin:plusDaysISO(7), checkout:plusDaysISO(10), adults:2, children:0, rooms:1, addons:[], promoCode:"", promoOfferId:"", name:"", email:"", phone:"", country:"", requests:"" });

export default function BookingPage() {
  const [params] = useSearchParams(); const { toast, currency, addBooking } = useApp();
  const [step,setStep]=useState(0);
  const [done,setDone]=useState<string|null>(null);
  const [errors,setErrors]=useState<Record<string,string>>({});
  const [promoStatus,setPromoStatus]=useState("");
  const [accepted,setAccepted]=useState(false);
  const [d,setD]=useState<Draft>(()=>{
    const saved = (()=>{ try{ return JSON.parse(localStorage.getItem("luxestay-booking")||"null"); }catch{ return null; } })();
    const base = { ...blank(), ...(saved||{}), name:"", email:"", phone:"", country:"", requests:"" };
    const requestedOffer = OFFERS.find(o=>o.id===params.get("offer"));
    if(requestedOffer){
      base.hotelId=requestedOffer.hotelId;
      base.roomId=roomsForHotel(requestedOffer.hotelId)[0]?.id||"";
      base.promoCode=requestedOffer.code;
      base.promoOfferId=requestedOffer.id;
    }
    const h = params.get("hotel"); if(h && hotelById(h)) base.hotelId=h;
    const r = params.get("room"); if(r && roomById(r)){ base.roomId=r; base.hotelId=roomById(r)!.hotelId; }
    if(params.get("checkin")) base.checkin=params.get("checkin")!;
    if(params.get("checkout")) base.checkout=params.get("checkout")!;
    return base;
  });
  useEffect(()=>{
    const { name:_name, email:_email, phone:_phone, country:_country, requests:_requests, ...safeDraft } = d;
    localStorage.setItem("luxestay-booking", JSON.stringify(safeDraft));
  },[d]);
  useEffect(()=>{
    const requestedOffer = OFFERS.find(o=>o.id===params.get("offer"));
    const requestedHotel = params.get("hotel");
    const requestedRoom = params.get("room");
    if(requestedOffer || requestedHotel || requestedRoom){
      setStep(0); setDone(null);
      setD(previous=>{
        const next={...previous};
        if(requestedOffer){ next.hotelId=requestedOffer.hotelId; next.promoCode=requestedOffer.code; next.promoOfferId=requestedOffer.id; next.roomId=roomsForHotel(requestedOffer.hotelId)[0]?.id||""; }
        if(requestedHotel && hotelById(requestedHotel)){ next.hotelId=requestedHotel; next.roomId=roomsForHotel(requestedHotel)[0]?.id||""; }
        if(requestedRoom && roomById(requestedRoom)){ next.roomId=requestedRoom; next.hotelId=roomById(requestedRoom)!.hotelId; }
        if(params.get("checkin")) next.checkin=params.get("checkin")!;
        if(params.get("checkout")) next.checkout=params.get("checkout")!;
        return next;
      });
    }
  },[params]);

  const hotel = hotelById(d.hotelId) || HOTELS[0];
  const hotelRooms = roomsForHotel(hotel.id).length ? roomsForHotel(hotel.id) : ROOMS.slice(0,4);
  const room = roomById(d.roomId) || hotelRooms[0];
  const activeOffer = OFFERS.find(o=>o.id===d.promoOfferId && o.hotelId===hotel.id) || null;
  const nights = nightsBetween(d.checkin,d.checkout);
  const calc = useMemo(()=>calcPrice(room?.price||hotel.price, nights||1, d.rooms, d.addons, d.adults+d.children, activeOffer),[room,nights,d.rooms,d.addons,d.adults,d.children,hotel.price,activeOffer]);

  const set = (patch:Partial<Draft>)=>setD(prev=>({...prev,...patch}));
  const pickHotel = (id:string)=>{
    const rooms=roomsForHotel(id);
    const matchingOffer=OFFERS.find(o=>o.id===d.promoOfferId && o.hotelId===id);
    set({hotelId:id, roomId:rooms[0]?.id||"", ...(matchingOffer?{}:{promoOfferId:"",promoCode:""})});
    if(d.promoOfferId && !matchingOffer) setPromoStatus("This offer is linked to a different demo hotel, so it was removed.");
  };
  const applyPromo = ()=>{
    const match=OFFERS.find(o=>o.code.toLowerCase()===d.promoCode.trim().toLowerCase());
    if(!match){ set({promoOfferId:""}); setPromoStatus("That demo code was not found. Check the offer and try again."); return; }
    if(match.hotelId!==hotel.id){ set({promoOfferId:""}); setPromoStatus(`This code is for ${hotelById(match.hotelId)?.name||"another hotel"}. Select that hotel to use it.`); return; }
    set({promoCode:match.code,promoOfferId:match.id});
    setPromoStatus(`${match.discount} applied to the room subtotal (demo).`);
    toast("Demo offer applied", match.title);
  };

  const validateStep = ():boolean => {
    const e:Record<string,string>={};
    if(step===0 && !d.hotelId) e.hotel="Please select a hotel";
    if(step===1 && !room) e.room="Please select a room";
    if(step===2){ if(!d.checkin) e.checkin="Choose a check-in date"; if(!d.checkout) e.checkout="Choose a check-out date"; if(d.checkout<=d.checkin) e.checkout="Check-out must be after check-in"; if(nights>30) e.checkout="Maximum stay in this demo is 30 nights"; }
    if(step===3 && room && d.adults+d.children>room.capacity*d.rooms) e.capacity=`This room fits ${room.capacity*d.rooms} guest${room.capacity*d.rooms===1?"":"s"} across ${d.rooms} room${d.rooms===1?"":"s"}. Add a room or adjust guests.`;
    if(step===4){
      if(d.name.trim().length<2) e.name="Please enter your full name";
      if(!/^\S+@\S+\.\S+$/.test(d.email)) e.email="Please enter a valid email";
      if(d.phone.replace(/\D/g,"").length<7) e.phone="Please enter a valid phone number";
      if(!d.country.trim()) e.country="Please enter your country";
    }
    if(step===5 && !accepted) e.agree="Please acknowledge that this is a frontend demo.";
    setErrors(e);
    if(Object.keys(e).length){ toast("A few details need attention","Please check the highlighted fields."); return false; }
    return true;
  };
  const next = ()=>{ if(!validateStep()) return; if(step===5){ confirm(); return;} setStep(s=>Math.min(s+1,5)); window.scrollTo({top:0,behavior:"smooth"}); };
  const back = ()=>{ setStep(s=>Math.max(s-1,0)); window.scrollTo({top:0,behavior:"smooth"}); };
  const confirm = ()=>{
    if(!validateStep()) return;
    const ref = "LX-" + Math.random().toString(36).slice(2,8).toUpperCase();
    addBooking({
      ref, hotelId:hotel.id, hotelName:hotel.name, destination:hotel.destination, country:hotel.country,
      roomId:room?.id||"", roomName:room?.name||"Selected room", roomCategory:room?.category||"—",
      checkin:d.checkin, checkout:d.checkout, nights,
      adults:d.adults, children:d.children, rooms:d.rooms,
      addons:[...d.addons], promoCode:activeOffer?.code||"", total:calc.total, currency,
      createdAt:new Date().toISOString(),
    });
    setDone(ref); toast("Demo reservation saved", "Stored on this device only — view it under My Bookings.");
    localStorage.removeItem("luxestay-booking");
    window.scrollTo({top:0});
  };

  if (done) return (
    <main className="mx-auto max-w-3xl px-5 pb-24 pt-36 sm:px-8 lg:pt-40">
      <motion.div initial={{opacity:0,y:24}} animate={{opacity:1,y:0}} className="overflow-hidden rounded-[2rem] bg-white shadow-luxe dark:bg-charcoal">
        <div className="bg-forest px-7 py-10 text-center text-white dark:bg-forest-deep">
          <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-gold text-charcoal"><PartyPopper size={28}/></span>
          <h1 className="font-display mt-5 text-3xl sm:text-4xl">Thank you — demo booking summarised</h1>
          <p className="mx-auto mt-3 max-w-lg text-sm leading-relaxed text-white/75">This is a frontend demonstration only. No real reservation has been created, no payment processed, and no email sent.</p>
          <p className="mt-5 inline-block rounded-full bg-white/12 px-5 py-2 text-sm font-bold tracking-[0.2em]">REF {done}</p>
        </div>
        <div className="p-7">
          <SummaryRows d={d} hotel={hotel} room={room} calc={calc} nights={nights} currency={currency}/>
          <p className="mt-5 flex items-center gap-2 rounded-2xl bg-beige/60 px-4 py-3 text-[13px] text-muted dark:bg-white/5"><span className="font-semibold text-charcoal dark:text-ivory">Saved to My Bookings.</span> This demo reservation is stored on this device only.</p>
          <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            <Link to="/bookings" className="rounded-full bg-charcoal py-3 text-center text-[13px] font-bold text-white dark:bg-gold dark:text-charcoal">My Bookings</Link>
            <Link to="/hotels" className="rounded-full border border-charcoal/25 py-3 text-center text-[13px] font-bold dark:border-white/25">Browse more hotels</Link>
            <Link to="/destinations" className="rounded-full border border-charcoal/25 py-3 text-center text-[13px] font-bold dark:border-white/25">Explore destinations</Link>
            <button onClick={()=>{setD(blank()); setDone(null); setStep(0);}} className="flex items-center justify-center gap-2 rounded-full bg-forest py-3 text-[13px] font-bold text-white dark:bg-gold dark:text-charcoal"><RotateCcw size={14}/> New demo booking</button>
          </div>
        </div>
      </motion.div>
    </main>
  );

  return (
    <main>
      <PageHero eyebrow="Reserve your stay" title="Booking, beautifully simple" sub="Six considered steps. Instant demo pricing with an itemised breakdown — no payment, no real reservation." image={IMG.lobbies[0]}/>
      <div className="mx-auto grid max-w-7xl gap-8 px-5 py-12 sm:px-8 lg:grid-cols-[1fr_380px] lg:py-16">
        <section>
          {/* Stepper */}
          <ol className="flex gap-1 overflow-x-auto no-scrollbar pb-1" aria-label="Booking progress">
            {STEPS.map((s,i)=>(
              <li key={s} className="flex shrink-0 items-center gap-1">
                <button onClick={()=>{ if(i<step){setStep(i);} }} aria-current={step===i?"step":undefined} className={cn("flex items-center gap-2 rounded-full px-3.5 py-2 text-[12px] font-bold transition", i===step?"bg-charcoal text-white dark:bg-gold dark:text-charcoal": i<step?"bg-forest/15 text-forest dark:text-gold":"bg-beige/70 text-muted dark:bg-white/10")}>
                  <span className={cn("flex h-5 w-5 items-center justify-center rounded-full text-[10px]", i<step?"bg-forest text-white":"bg-white/25")}>{i<step?<Check size={11}/>:i+1}</span>
                  <span className="hidden sm:inline">{s}</span><span className="sm:hidden">{s.split(" ")[0]}</span>
                </button>
                {i<STEPS.length-1 && <span className="h-px w-3 bg-beige dark:bg-white/15"/>}
              </li>
            ))}
          </ol>
          <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-beige dark:bg-white/10"><motion.div animate={{width:`${((step+1)/6)*100}%`}} className="h-full bg-gold"/></div>

          <div className="mt-8 rounded-3xl border border-beige bg-white p-6 shadow-soft dark:border-white/10 dark:bg-charcoal sm:p-8">
            <AnimatePresence mode="wait">
              <motion.div key={step} initial={{opacity:0,x:24}} animate={{opacity:1,x:0}} exit={{opacity:0,x:-24}} transition={{duration:.3}}>
                {step===0 && (
                  <div>
                    <h2 className="font-display text-3xl text-charcoal dark:text-ivory">Select your hotel</h2>
                    <p className="mt-2 text-sm text-muted">{HOTELS.length} sample properties — search the full directory for filters.</p>
                    <div className="mt-6 grid gap-4 sm:grid-cols-2">
                      {HOTELS.map(h=>(
                        <button key={h.id} onClick={()=>pickHotel(h.id)} aria-pressed={d.hotelId===h.id} className={cn("group flex gap-4 overflow-hidden rounded-2xl border-2 p-3 text-left transition", d.hotelId===h.id?"border-forest bg-forest/5 dark:border-gold dark:bg-gold/10":"border-beige hover:border-gold dark:border-white/10")}>
                          <img src={h.image} alt={h.name} className="h-20 w-24 shrink-0 rounded-xl object-cover"/>
                          <span className="min-w-0">
                            <span className="flex items-center gap-2"><b className="truncate text-sm">{h.name}</b>{d.hotelId===h.id && <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-forest text-white dark:bg-gold dark:text-charcoal"><Check size={11}/></span>}</span>
                            <span className="mt-0.5 flex items-center gap-1 text-[12px] text-muted"><MapPin size={12} className="text-gold"/>{h.destination} · {h.type}</span>
                            <span className="mt-1 flex items-center gap-2 text-[12px]"><Stars n={h.stars} size={11}/><span className="font-bold text-forest dark:text-gold">{h.rating.toFixed(1)}</span><span className="ml-auto font-display text-base">{money(h.price,currency)}<span className="text-[11px] text-muted">/night</span></span></span>
                          </span>
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {step===1 && (
                  <div>
                    <h2 className="font-display text-3xl text-charcoal dark:text-ivory">Choose your room at {hotel.name}</h2>
                    <div className="mt-6 space-y-4">
                      {hotelRooms.map(r=>(
                        <button key={r.id} onClick={()=>set({roomId:r.id})} aria-pressed={room?.id===r.id} className={cn("flex w-full gap-4 rounded-2xl border-2 p-3 text-left transition sm:gap-5 sm:p-4", room?.id===r.id?"border-forest bg-forest/5 shadow-soft dark:border-gold dark:bg-gold/10":"border-beige hover:border-gold dark:border-white/10")}>
                          <img src={r.image} alt={r.name} className="h-24 w-32 shrink-0 rounded-xl object-cover sm:h-28 sm:w-44"/>
                          <span className="min-w-0 flex-1">
                            <span className="flex items-start justify-between gap-2"><b className="font-display text-lg leading-snug">{r.name}</b>{room?.id===r.id && <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-forest text-white dark:bg-gold dark:text-charcoal"><Check size={13}/></span>}</span>
                            <span className="mt-1 block text-[12.5px] text-muted">{r.category} · {r.size} m² · {r.bed} · sleeps {r.capacity} · {r.view}{r.breakfast?" · Breakfast included":""}</span>
                            <span className="mt-2 block"><span className="font-display text-2xl">{money(r.price,currency)}</span><span className="text-[12px] text-muted"> /night (demo)</span></span>
                          </span>
                        </button>
                      ))}
                    </div>
                    <p className="mt-4 text-[13px] text-muted">Prefer a different property? <button className="font-bold text-forest underline dark:text-gold" onClick={()=>setStep(0)}>Go back to hotels</button> · or browse all <Link className="font-bold text-forest underline dark:text-gold" to="/rooms">rooms</Link>.</p>
                  </div>
                )}

                {step===2 && (
                  <div>
                    <h2 className="font-display text-3xl text-charcoal dark:text-ivory">Dates & enhancements</h2>
                    <div className="mt-6 grid gap-4 sm:grid-cols-2">
                      <div><label className={labelCls} htmlFor="ci">Check-in</label><input id="ci" type="date" min={todayISO()} value={d.checkin} onChange={e=>{ const v=e.target.value; if(d.checkout<=v){ set({checkin:v,checkout:addDaysISO(v,2)}); } else set({checkin:v}); }} className={inputCls}/>{errors.checkin&&<Err msg={errors.checkin}/>}</div>
                      <div><label className={labelCls} htmlFor="co">Check-out</label><input id="co" type="date" min={d.checkin} value={d.checkout} onChange={e=>set({checkout:e.target.value})} className={inputCls}/>{errors.checkout&&<Err msg={errors.checkout}/>}</div>
                    </div>
                    <p className="mt-3 flex items-center gap-2 rounded-xl bg-beige/70 px-4 py-3 text-sm dark:bg-white/5"><CalendarDays size={16} className="text-forest dark:text-gold"/> {nights} night{nights!==1?"s":""} · {fmtDate(d.checkin)} → {fmtDate(d.checkout)} <span className="text-muted">(check-in 15:00 · check-out 11:00 demo times)</span></p>
                    <div className="mt-8 rounded-2xl border border-beige bg-beige/35 p-5 dark:border-white/10 dark:bg-white/[0.03]">
                      <h3 className="font-display text-xl">Have an offer code?</h3>
                      <div className="mt-3 flex flex-col gap-2 sm:flex-row">
                        <label className="sr-only" htmlFor="promo-code">Offer code</label>
                        <input id="promo-code" value={d.promoCode} onChange={e=>{set({promoCode:e.target.value,promoOfferId:""});setPromoStatus("");}} placeholder="e.g. WEEKEND25" className={cn(inputCls,"mt-0 flex-1 uppercase tracking-[0.12em]")}/>
                        <button type="button" onClick={applyPromo} className="rounded-xl bg-charcoal px-5 py-3 text-[12px] font-bold uppercase tracking-widest text-white transition hover:bg-forest dark:bg-gold dark:text-charcoal">Apply code</button>
                      </div>
                      {promoStatus && <p className={cn("mt-2 text-[12.5px]",activeOffer?"font-semibold text-forest dark:text-gold":"text-muted")} aria-live="polite">{promoStatus}</p>}
                      {activeOffer && <p className="mt-2 text-[12px] text-muted">Offer: {activeOffer.title} · {activeOffer.discount} on room subtotal. Sample promotion only.</p>}
                    </div>
                    <h3 className="mt-8 font-display text-2xl">Optional enhancements</h3>
                    <p className="text-sm text-muted">Add-ons are priced per room where stated — all demo values.</p>
                    <div className="mt-4 grid gap-3 sm:grid-cols-2">
                      {ADDONS.map(a=>{ const on=d.addons.includes(a.id); return (
                        <button key={a.id} onClick={()=>set({addons:on?d.addons.filter(x=>x!==a.id):[...d.addons,a.id]})} aria-pressed={on} className={cn("flex items-center gap-3 rounded-2xl border-2 p-4 text-left transition", on?"border-forest bg-forest/5 dark:border-gold dark:bg-gold/10":"border-beige hover:border-gold dark:border-white/10")}>
                          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-beige text-lg dark:bg-white/10">{a.icon}</span>
                          <span className="flex-1"><span className="block text-sm font-semibold">{a.name}</span><span className="text-[12px] text-muted">{money(a.price,currency)} · {a.per}</span></span>
                          <span className={cn("flex h-6 w-6 items-center justify-center rounded-full border-2", on?"border-forest bg-forest text-white dark:border-gold dark:bg-gold dark:text-charcoal":"border-beige text-transparent")}><Check size={13}/></span>
                        </button>);})}
                    </div>
                  </div>
                )}

                {step===3 && (
                  <div>
                    <h2 className="font-display text-3xl text-charcoal dark:text-ivory">Guests & rooms</h2>
                    <p className="mt-2 text-sm text-muted">Each room sleeps up to {room?.capacity||2} guests in this demo. Add rooms for larger parties.</p>
                    <div className="mx-auto mt-6 max-w-md divide-y divide-beige dark:divide-white/10">
                      <Counter label="Adults" sub="Ages 13+" value={d.adults} set={v=>set({adults:v})} min={1} max={10}/>
                      <Counter label="Children" sub="Ages 0–12" value={d.children} set={v=>set({children:v})} min={0} max={6}/>
                      <Counter label="Rooms" sub="Same room type" value={d.rooms} set={v=>set({rooms:v})} min={1} max={6}/>
                    </div>
                    <p className="mt-4 flex items-center gap-2 rounded-xl bg-beige/70 px-4 py-3 text-sm dark:bg-white/5"><Users size={16} className="text-forest dark:text-gold"/> {d.adults+d.children} guest{(d.adults+d.children)!==1?"s":""} across {d.rooms} room{d.rooms!==1?"s":""} · {nights} night{nights!==1?"s":""}</p>
                    {errors.capacity && <Err msg={errors.capacity}/>}
                  </div>
                )}

                {step===4 && (
                  <div>
                    <h2 className="font-display text-3xl text-charcoal dark:text-ivory">Guest details</h2>
                    <p className="mt-2 flex items-center gap-1.5 text-sm text-muted"><ShieldCheck size={15} className="text-forest dark:text-gold"/> Demo only — nothing is stored on a server or sent anywhere.</p>
                    <div className="mt-6 grid gap-4 sm:grid-cols-2">
                      <div className="sm:col-span-2"><label className={labelCls} htmlFor="gname">Full name *</label><input id="gname" value={d.name} onChange={e=>set({name:e.target.value})} placeholder="Alexandra Laurent" className={inputCls} autoComplete="name"/>{errors.name&&<Err msg={errors.name}/>}</div>
                      <div><label className={labelCls} htmlFor="gemail">Email *</label><input id="gemail" type="email" value={d.email} onChange={e=>set({email:e.target.value})} placeholder="you@example.com" className={inputCls} autoComplete="email"/>{errors.email&&<Err msg={errors.email}/>}</div>
                      <div><label className={labelCls} htmlFor="gphone">Phone *</label><input id="gphone" type="tel" value={d.phone} onChange={e=>set({phone:e.target.value})} placeholder="+1 555 000 1234" className={inputCls} autoComplete="tel"/>{errors.phone&&<Err msg={errors.phone}/>}</div>
                      <div className="sm:col-span-2"><label className={labelCls} htmlFor="gcountry">Country *</label><input id="gcountry" value={d.country} onChange={e=>set({country:e.target.value})} placeholder="France" className={inputCls} autoComplete="country-name"/>{errors.country&&<Err msg={errors.country}/>}</div>
                      <div className="sm:col-span-2"><label className={labelCls} htmlFor="greq">Special requests <span className="font-normal normal-case text-muted">(optional)</span></label><textarea id="greq" rows={4} value={d.requests} onChange={e=>set({requests:e.target.value})} placeholder="High floor, anniversary flowers, early arrival…" className={inputCls}/></div>
                    </div>
                  </div>
                )}

                {step===5 && (
                  <div>
                    <h2 className="font-display text-3xl text-charcoal dark:text-ivory">Review & confirm</h2>
                    <p className="mt-2 text-sm text-muted">Please check everything. Confirming creates a demo summary on this device only.</p>
                    <SummaryRows d={d} hotel={hotel} room={room} calc={calc} nights={nights} currency={currency} detailed/>
                    <label className="mt-6 flex cursor-pointer items-start gap-3 rounded-2xl bg-beige/60 p-4 text-sm dark:bg-white/5">
                      <input id="agree" type="checkbox" checked={accepted} onChange={e=>{setAccepted(e.target.checked);setErrors(previous=>({...previous,agree:""}));}} className="mt-0.5 h-4 w-4 accent-[#34594A]"/>
                      <span>I understand this is a <b>frontend demonstration</b> — no real reservation, payment or email will be processed.</span>
                    </label>
                    {errors.agree && <Err msg={errors.agree}/>}
                  </div>
                )}
              </motion.div>
            </AnimatePresence>

            <div className="mt-8 flex items-center justify-between border-t border-beige pt-6 dark:border-white/10">
              <button onClick={back} disabled={step===0} className="inline-flex items-center gap-2 rounded-full border border-charcoal/25 px-5 py-3 text-[13px] font-bold transition done-not disabled:opacity-35 hover:border-gold dark:border-white/25"><ArrowLeft size={15}/> Previous</button>
              <p className="hidden text-[12px] text-muted sm:block">Step {step+1} of 6 · {STEPS[step]}</p>
              <button onClick={next} className="inline-flex items-center gap-2 rounded-full bg-forest px-6 py-3 text-[13px] font-bold text-white transition hover:bg-charcoal dark:bg-gold dark:text-charcoal">{step===5?"Confirm demo booking":"Next"} <ArrowRight size={15}/></button>
            </div>
          </div>
        </section>

        {/* Live summary / calculator */}
        <aside className="lg:sticky lg:top-24 lg:self-start" aria-label="Booking summary and price calculator">
          <div className="overflow-hidden rounded-3xl bg-charcoal text-white shadow-luxe">
            <div className="relative">
              <img src={room?.image||hotel.image} alt={room?.name||hotel.name} className="h-44 w-full object-cover"/>
              <span className="absolute inset-0 bg-gradient-to-t from-charcoal to-transparent"/>
              <div className="absolute bottom-3 left-5 right-5">
                <p className="flex items-center gap-1 text-[11px] font-bold uppercase tracking-widest text-gold"><MapPin size={12}/>{hotel.destination}, {hotel.country}</p>
                <p className="font-display mt-1 text-2xl leading-tight">{hotel.name}</p>
              </div>
            </div>
            <div className="p-6">
              <div className="flex items-center gap-2"><Stars n={hotel.stars} size={12}/><span className="text-[12px] text-white/60">{hotel.rating.toFixed(1)} demo rating</span></div>
              <p className="mt-3 flex items-center gap-2 text-sm text-white/85"><BedDouble size={16} className="text-gold"/> {room?.name||"Select a room"} <span className="text-white/55">· {room?.category}</span></p>
              <p className="mt-1.5 flex items-center gap-2 text-sm text-white/85"><CalendarDays size={16} className="text-gold"/> {fmtDate(d.checkin)} → {fmtDate(d.checkout)} <span className="text-white/55">({nights}n)</span></p>
              <p className="mt-1.5 flex items-center gap-2 text-sm text-white/85"><Users size={16} className="text-gold"/> {d.adults} adults{d.children?`, ${d.children} children`:""} · {d.rooms} room{d.rooms!==1?"s":""}</p>

              <div className="mt-5 space-y-2.5 border-t border-white/15 pt-5 text-[13.5px]">
                <Row label={`${money(room?.price||0,currency)} × ${nights} night${nights!==1?"s":""} × ${d.rooms} room${d.rooms!==1?"s":""}`} value={money(calc.roomSubtotal,currency)}/>
                {activeOffer && <Row label={`${activeOffer.code} · ${activeOffer.discount} (demo)`} value={`−${money(calc.discount,currency)}`}/>} 
                {d.addons.length>0 && <Row label={`Enhancements (${d.addons.length})`} value={money(calc.addonsTotal,currency)}/>}
                <Row label="Service charge (5%, demo)" value={money(calc.serviceFee,currency)}/>
                <Row label="Estimated taxes (12%, demo)" value={money(calc.taxes,currency)}/>
              </div>
              <div className="mt-4 flex items-end justify-between border-t border-white/15 pt-4">
                <span className="text-sm font-semibold">Total estimated<span className="block text-[11px] font-normal text-white/55">illustrative demo total</span></span>
                <span className="font-display text-3xl text-gold">{money(calc.total,currency)}</span>
              </div>
              <p className="mt-3 flex gap-2 text-[11.5px] leading-relaxed text-white/55"><Info size={14} className="mt-0.5 shrink-0"/> Prices, taxes and fees are sample values. Amounts display in {currency} using fixed demo conversions from USD — not live exchange rates. No payment is taken.</p>
            </div>
          </div>
          <div className="mt-4 flex gap-3 rounded-3xl border border-beige bg-white p-5 shadow-soft dark:border-white/10 dark:bg-charcoal">
            <Sparkles size={20} className="mt-0.5 shrink-0 text-gold"/>
            <p className="text-[13px] leading-relaxed text-muted"><b className="text-charcoal dark:text-ivory">Direct-booking perks (demo).</b> In production, connect this wizard to your PMS / payment provider — the calculator contract is documented in the README.</p>
          </div>
          {(d.name||d.email) && <div className="mt-4 rounded-3xl bg-beige/70 p-5 text-[13px] dark:bg-white/5">
            <p className="flex items-center gap-2 font-semibold"><Mail size={14} className="text-forest dark:text-gold"/> {d.email||"—"}</p>
            <p className="mt-1.5 flex items-center gap-2 text-muted"><Phone size={14}/> {d.phone||"—"} <Globe2 size={14} className="ml-2"/> {d.country||"—"}</p>
          </div>}
        </aside>
      </div>
    </main>
  );
}
function Row({label,value}:{label:string;value:string}){ return <p className="flex justify-between gap-3 text-white/80"><span>{label}</span><b className="text-white">{value}</b></p>; }
function Err({msg}:{msg:string}){ return <p className="mt-1.5 text-[12.5px] font-medium text-red-600 dark:text-red-400" role="alert">{msg}</p>; }

function SummaryRows({d,hotel,room,calc,nights,currency,detailed=false}:{d:Draft;hotel:any;room:any;calc:any;nights:number;currency:Currency;detailed?:boolean}){
  const chosenAddons = ADDONS.filter(a=>d.addons.includes(a.id));
  const appliedOffer = OFFERS.find(o=>o.id===d.promoOfferId);
  return (
    <div className="mt-6">
      <div className="flex gap-4 rounded-2xl bg-beige/60 p-4 dark:bg-white/5">
        <img src={hotel.image} alt={hotel.name} className="hidden h-24 w-32 shrink-0 rounded-xl object-cover sm:block"/>
        <div className="text-sm">
          <p className="font-display text-xl text-charcoal dark:text-ivory">{hotel.name}</p>
          <p className="mt-1 flex items-center gap-1 text-muted"><MapPin size={13} className="text-gold"/>{hotel.destination}, {hotel.country}</p>
          <p className="mt-1 flex items-center gap-1 text-muted"><BedDouble size={13} className="text-gold"/>{room?.name} · {room?.category} · {room?.size} m²</p>
          <p className="mt-1 flex items-center gap-1 text-muted"><CalendarDays size={13} className="text-gold"/>{fmtDate(d.checkin)} → {fmtDate(d.checkout)} · {nights} night{nights!==1?"s":""}</p>
          <p className="mt-1 flex items-center gap-1 text-muted"><Users size={13} className="text-gold"/>{d.adults} adults{d.children?`, ${d.children} children`:""} · {d.rooms} room{d.rooms!==1?"s":""}</p>
        </div>
      </div>
      {detailed && (
        <div className="mt-4 grid gap-3 text-sm sm:grid-cols-2">
          <div className="rounded-2xl border border-beige p-4 dark:border-white/10"><p className="text-[11px] font-bold uppercase tracking-widest text-muted">Guest</p><p className="mt-1.5 font-semibold">{d.name||"—"}</p><p className="text-muted">{d.email}<br/>{d.phone} · {d.country}</p></div>
          <div className="rounded-2xl border border-beige p-4 dark:border-white/10"><p className="text-[11px] font-bold uppercase tracking-widest text-muted">Enhancements</p>{chosenAddons.length? chosenAddons.map(a=><p key={a.id} className="mt-1.5 flex justify-between gap-2"><span>{a.name}</span><b>{money(a.price*(a.per.includes("room")?d.rooms:1),currency)}</b></p>) : <p className="mt-1.5 text-muted">None selected</p>}{d.requests && <p className="mt-2 text-muted">“{d.requests}”</p>}</div>
        </div>
      )}
      <div className="mt-5 space-y-2 border-t border-beige pt-4 text-sm dark:border-white/10">
        <p className="flex justify-between gap-3 text-muted"><span>Room subtotal — {money(room?.price||0,currency)} × {nights}n × {d.rooms} room{d.rooms!==1?"s":""}</span><b className="text-charcoal dark:text-ivory">{money(calc.roomSubtotal,currency)}</b></p>
        {appliedOffer && calc.discount>0 && <p className="flex justify-between gap-3 text-forest dark:text-gold"><span>{appliedOffer.code} · {appliedOffer.discount} (demo)</span><b>−{money(calc.discount,currency)}</b></p>}
        {chosenAddons.map(a=>{const units=a.per.includes("room")?d.rooms:1; return <p key={a.id} className="flex justify-between gap-3 text-muted"><span>{a.name}{units>1?` × ${units}`:""}</span><b className="text-charcoal dark:text-ivory">{money(a.price*units,currency)}</b></p>;})}
        <p className="flex justify-between text-muted"><span>Service charge (5% demo)</span><b className="text-charcoal dark:text-ivory">{money(calc.serviceFee,currency)}</b></p>
        <p className="flex justify-between text-muted"><span>Estimated taxes (12% demo)</span><b className="text-charcoal dark:text-ivory">{money(calc.taxes,currency)}</b></p>
        <p className="flex justify-between border-t border-beige pt-3 text-base font-bold dark:border-white/10"><span>Total estimated (demo)</span><span className="font-display text-2xl text-forest dark:text-gold">{money(calc.total,currency)}</span></p>
      </div>
    </div>
  );
}
