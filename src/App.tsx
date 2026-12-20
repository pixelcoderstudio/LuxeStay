import { useEffect } from "react";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import { motion } from "framer-motion";
import { AppProvider } from "./context/AppContext";
import { Navbar, Footer, Toasts, BackToTop } from "./components/ui";
import { ScrollProgress } from "./components/extras";
import Home from "./pages/Home";
import { HotelsPage, HotelDetailPage } from "./pages/Hotels";
import { RoomsPage, RoomDetailPage } from "./pages/Rooms";
import BookingPage from "./pages/Booking";
import { DestinationsPage, OffersPage, ExperiencesPage } from "./pages/Discover";
import { AboutPage, ReviewsPage, BlogPage, BlogDetailPage, ContactPage, FaqPage, WishlistPage, MyBookingsPage, NotFoundPage } from "./pages/Content";
import { ARTICLES, hotelById, roomById } from "./data/data";

const TITLES: Record<string,string> = {
  "/":"LuxeStay — Exceptional Stays. Unforgettable Moments.",
  "/hotels":"Hotels Directory — LuxeStay",
  "/rooms":"Rooms & Suites — LuxeStay",
  "/booking":"Book Your Stay (Demo) — LuxeStay",
  "/destinations":"Destinations — LuxeStay",
  "/offers":"Special Offers — LuxeStay",
  "/experiences":"Experiences — LuxeStay",
  "/about":"About LuxeStay — PixelCoderStudio",
  "/reviews":"Guest Reviews (Sample) — LuxeStay",
  "/blog":"Travel Journal — LuxeStay",
  "/contact":"Contact — LuxeStay",
  "/faq":"FAQ — LuxeStay",
  "/wishlist":"Your Wishlist — LuxeStay",
  "/bookings":"My Bookings (Demo) — LuxeStay",
};

function Shell() {
  const loc = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0 });
    const hotel = loc.pathname.startsWith("/hotels/") ? hotelById(loc.pathname.split("/")[2]) : undefined;
    const room = loc.pathname.startsWith("/rooms/") ? roomById(loc.pathname.split("/")[2]) : undefined;
    const article = loc.pathname.startsWith("/blog/") ? ARTICLES.find(item=>item.id===loc.pathname.split("/")[2]) : undefined;
    const title = hotel ? `${hotel.name} in ${hotel.destination} — LuxeStay`
      : room ? `${room.name} — Rooms & Suites — LuxeStay`
      : article ? `${article.title} — LuxeStay Journal`
      : TITLES[loc.pathname] || "Page not found — LuxeStay";
    const description = hotel ? `${hotel.name} in ${hotel.destination}, ${hotel.country}. Explore the gallery, amenities and sample room rates with LuxeStay.`
      : room ? `${room.name}, a ${room.category.toLowerCase()} room with ${room.size} m² and ${room.capacity}-guest capacity. Explore demo rates with LuxeStay.`
      : article ? article.excerpt
      : loc.pathname === "/" ? "LuxeStay — Exceptional Stays. Unforgettable Moments. Discover premium hotels, resorts, destinations and curated experiences worldwide."
      : `${title}. Discover premium hotels, resorts and destinations with LuxeStay. Frontend demo template by PixelCoderStudio at Megamart.`;
    document.title = title;
    const desc = document.querySelector('meta[name="description"]');
    if (desc) desc.setAttribute("content", description);
  }, [loc.pathname]);

  return (
    <div className="min-h-screen bg-ivory text-ink transition-colors duration-300 dark:bg-[#131613] dark:text-ivory">
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[120] focus:rounded-full focus:bg-gold focus:px-4 focus:py-2 focus:text-sm focus:font-bold focus:text-charcoal">Skip to content</a>
      <ScrollProgress />
      <Navbar />
      <div id="main">
        <motion.div key={loc.pathname} initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}>
          <Routes location={loc}>
            <Route path="/" element={<Home />} />
            <Route path="/hotels" element={<HotelsPage />} />
            <Route path="/hotels/:id" element={<HotelDetailPage />} />
            <Route path="/rooms" element={<RoomsPage />} />
            <Route path="/rooms/:id" element={<RoomDetailPage />} />
            <Route path="/booking" element={<BookingPage />} />
            <Route path="/destinations" element={<DestinationsPage />} />
            <Route path="/offers" element={<OffersPage />} />
            <Route path="/experiences" element={<ExperiencesPage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/reviews" element={<ReviewsPage />} />
            <Route path="/blog" element={<BlogPage />} />
            <Route path="/blog/:id" element={<BlogDetailPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/faq" element={<FaqPage />} />
            <Route path="/wishlist" element={<WishlistPage />} />
            <Route path="/bookings" element={<MyBookingsPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </motion.div>
      </div>
      <Footer />
      <BackToTop />
      <Toasts />
    </div>
  );
}

export default function App() {
  return (
    <AppProvider>
      <BrowserRouter>
        <Shell />
      </BrowserRouter>
    </AppProvider>
  );
}
