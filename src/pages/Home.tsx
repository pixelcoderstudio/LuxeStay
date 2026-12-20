import { useRef, useState } from "react";
import { Link } from "react-router-dom";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { ArrowRight, ShieldCheck, Sparkles, Globe2, ConciergeBell, Star, Mail, Check, ChevronDown } from "lucide-react";
import { HOTELS, ROOMS, DESTINATIONS, OFFERS, EXPERIENCES, REVIEWS, money, hotelById } from "../data/data";
import { BookingSearchBar, SectionHeading, Reveal, HotelCard, RoomCard, DestinationCard, OfferCard, ExperienceCard, RecentStrip } from "../components/ui";
import { Marquee, TestimonialCarousel } from "../components/extras";
import { useApp } from "../context/AppContext";
import { IMG } from "../data/data";

export default function Home() {
  const { toast, currency, recent } = useApp();
  const heroRef = useRef<HTMLElement>(null);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ["start start", "end start"] });
  const heroParallax = useTransform(scrollYProgress, [0, 1], [0, 92]);
  const featured = HOTELS.filter(h=>h.featured).slice(0,6);
  const topRooms = ROOMS.slice(0,3);
  const [email,setEmail]=useState(""); const [joined,setJoined]=useState(false);

  return (
    <main>
      {/* HERO */}
      <section ref={heroRef} className="relative flex min-h-[100svh] items-end overflow-hidden">
        <motion.img initial={{scale:1.12}} animate={{scale:1}} style={{y:reduceMotion?0:heroParallax}} transition={{duration:2.2,ease:[0.22,1,0.36,1]}}
          src={IMG.hero} alt="Luxury infinity-pool villa overlooking the ocean at sunset" className="absolute inset-0 h-full w-full object-cover"/>
        <div className="absolute inset-0 bg-gradient-to-b from-charcoal/55 via-charcoal/20 to-charcoal/75"/>
        <div className="relative mx-auto w-full max-w-7xl px-5 pb-10 pt-40 sm:px-8 lg:pb-14">
          <motion.div initial={{opacity:0,y:30}} animate={{opacity:1,y:0}} transition={{duration:.9,delay:.15}}>
            <p className="inline-flex items-center gap-2 rounded-full border border-white/40 bg-white/10 px-4 py-1.5 text-[10px] font-bold uppercase tracking-[0.28em] text-white backdrop-blur"><span className="h-1.5 w-1.5 rounded-full bg-gold"/> The Curated Collection · Independent Hotels · Worth the Journey</p>
            <h1 className="font-display mt-6 max-w-4xl leading-[1.02] text-white">
              <span className="block text-[52px] sm:text-6xl lg:text-[78px]">Luxe<span className="italic text-gold">Stay</span></span>
              <span className="mt-2 block text-[38px] sm:text-5xl lg:text-[64px]">Stay somewhere</span>
              <span className="block text-[38px] font-medium italic sm:text-5xl lg:text-[64px]">extraordinary.</span>
            </h1>
            <p className="mt-5 max-w-xl text-[16px] leading-relaxed text-white/85">Discover exceptional hotels, beautiful destinations and unforgettable hospitality experiences.</p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link to="/hotels" className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3.5 text-[12px] font-bold uppercase tracking-widest text-charcoal transition hover:bg-gold">Explore Hotels <ArrowRight size={15}/></Link>
              <Link to="/offers" className="inline-flex items-center gap-2 rounded-full border border-white/60 px-6 py-3.5 text-[12px] font-bold uppercase tracking-widest text-white backdrop-blur transition hover:bg-white/15">Member Perks <ArrowRight size={15}/></Link>
            </div>
          </motion.div>
          <motion.div initial={{opacity:0,y:30}} animate={{opacity:1,y:0}} transition={{duration:.9,delay:.45}} className="mt-10">
            <BookingSearchBar/>
            <div className="mt-5 flex flex-wrap items-center justify-between gap-2 text-[10px] font-semibold uppercase tracking-[0.24em] text-white/70">
              <span>Powered by PixelCoderStudio</span><span className="hidden md:inline">UK · Europe · MENA · Asia · Africa · Americas</span><span>Best rate guaranteed · Demo</span>
            </div>
          </motion.div>
        </div>
        <motion.a
          href="#intro" aria-label="Scroll to discover the collection"
          initial={{opacity:0}} animate={{opacity:1}} transition={{delay:1.2, duration:.8}}
          className="absolute bottom-6 right-6 hidden flex-col items-center gap-2 text-white/70 transition hover:text-gold lg:flex">
          <span className="text-[9px] font-bold uppercase tracking-[0.3em] [writing-mode:vertical-rl]">Discover</span>
          <motion.span animate={reduceMotion?{}:{y:[0,7,0]}} transition={{repeat:Infinity,duration:2.2,ease:"easeInOut"}}><ChevronDown size={18}/></motion.span>
        </motion.a>
      </section>
      <span id="intro" className="block" aria-hidden="true"/>

      {/* DESTINATION MARQUEE */}
      <Marquee items={DESTINATIONS.map(d=>d.name)} label="Destinations we cover"/>

      {/* TRUST STRIP */}
      <section className="bg-charcoal py-8 text-white dark:bg-[#171a18]">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-6 px-5 sm:px-8 lg:grid-cols-4">
          {[[Globe2,"18 destinations","Across six continents"],[Star,"9.3 average rating","From sample guest reviews"],[ShieldCheck,"Transparent demo rates","Illustrative pricing, itemised taxes"],[ConciergeBell,"Concierge on call","Placeholder hours 08:00–22:00"]].map(([Icon,t,s]:any,i)=>(
            <Reveal key={i} delay={i*0.08}><div className="flex items-start gap-3"><span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-gold/15 text-gold"><Icon size={19}/></span><span><span className="block text-sm font-semibold">{t}</span><span className="mt-0.5 block text-[12px] text-white/55">{s}</span></span></div></Reveal>
          ))}
        </div>
      </section>

      {recent.length > 0 && <div className="py-14"><RecentStrip ids={recent}/></div>}

      {/* FEATURED DESTINATIONS */}
      <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:py-24">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <SectionHeading align="left" eyebrow="Where to next" title="Featured destinations" sub="Handpicked corners of the world our concierges quietly return to."/>
          <Link to="/destinations" className="inline-flex items-center gap-2 rounded-full border border-charcoal/20 px-5 py-2.5 text-[12px] font-bold uppercase tracking-widest hover:border-gold hover:text-forest dark:border-white/20 dark:text-ivory">All destinations <ArrowRight size={14}/></Link>
        </div>
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {DESTINATIONS.slice(0,4).map((d,i)=><DestinationCard key={d.id} d={d} i={i}/>)}
        </div>
        <div className="mt-5 grid gap-5 md:grid-cols-3">
          {DESTINATIONS.slice(4,7).map((d,i)=>(
            <Reveal key={d.id} delay={i*0.07}><Link to={`/hotels?dest=${encodeURIComponent(d.name)}`} className="group relative block overflow-hidden rounded-3xl">
              <img src={d.image} alt={`${d.name}, ${d.country}`} className="img-zoom h-52 w-full object-cover" loading="lazy"/>
              <span className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent"/>
              <span className="absolute bottom-4 left-5 text-white"><span className="font-display block text-2xl">{d.name}</span><span className="text-[12px] text-white/75">{d.country} · {d.hotels} demo hotels · from {money(d.priceFrom,currency)}</span></span>
            </Link></Reveal>
          ))}
        </div>
      </section>

      {/* HANDPICKED HOTELS */}
      <section className="bg-beige/55 py-20 dark:bg-white/[0.03] lg:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <SectionHeading eyebrow="The collection" title="Handpicked hotels" sub="Independent character, international standards. Every property below is sample demo data — edit freely in src/data."/>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {featured.map(h=><HotelCard key={h.id} hotel={h}/>)}
          </div>
          <Reveal className="mt-10 text-center"><Link to="/hotels" className="inline-flex items-center gap-2 rounded-full bg-charcoal px-7 py-3.5 text-[12px] font-bold uppercase tracking-widest text-white transition hover:bg-forest dark:bg-gold dark:text-charcoal">View all 24 hotels <ArrowRight size={15}/></Link></Reveal>
        </div>
      </section>

      {/* RESORT COLLECTIONS — editorial split */}
      <section className="mx-auto grid max-w-7xl items-center gap-10 px-5 py-20 sm:px-8 lg:grid-cols-2 lg:py-28">
        <Reveal><div className="relative">
          <img src={IMG.baliVilla} alt="Private villa pool surrounded by jungle in Bali" className="h-[520px] w-full rounded-[2rem] object-cover"/>
          <img src={IMG.rooms[1]} alt="Elegant hotel bedroom detail" className="absolute -bottom-8 -right-2 hidden w-56 rounded-3xl border-8 border-ivory object-cover shadow-luxe dark:border-charcoal sm:block lg:-right-8 h-64"/>
          <span className="absolute left-5 top-5 rounded-full bg-white/90 px-4 py-1.5 text-[11px] font-bold uppercase tracking-widest text-charcoal backdrop-blur">Resort Collection 2026</span>
        </div></Reveal>
        <div>
          <SectionHeading align="left" eyebrow="Luxury resort collections" title="Made for slow days and long evenings" sub="Infinity edges, private beaches and spa gardens — our resort collection is built around water, light and unhurried service."/>
          <div className="mt-8 space-y-4">
            {[["Private-pool villas","Full kitchens, gardens and housekeeping on your rhythm."],["Beachfront palaces","Steps from breakfast to barefoot, concierge on call."],["Wellness sanctuaries","Thermal circuits, dawn yoga and garden spa rituals."]].map(([t,s],i)=>(
              <Reveal key={t} delay={i*0.08}><div className="flex gap-4 border-t border-beige py-5 dark:border-white/10"><span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-forest text-white dark:bg-gold dark:text-charcoal"><Check size={17}/></span><span><span className="block font-display text-lg text-charcoal dark:text-ivory">{t}</span><span className="mt-1 block text-sm text-muted">{s}</span></span></div></Reveal>
            ))}
          </div>
          <Reveal delay={0.25}><Link to="/hotels?type=Resort" className="mt-8 inline-flex items-center gap-2 rounded-full bg-forest px-6 py-3.5 text-[12px] font-bold uppercase tracking-widest text-white transition hover:bg-charcoal dark:bg-gold dark:text-charcoal">Explore resorts <ArrowRight size={15}/></Link></Reveal>
        </div>
      </section>

      {/* OFFERS */}
      <section className="bg-forest py-20 text-white lg:py-24 dark:bg-forest-deep">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <SectionHeading dark eyebrow="Limited-time offers" title="Seasonal escapes, thoughtfully priced" sub="Demo promotions — swap in your own seasonal packages in the offers data file."/>
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {OFFERS.slice(0,3).map(o=><OfferCard key={o.id} o={o}/>)}
          </div>
          <Reveal className="mt-9 text-center"><Link to="/offers" className="inline-flex items-center gap-2 rounded-full border border-white/50 px-6 py-3 text-[12px] font-bold uppercase tracking-widest transition hover:bg-white hover:text-charcoal">All offers <ArrowRight size={15}/></Link></Reveal>
        </div>
      </section>

      {/* SIGNATURE MOSAIC */}
      <section className="mx-auto max-w-7xl px-5 pb-20 sm:px-8 lg:pb-24">
        <SectionHeading eyebrow="The signature" title="Four details our guests remember" sub="A mosaic of the small things that make a stay unmistakably LuxeStay — sample imagery you can replace with your own photography."/>
        <div className="mt-12 grid gap-4 md:grid-cols-3 md:grid-rows-2">
          <Reveal className="md:row-span-2"><figure className="group relative h-full min-h-[420px] overflow-hidden rounded-[1.75rem]">
            <img src={IMG.rooms[0]} alt="Crisp white hotel bedding in soft morning light" className="img-zoom h-full w-full object-cover" loading="lazy"/>
            <span className="absolute inset-0 bg-gradient-to-t from-charcoal/80 via-transparent to-transparent"/>
            <figcaption className="absolute inset-x-0 bottom-0 p-6 text-white">
              <p className="text-[10px] font-bold uppercase tracking-[0.24em] text-gold">01 — The linen</p>
              <p className="font-display mt-2 text-2xl leading-snug">Crisp, cool and turned down every evening.</p>
            </figcaption>
          </figure></Reveal>
          <Reveal delay={0.07}><figure className="group relative h-56 overflow-hidden rounded-[1.75rem]">
            <img src={IMG.pools[1]} alt="Infinity pool at golden hour with palm trees" className="img-zoom h-full w-full object-cover" loading="lazy"/>
            <span className="absolute inset-0 bg-gradient-to-t from-charcoal/75 to-transparent"/>
            <figcaption className="absolute inset-x-0 bottom-0 p-5 text-white">
              <p className="text-[10px] font-bold uppercase tracking-[0.24em] text-gold">02 — The water</p>
              <p className="font-display mt-1.5 text-xl">Pool hours that belong to nobody else.</p>
            </figcaption>
          </figure></Reveal>
          <Reveal delay={0.14}><figure className="group relative h-56 overflow-hidden rounded-[1.75rem]">
            <img src={IMG.lobbies[2]} alt="Elegant hotel lobby with warm lighting" className="img-zoom h-full w-full object-cover" loading="lazy"/>
            <span className="absolute inset-0 bg-gradient-to-t from-charcoal/75 to-transparent"/>
            <figcaption className="absolute inset-x-0 bottom-0 p-5 text-white">
              <p className="text-[10px] font-bold uppercase tracking-[0.24em] text-gold">03 — The arrival</p>
              <p className="font-display mt-1.5 text-xl">A lobby that lowers your heart rate.</p>
            </figcaption>
          </figure></Reveal>
          <Reveal delay={0.21} className="md:col-span-2"><div className="flex h-full flex-col justify-center gap-6 rounded-[1.75rem] bg-forest px-7 py-8 text-white sm:flex-row sm:items-center sm:px-10 dark:bg-forest-deep">
            <div className="flex-1">
              <p className="text-[10px] font-bold uppercase tracking-[0.24em] text-gold">04 — The memory</p>
              <p className="font-display mt-2 text-2xl leading-snug sm:text-[28px]">The part you tell friends about, months later.</p>
              <p className="mt-3 max-w-md text-[14px] leading-relaxed text-white/70">Our concierges log the details guests actually mention — and build them into every sample property in this collection.</p>
            </div>
            <Link to="/experiences" className="shrink-0 rounded-full bg-gold px-6 py-3.5 text-[12px] font-bold uppercase tracking-widest text-charcoal transition hover:bg-white">See experiences <ArrowRight size={15} className="ml-1 inline"/></Link>
          </div></Reveal>
        </div>
      </section>

      {/* WHY LUXESTAY */}
      <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:py-24">
        <SectionHeading eyebrow="Why LuxeStay" title="Hospitality, considered end to end" sub="We are a frontend template with a concierge's eye — every interaction below works live in your browser."/>
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {[[ShieldCheck,"Transparent demo rates","Illustrative pricing with itemised taxes — no surprises, ever."],[Sparkles,"Book-direct perks","Late checkout, spa credit and welcome rituals on direct bookings (demo)."],[Globe2,"A world, curated","24 hotels, 18 destinations and 24 rooms — all editable sample data."],[ConciergeBell,"Humans, on call","Placeholder concierge details you can replace with your own contacts."]].map(([Icon,t,s]:any,i)=>(
              <Reveal key={t} delay={i*0.07}><div className="group h-full border-t border-beige py-6 transition-colors hover:border-gold dark:border-white/15"><span className="flex h-11 w-11 items-center justify-center rounded-full bg-forest text-white transition group-hover:bg-gold group-hover:text-charcoal dark:bg-white/10 dark:text-gold"><Icon size={20}/></span><h3 className="font-display mt-4 text-xl text-charcoal dark:text-ivory">{t}</h3><p className="mt-2 text-sm leading-relaxed text-muted">{s}</p></div></Reveal>
          ))}
        </div>
      </section>

      {/* ROOM CATEGORIES */}
      <section className="bg-beige/55 py-20 dark:bg-white/[0.03] lg:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <SectionHeading eyebrow="Sleep, beautifully" title="Featured room categories" sub="From essential comfort rooms to signature presidential suites — explore the full directory of 24 sample rooms."/>
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {topRooms.map(r=><RoomCard key={r.id} room={r} hotelName={hotelById(r.hotelId)?.name}/>)}
          </div>
          <Reveal className="mt-9 text-center"><Link to="/rooms" className="inline-flex items-center gap-2 rounded-full bg-charcoal px-6 py-3 text-[12px] font-bold uppercase tracking-widest text-white hover:bg-forest dark:bg-gold dark:text-charcoal">Browse all rooms <ArrowRight size={15}/></Link></Reveal>
        </div>
      </section>

      {/* EXPERIENCES STRIP */}
      <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:py-24">
        <SectionHeading eyebrow="Popular experiences" title="Days worth writing home about" sub="Spa rituals, chef's tables and gondolas at dusk — curated by category, ready to attach to any stay."/>
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {EXPERIENCES.slice(0,4).map(e=><ExperienceCard key={e.id} e={e}/>)}
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="relative overflow-hidden py-20 lg:py-24">
        <img src={IMG.lobbies[0]} alt="" className="absolute inset-0 h-full w-full object-cover"/>
        <div className="absolute inset-0 bg-charcoal/82"/>
        <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
          <SectionHeading dark eyebrow="Guest stories" title="Loved, loudly, by travellers" sub="Sample demonstration reviews — replace with genuine guest feedback in production."/>
          <div className="mt-12">
            <TestimonialCarousel items={REVIEWS.slice(0,7)}/>
          </div>
          <Reveal className="mt-8 text-center"><Link to="/reviews" className="text-[12px] font-bold uppercase tracking-widest text-gold hover:text-white">Read all sample reviews →</Link></Reveal>
        </div>
      </section>

      {/* JOURNAL TEASER */}
      <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <SectionHeading align="left" eyebrow="Travel inspiration" title="From the LuxeStay journal" sub="Destination guides, room wisdom and slow-travel essays."/>
          <Link to="/blog" className="inline-flex items-center gap-2 rounded-full border border-charcoal/20 px-5 py-2.5 text-[12px] font-bold uppercase tracking-widest hover:border-gold dark:border-white/20 dark:text-ivory">Read the journal <ArrowRight size={14}/></Link>
        </div>
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {[IMG.santorini, IMG.maldives, IMG.rooms[4]].map((src,i)=>(
            <Reveal key={i} delay={i*0.07}><Link to={`/blog/article-${i+1}`} className="group relative block overflow-hidden rounded-3xl">
              <img src={src} alt="" className="img-zoom h-64 w-full object-cover" loading="lazy"/>
              <span className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent"/>
              <span className="absolute bottom-4 left-5 right-5 text-white"><span className="text-[10px] font-bold uppercase tracking-[0.22em] text-gold">Journal</span><span className="font-display mt-1 block text-xl leading-snug">{["Santorini Beyond the Postcard","Maldives, Thoughtfully","How to Choose a Suite"][i]}</span></span>
            </Link></Reveal>
          ))}
        </div>
      </section>

      {/* NEWSLETTER */}
      <section className="mx-auto max-w-7xl px-5 pb-20 sm:px-8 lg:pb-24">
        <Reveal><div className="relative overflow-hidden rounded-[2rem] bg-charcoal px-6 py-14 text-center sm:px-12">
          <img src={IMG.pools[6]} alt="" className="absolute inset-0 h-full w-full object-cover opacity-35"/>
          <div className="absolute inset-0 bg-gradient-to-r from-charcoal/80 via-charcoal/60 to-charcoal/80"/>
          <div className="relative mx-auto max-w-xl">
            <p className="text-[11px] font-bold uppercase tracking-[0.3em] text-gold">The LuxeStay Letter</p>
            <h2 className="font-display mt-3 text-3xl text-white sm:text-4xl">First to know. Never overwhelmed.</h2>
            <p className="mt-3 text-sm leading-relaxed text-white/70">Seasonal openings and member fares, once a month. Demo form — no real mailing list is stored.</p>
            {joined ? (
              <p className="mx-auto mt-6 flex max-w-md items-center justify-center gap-2 rounded-full bg-gold px-5 py-3.5 text-sm font-semibold text-charcoal"><Check size={16}/> You're on the list — welcome.</p>
            ) : (
              <form className="mx-auto mt-6 flex max-w-md overflow-hidden rounded-full bg-white p-1.5 shadow-luxe" onSubmit={e=>{e.preventDefault(); if(!/^\S+@\S+\.\S+$/.test(email)){toast("Please enter a valid email address");return;} setJoined(true); toast("Subscribed (demo)", email);}}>
                <label className="sr-only" htmlFor="nl-email">Email address</label>
                <span className="flex items-center pl-3 text-muted"><Mail size={16}/></span>
                <input id="nl-email" value={email} onChange={e=>setEmail(e.target.value)} placeholder="Your email address" className="w-full bg-transparent px-3 text-sm text-charcoal outline-none"/>
                <button className="shrink-0 rounded-full bg-forest px-5 py-2.5 text-sm font-semibold text-white hover:bg-charcoal">Join</button>
              </form>
            )}
          </div>
        </div></Reveal>
      </section>

      {/* FINAL CTA */}
      <section className="relative overflow-hidden py-24 lg:py-32">
        <img src={IMG.hero2} alt="Infinity pool at sunset" className="absolute inset-0 h-full w-full object-cover"/>
        <div className="absolute inset-0 bg-charcoal/65"/>
        <div className="relative mx-auto max-w-3xl px-5 text-center">
          <Reveal>
            <p className="text-[11px] font-bold uppercase tracking-[0.3em] text-gold">Your suite is waiting</p>
            <h2 className="font-display mt-4 text-4xl leading-tight text-white sm:text-5xl">Stay somewhere<br/><span className="italic">extraordinary.</span></h2>
            <p className="mx-auto mt-4 max-w-lg text-[15px] text-white/80">Exceptional stays. Unforgettable moments. Begin with a destination — we'll handle the details.</p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <Link to="/booking" className="rounded-full bg-gold px-7 py-3.5 text-[12px] font-bold uppercase tracking-widest text-charcoal transition hover:bg-white">Book your stay</Link>
              <Link to="/hotels" className="rounded-full border border-white/60 px-7 py-3.5 text-[12px] font-bold uppercase tracking-widest text-white transition hover:bg-white/15">Browse hotels</Link>
            </div>
            <p className="mt-5 text-[11px] uppercase tracking-[0.2em] text-white/55">Demo experience · Prices are illustrative estimates</p>
          </Reveal>
        </div>
      </section>
    </main>
  );
}
