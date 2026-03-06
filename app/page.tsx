"use client";

import { useState, useEffect, useRef } from "react";

const NAV_LINKS = ["Home", "Rooms", "Amenities", "Location", "Reviews", "Contact"];

const ROOMS = [
  { name: "Standard Room", price: "₦19,000", size: "22 m²", bed: "Queen Bed", occupancy: "2 Guests", image: "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=600&q=80", features: ["Free Wi-Fi", "Air-Con", "TV", "Bathroom"], popular: false },
  { name: "Deluxe Room", price: "₦25,000", size: "30 m²", bed: "King Bed", occupancy: "2 Guests", image: "https://images.unsplash.com/photo-1618773928121-c32242e63f39?w=600&q=80", features: ["Free Wi-Fi", "Air-Con", "Mini Bar", "Bathtub"], popular: true },
  { name: "Executive Suite", price: "₦35,000", size: "50 m²", bed: "King Bed", occupancy: "3 Guests", image: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=600&q=80", features: ["Free Wi-Fi", "Living Area", "Work Desk", "Premium View"], popular: false },
  { name: "Presidential Suite", price: "₦50,000", size: "80 m²", bed: "Super King", occupancy: "4 Guests", image: "https://images.unsplash.com/photo-1590490360182-c33d57733427?w=600&q=80", features: ["Butler Service", "Jacuzzi", "Dining Area", "Panoramic View"], popular: false },
];

const AMENITIES = [
  { icon: "📶", title: "Free High-Speed Wi-Fi", desc: "Complimentary throughout hotel" },
  { icon: "🍳", title: "Free Breakfast", desc: "Continental & Local cuisine daily" },
  { icon: "🅿️", title: "Free Parking", desc: "Secure & spacious compound" },
  { icon: "🏊", title: "Swimming Pool", desc: "Outdoor, family-friendly pool" },
  { icon: "❄️", title: "Air-Conditioning", desc: "All rooms fully air-conditioned" },
  { icon: "👕", title: "Laundry Service", desc: "Laundry & dry cleaning available" },
  { icon: "🛎️", title: "24/7 Room Service", desc: "Round the clock service" },
  { icon: "💪", title: "Fitness Center", desc: "Modern equipment & facilities" },
  { icon: "🍽️", title: "Bar & Restaurant", desc: "Nigerian & International cuisine" },
  { icon: "🔒", title: "24/7 Security", desc: "Trained security personnel" },
  { icon: "⚡", title: "Generator Backup", desc: "Uninterrupted power supply" },
  { icon: "🎪", title: "Conference Facilities", desc: "Events & business meetings" },
];

const REVIEWS = [
  { name: "Adebayo O.", rating: 5, date: "Jan 2026", text: "Outstanding stay! The rooms were spotless and the free breakfast exceeded my expectations. Staff were incredibly friendly and professional. Will definitely return!" },
  { name: "Chioma N.", rating: 4, date: "Dec 2025", text: "Great value for the price. Clean, comfortable rooms with excellent amenities. The location is very convenient for my business trips to Ota. Highly recommended." },
  { name: "Emmanuel K.", rating: 4, date: "Nov 2025", text: "Wonderful experience from check-in to check-out. The pool area is lovely and the restaurant serves amazing jollof rice. The free Wi-Fi was fast and reliable." },
  { name: "Fatima B.", rating: 4, date: "Oct 2025", text: "Perfect hotel for both leisure and business. The executive suite was spacious and luxurious. Free cancellation policy gave me complete peace of mind." },
];

const FAQS = [
  { q: "What time is check-in and check-out?", a: "Check-in and check-out are both at 12:00 PM (Noon). Early check-in or late check-out may be arranged subject to availability — please contact us in advance." },
  { q: "Is breakfast included in the rate?", a: "Yes! All room bookings include complimentary breakfast served daily. Enjoy both continental and local Nigerian options." },
  { q: "Do you have free parking?", a: "Absolutely. We offer free, secure, and spacious parking for all hotel guests within our compound." },
  { q: "What is your cancellation policy?", a: "We offer free cancellation on all bookings until check-in day. Book with complete confidence knowing you can cancel at no charge." },
  { q: "How far are you from Lagos?", a: "SOUTHGRAND INT'L HOTEL is strategically located in Ota, approximately 30–45 minutes from Lagos Island and easily accessible via the Lagos–Abeokuta Expressway." },
  { q: "Do you accept credit cards?", a: "Yes, we accept major credit/debit cards (Visa, Mastercard), bank transfers, and cash payments in Nigerian Naira." },
];

export default function SouthgrandHotel() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [showTop, setShowTop] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");
  const [guests, setGuests] = useState("2");
  const [lightbox, setLightbox] = useState<string | null>(null);
  const [counted, setCounted] = useState(false);
  const statsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 50);
      setShowTop(window.scrollY > 400);
    };
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setCounted(true); },
      { threshold: 0.3 }
    );
    if (statsRef.current) observer.observe(statsRef.current);
    return () => observer.disconnect();
  }, []);

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setMenuOpen(false);
  };

  const today = new Date().toISOString().split("T")[0];
  const waMsg = (room?: string) =>
    `https://wa.me/2348033090350?text=Hello%2C%20I%20would%20like%20to%20book${room ? `%20a%20${encodeURIComponent(room)}` : ""}%20at%20SOUTHGRAND%20INT'L%20HOTEL.%20Check-in%3A%20${checkIn || "TBD"}%2C%20Check-out%3A%20${checkOut || "TBD"}%2C%20Guests%3A%20${guests}`;

  return (
    <div style={{ fontFamily: "'Inter', sans-serif", color: "#1f2937", overflowX: "hidden" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;700&family=Inter:wght@300;400;500;600;700&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; scroll-behavior: smooth; }
        .pf { font-family: 'Playfair Display', serif; }
        .hero-bg {
          background: linear-gradient(135deg, rgba(10,36,99,0.88) 0%, rgba(6,167,125,0.65) 100%),
            url('https://images.unsplash.com/photo-1566073771259-6a8506099945?w=1600&q=80') center/cover no-repeat;
        }
        .btn-wa { background: #25D366 !important; color: white !important; }
        .btn-wa:hover { background: #1ea854 !important; }
        .btn-gold { background: linear-gradient(135deg,#c9a961,#e8c97a) !important; color: #0a2463 !important; font-weight: 700; }
        .card { transition: transform .3s, box-shadow .3s; }
        .card:hover { transform: translateY(-6px); box-shadow: 0 20px 40px rgba(0,0,0,.15); }
        .am { transition: all .3s; background: white; }
        .am:hover { background: #0a2463 !important; transform: translateY(-4px); }
        .am:hover .am-t { color: white !important; }
        .am:hover .am-d { color: #c9a961 !important; }
        .sdiv { height: 4px; background: linear-gradient(90deg,#0a2463,#06a77d,#c9a961); }
        ::-webkit-scrollbar { width: 6px; }
        ::-webkit-scrollbar-thumb { background: #0a2463; border-radius: 3px; }
        @keyframes bounce2 { 0%,100%{transform:translateX(-50%) translateY(0)} 50%{transform:translateX(-50%) translateY(-10px)} }
        @media (min-width: 768px) {
          .hide-desktop { display: none !important; }
          .show-desktop { display: flex !important; }
        }
        @media (max-width: 767px) {
          .show-desktop { display: none !important; }
        }
        input:focus, select:focus, textarea:focus { outline: 2px solid #06a77d; }
      `}</style>

      {/* NAV */}
      <nav style={{ position: "fixed", top: 0, width: "100%", zIndex: 50, transition: "all .3s", background: scrolled ? "white" : "transparent", boxShadow: scrolled ? "0 2px 20px rgba(0,0,0,.1)" : "none" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 1.5rem", display: "flex", alignItems: "center", justifyContent: "space-between", height: 64 }}>
          <button onClick={() => scrollTo("home")} style={{ display: "flex", alignItems: "center", gap: 8, background: "none", border: "none", cursor: "pointer" }}>
            <span style={{ fontSize: 24 }}>🏨</span>
            <div style={{ textAlign: "left" }}>
              <div className="pf" style={{ fontWeight: 700, fontSize: 15, color: scrolled ? "#0a2463" : "white", lineHeight: 1.2 }}>SOUTHGRAND</div>
              <div style={{ fontSize: 9, letterSpacing: 3, color: scrolled ? "#06a77d" : "#fde68a", fontWeight: 300 }}>INT&apos;L HOTEL</div>
            </div>
          </button>
          <div className="show-desktop" style={{ alignItems: "center", gap: 4 }}>
            {NAV_LINKS.map(l => (
              <button key={l} onClick={() => scrollTo(l.toLowerCase())} style={{ color: scrolled ? "#374151" : "white", fontSize: 13, fontWeight: 500, padding: "4px 12px", background: "none", border: "none", cursor: "pointer", transition: "color .2s" }}>{l}</button>
            ))}
            <a href={waMsg()} target="_blank" rel="noopener" className="btn-wa" style={{ padding: "8px 16px", borderRadius: 999, fontSize: 13, fontWeight: 700, textDecoration: "none", marginLeft: 8 }}>📱 Book Now</a>
          </div>
          <button className="hide-desktop" onClick={() => setMenuOpen(!menuOpen)} style={{ background: "none", border: "none", cursor: "pointer", padding: 8 }}>
            {[0,1,2].map(i => <div key={i} style={{ width: 24, height: 2, background: scrolled ? "#111" : "white", marginBottom: i < 2 ? 5 : 0 }} />)}
          </button>
        </div>
        {menuOpen && (
          <div className="hide-desktop" style={{ background: "white", borderTop: "1px solid #f3f4f6", boxShadow: "0 4px 20px rgba(0,0,0,.1)" }}>
            {NAV_LINKS.map(l => (
              <button key={l} onClick={() => scrollTo(l.toLowerCase())} style={{ display: "block", width: "100%", textAlign: "left", padding: "12px 24px", color: "#374151", fontWeight: 500, background: "none", border: "none", borderBottom: "1px solid #f9fafb", cursor: "pointer", fontSize: 14 }}>{l}</button>
            ))}
            <div style={{ padding: "12px 16px", display: "flex", gap: 12 }}>
              <a href={waMsg()} className="btn-wa" style={{ flex: 1, textAlign: "center", padding: "10px", borderRadius: 999, fontSize: 13, fontWeight: 700, textDecoration: "none" }}>📱 WhatsApp</a>
              <a href="tel:+2348033090350" style={{ flex: 1, textAlign: "center", padding: "10px", borderRadius: 999, fontSize: 13, fontWeight: 700, textDecoration: "none", background: "#0a2463", color: "white" }}>📞 Call</a>
            </div>
          </div>
        )}
      </nav>

      {/* HERO */}
      <section id="home" className="hero-bg" style={{ minHeight: "100vh", display: "flex", flexDirection: "column", justifyContent: "center", position: "relative" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto", padding: "8rem 1.5rem 4rem", color: "white" }}>
          <div style={{ maxWidth: 680 }}>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginBottom: 16 }}>
              {[["#fbbf24","#78350f","Official Website"],["#22c55e","white","Free Cancellation"],["rgba(255,255,255,.2)","white","Best Rate Guaranteed"]].map(([bg,col,txt]) => (
                <span key={txt as string} style={{ background: bg as string, color: col as string, fontSize: 11, fontWeight: 700, padding: "4px 12px", borderRadius: 999, textTransform: "uppercase", letterSpacing: 1 }}>{txt as string}</span>
              ))}
            </div>
            <h1 className="pf" style={{ fontSize: "clamp(2.5rem,6vw,4.5rem)", fontWeight: 700, lineHeight: 1.1, marginBottom: 12 }}>
              SOUTHGRAND<br /><span style={{ color: "#c9a961" }}>INT&apos;L HOTEL</span>
            </h1>
            <p style={{ fontSize: "clamp(1rem,2.5vw,1.2rem)", color: "#bfdbfe", marginBottom: 20, fontWeight: 300 }}>International Comfort in the Heart of Ogun State</p>
            <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 28, flexWrap: "wrap" }}>
              <div>{[1,2,3,4].map(i=><span key={i} style={{color:"#fbbf24",fontSize:20}}>★</span>)}<span style={{color:"#6b7280",fontSize:20}}>★</span></div>
              <span style={{ color: "#fde68a", fontWeight: 700 }}>3.7/5</span>
              <span style={{ color: "#93c5fd", fontSize: 13 }}>(42 reviews)</span>
              <span style={{ color: "#86efac", fontSize: 13, fontWeight: 500 }}>🍳 Free Breakfast & Free Parking</span>
            </div>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 12, marginBottom: 40 }}>
              <a href={waMsg()} target="_blank" rel="noopener" className="btn-wa" style={{ padding: "14px 24px", borderRadius: 999, fontWeight: 700, fontSize: "clamp(14px,2.5vw,16px)", textDecoration: "none", boxShadow: "0 4px 20px rgba(0,0,0,.3)", display: "inline-block" }}>📱 Book Now via WhatsApp</a>
              <a href="tel:+2348033090350" style={{ padding: "14px 24px", borderRadius: 999, fontWeight: 700, fontSize: "clamp(14px,2.5vw,16px)", textDecoration: "none", background: "rgba(255,255,255,.15)", border: "2px solid white", color: "white", backdropFilter: "blur(10px)", display: "inline-block" }}>📞 Call to Reserve</a>
            </div>
          </div>

          {/* Booking Widget */}
          <div style={{ background: "rgba(255,255,255,.97)", borderRadius: 20, padding: 24, maxWidth: 820, boxShadow: "0 20px 60px rgba(0,0,0,.3)" }}>
            <h3 className="pf" style={{ color: "#0a2463", fontSize: 18, fontWeight: 700, marginBottom: 16 }}>🗓️ Check Availability</h3>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(150px,1fr))", gap: 12 }}>
              {[
                { label: "Check-In", type: "date", val: checkIn, setter: setCheckIn, min: today, ph: "" },
                { label: "Check-Out", type: "date", val: checkOut, setter: setCheckOut, min: checkIn||today, ph: "" },
              ].map(f => (
                <div key={f.label}>
                  <label style={{ fontSize: 11, color: "#6b7280", fontWeight: 700, textTransform: "uppercase", letterSpacing: 1, display: "block", marginBottom: 4 }}>{f.label}</label>
                  <input type={f.type} min={f.min} value={f.val} onChange={e=>f.setter(e.target.value)} style={{ width: "100%", border: "1px solid #e5e7eb", borderRadius: 8, padding: "9px 12px", fontSize: 14, color: "#1f2937" }} />
                </div>
              ))}
              <div>
                <label style={{ fontSize: 11, color: "#6b7280", fontWeight: 700, textTransform: "uppercase", letterSpacing: 1, display: "block", marginBottom: 4 }}>Guests</label>
                <select value={guests} onChange={e=>setGuests(e.target.value)} style={{ width: "100%", border: "1px solid #e5e7eb", borderRadius: 8, padding: "9px 12px", fontSize: 14, color: "#1f2937" }}>
                  {[1,2,3,4,5,6].map(n=><option key={n} value={n}>{n} Guest{n>1?"s":""}</option>)}
                </select>
              </div>
              <div style={{ display: "flex", alignItems: "flex-end" }}>
                <a href={waMsg()} target="_blank" rel="noopener" className="btn-gold" style={{ width: "100%", padding: "10px", borderRadius: 8, textAlign: "center", textDecoration: "none", fontSize: 14, display: "block" }}>Check Rates →</a>
              </div>
            </div>
            <p style={{ fontSize: 11, color: "#9ca3af", marginTop: 12, textAlign: "center" }}>✅ Free Breakfast &nbsp;•&nbsp; ✅ Free Cancellation &nbsp;•&nbsp; ✅ Best Rate Guaranteed &nbsp;•&nbsp; ✅ Free Parking</p>
          </div>
        </div>
        <div style={{ position: "absolute", bottom: 28, left: "50%", color: "white", animation: "bounce2 2s infinite" }}>
          <svg width="24" height="24" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7"/></svg>
        </div>
      </section>

      <div className="sdiv" />

      {/* STATS */}
      <div ref={statsRef} style={{ background: "#0a2463", color: "white", padding: "32px 0" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 1.5rem", display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(130px,1fr))", gap: 24, textAlign: "center" }}>
          {[["😊","500+","Happy Guests"],["⭐","3.7★","Average Rating"],["✅","42","Verified Reviews"],["🛎️","24/7","Front Desk"]].map(([ic,val,label])=>(
            <div key={label as string}>
              <div style={{ fontSize: 28, marginBottom: 4 }}>{ic}</div>
              <div style={{ color: "#c9a961", fontSize: "clamp(1.5rem,3vw,2rem)", fontWeight: 700 }}>{counted ? val : "—"}</div>
              <div style={{ color: "#93c5fd", fontSize: 13 }}>{label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* ABOUT */}
      <section style={{ padding: "80px 0", background: "#f9fafb" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 1.5rem" }}>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(300px,1fr))", gap: 48, alignItems: "center" }}>
            <div>
              <span style={{ color: "#06a77d", fontWeight: 700, fontSize: 12, textTransform: "uppercase", letterSpacing: 3 }}>Welcome to</span>
              <h2 className="pf" style={{ fontSize: "clamp(1.8rem,3.5vw,2.5rem)", fontWeight: 700, color: "#0a2463", margin: "8px 0 24px" }}>SOUTHGRAND INT&apos;L HOTEL</h2>
              <p style={{ color: "#6b7280", lineHeight: 1.8, marginBottom: 14, fontSize: 15 }}>Nestled in the vibrant heart of Ota, Ogun State, SOUTHGRAND INT&apos;L HOTEL stands as a beacon of international hospitality standards blended seamlessly with warm Nigerian welcome. Our hotel offers a sanctuary of comfort, sophistication, and convenience for every traveller.</p>
              <p style={{ color: "#6b7280", lineHeight: 1.8, marginBottom: 14, fontSize: 15 }}>Strategically located with excellent access to Lagos and major highways, we are the perfect base for business executives and leisure travellers alike. Our facilities and services are designed to exceed your expectations at every turn.</p>
              <p style={{ color: "#6b7280", lineHeight: 1.8, marginBottom: 24, fontSize: 15 }}>Every booking includes complimentary breakfast, free parking, and our free cancellation guarantee — because world-class hospitality should always come with complete peace of mind.</p>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 12 }}>
                <a href={waMsg()} target="_blank" rel="noopener" className="btn-wa" style={{ padding: "10px 22px", borderRadius: 999, fontWeight: 700, fontSize: 14, textDecoration: "none", display: "inline-block" }}>📱 Book Now</a>
                <button onClick={()=>scrollTo("rooms")} style={{ padding: "10px 22px", borderRadius: 999, fontWeight: 700, fontSize: 14, border: "2px solid #0a2463", color: "#0a2463", background: "transparent", cursor: "pointer", transition: "all .2s" }}>View Rooms →</button>
              </div>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
              <img src="https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=700&q=80" alt="Hotel lobby" className="card" style={{ borderRadius: 16, width: "100%", height: 180, objectFit: "cover", gridColumn: "1/-1", boxShadow: "0 10px 30px rgba(0,0,0,.1)" }} />
              <img src="https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=400&q=80" alt="Pool" className="card" style={{ borderRadius: 16, width: "100%", height: 140, objectFit: "cover", boxShadow: "0 10px 30px rgba(0,0,0,.1)" }} />
              <img src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=400&q=80" alt="Restaurant" className="card" style={{ borderRadius: 16, width: "100%", height: 140, objectFit: "cover", boxShadow: "0 10px 30px rgba(0,0,0,.1)" }} />
            </div>
          </div>
        </div>
      </section>

      {/* OFFER BANNER */}
      <div style={{ background: "linear-gradient(135deg,#065f46,#06a77d)", color: "white", padding: "20px", textAlign: "center" }}>
        <p style={{ fontSize: "clamp(13px,2.5vw,17px)", fontWeight: 700 }}>🎉 Book Direct & Save — <span style={{ color: "#fde68a" }}>Free Breakfast Included!</span> &nbsp;|&nbsp; ✅ Free Cancellation Available</p>
        <p style={{ fontSize: 13, color: "#a7f3d0", marginTop: 4 }}>Call <a href="tel:+2348033090350" style={{ color: "white", textDecoration: "underline", fontWeight: 700 }}>0803 309 0350</a> or WhatsApp us for instant booking</p>
      </div>

      {/* ROOMS */}
      <section id="rooms" style={{ padding: "80px 0", background: "white" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 1.5rem" }}>
          <div style={{ textAlign: "center", marginBottom: 48 }}>
            <span style={{ color: "#06a77d", fontWeight: 700, fontSize: 12, textTransform: "uppercase", letterSpacing: 3 }}>Accommodation</span>
            <h2 className="pf" style={{ fontSize: "clamp(1.8rem,3.5vw,2.5rem)", fontWeight: 700, color: "#0a2463", marginTop: 8 }}>Rooms &amp; Suites</h2>
            <p style={{ color: "#9ca3af", marginTop: 12, maxWidth: 500, margin: "12px auto 0", fontSize: 15 }}>All rooms include complimentary breakfast, free Wi-Fi, and air-conditioning.</p>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(260px,1fr))", gap: 24 }}>
            {ROOMS.map(room => (
              <div key={room.name} className="card" style={{ borderRadius: 16, overflow: "hidden", boxShadow: "0 4px 20px rgba(0,0,0,.08)", border: "1px solid #f3f4f6", position: "relative", background: "white" }}>
                {room.popular && <div style={{ position: "absolute", top: 12, right: 12, background: "#fbbf24", color: "#78350f", fontSize: 11, fontWeight: 700, padding: "4px 10px", borderRadius: 999, zIndex: 10 }}>Most Popular</div>}
                <div style={{ position: "relative" }}>
                  <img src={room.image} alt={room.name} style={{ width: "100%", height: 180, objectFit: "cover", cursor: "pointer", display: "block" }} onClick={() => setLightbox(room.image)} />
                  <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, background: "linear-gradient(transparent,rgba(0,0,0,.6))", padding: "16px 12px 8px" }}>
                    <span style={{ background: "#22c55e", color: "white", fontSize: 11, fontWeight: 700, padding: "4px 8px", borderRadius: 999 }}>🍳 Breakfast Included</span>
                  </div>
                </div>
                <div style={{ padding: 20 }}>
                  <h3 className="pf" style={{ fontWeight: 700, color: "#0a2463", fontSize: 18, marginBottom: 4 }}>{room.name}</h3>
                  <div style={{ color: "#c9a961", fontSize: 22, fontWeight: 700 }}>{room.price}<span style={{ color: "#9ca3af", fontSize: 13, fontWeight: 400 }}>/night</span></div>
                  <div style={{ display: "flex", flexWrap: "wrap", gap: 10, marginTop: 10, fontSize: 12, color: "#6b7280" }}>
                    <span>📐 {room.size}</span><span>🛏️ {room.bed}</span><span>👤 {room.occupancy}</span>
                  </div>
                  <div style={{ display: "flex", flexWrap: "wrap", gap: 6, marginTop: 10 }}>
                    {room.features.map(f => <span key={f} style={{ fontSize: 11, background: "#f3f4f6", color: "#4b5563", padding: "3px 8px", borderRadius: 999 }}>{f}</span>)}
                  </div>
                  <a href={waMsg(room.name)} target="_blank" rel="noopener" className="btn-wa" style={{ marginTop: 16, width: "100%", textAlign: "center", padding: "10px", borderRadius: 12, fontWeight: 700, fontSize: 14, textDecoration: "none", display: "block" }}>Book This Room</a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* AMENITIES */}
      <section id="amenities" style={{ padding: "80px 0", background: "#f9fafb" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 1.5rem" }}>
          <div style={{ textAlign: "center", marginBottom: 48 }}>
            <span style={{ color: "#06a77d", fontWeight: 700, fontSize: 12, textTransform: "uppercase", letterSpacing: 3 }}>Hotel Facilities</span>
            <h2 className="pf" style={{ fontSize: "clamp(1.8rem,3.5vw,2.5rem)", fontWeight: 700, color: "#0a2463", marginTop: 8 }}>Premium Amenities</h2>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(180px,1fr))", gap: 16 }}>
            {AMENITIES.map(a => (
              <div key={a.title} className="am" style={{ borderRadius: 16, padding: 20, textAlign: "center", boxShadow: "0 2px 8px rgba(0,0,0,.06)", border: "1px solid #f3f4f6", cursor: "default" }}>
                <div style={{ fontSize: 28, marginBottom: 10 }}>{a.icon}</div>
                <div className="am-t" style={{ fontWeight: 700, color: "#0a2463", fontSize: 13, marginBottom: 4 }}>{a.title}</div>
                <p className="am-d" style={{ color: "#9ca3af", fontSize: 11 }}>{a.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* WHY CHOOSE */}
      <section style={{ padding: "80px 0", background: "#0a2463", color: "white" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 1.5rem" }}>
          <div style={{ textAlign: "center", marginBottom: 48 }}>
            <span style={{ color: "#fde68a", fontWeight: 700, fontSize: 12, textTransform: "uppercase", letterSpacing: 3 }}>Why Book With Us</span>
            <h2 className="pf" style={{ fontSize: "clamp(1.8rem,3.5vw,2.5rem)", fontWeight: 700, marginTop: 8 }}>The SOUTHGRAND Advantage</h2>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(220px,1fr))", gap: 20 }}>
            {[
              ["🌍","International Standards","Quality service that meets global hospitality benchmarks — right here in Ogun State."],
              ["📍","Strategic Location","Perfect base in Ota with easy access to Lagos and all major commercial routes."],
              ["💰","Value for Money","Premium amenities at competitive rates from just ₦19,000 per night."],
              ["🆓","Free Cancellation","Book with complete confidence — cancel free anytime until your check-in day."],
            ].map(([icon,title,desc])=>(
              <div key={title as string} className="card" style={{ background: "rgba(255,255,255,.1)", borderRadius: 20, padding: "28px 20px", textAlign: "center" }}>
                <div style={{ fontSize: 36, marginBottom: 14 }}>{icon}</div>
                <h3 style={{ fontWeight: 700, fontSize: 16, marginBottom: 10, color: "#fde68a" }}>{title as string}</h3>
                <p style={{ color: "#bfdbfe", fontSize: 13, lineHeight: 1.7 }}>{desc as string}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* REVIEWS */}
      <section id="reviews" style={{ padding: "80px 0", background: "white" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 1.5rem" }}>
          <div style={{ textAlign: "center", marginBottom: 48 }}>
            <span style={{ color: "#06a77d", fontWeight: 700, fontSize: 12, textTransform: "uppercase", letterSpacing: 3 }}>Guest Experiences</span>
            <h2 className="pf" style={{ fontSize: "clamp(1.8rem,3.5vw,2.5rem)", fontWeight: 700, color: "#0a2463", marginTop: 8 }}>What Our Guests Say</h2>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 8, marginTop: 12 }}>
              <div>{[1,2,3,4].map(i=><span key={i} style={{color:"#fbbf24",fontSize:20}}>★</span>)}<span style={{color:"#d1d5db",fontSize:20}}>★</span></div>
              <span style={{ fontWeight: 700, color: "#0a2463" }}>3.7 / 5</span>
              <span style={{ color: "#9ca3af", fontSize: 13 }}>based on 42 reviews</span>
            </div>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(240px,1fr))", gap: 20 }}>
            {REVIEWS.map(r => (
              <div key={r.name} className="card" style={{ background: "#f9fafb", borderRadius: 20, padding: 24, boxShadow: "0 2px 12px rgba(0,0,0,.06)", border: "1px solid #f3f4f6" }}>
                <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 12 }}>
                  <div style={{ width: 40, height: 40, background: "#0a2463", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", color: "white", fontWeight: 700, fontSize: 14, flexShrink: 0 }}>{r.name[0]}</div>
                  <div>
                    <div style={{ fontWeight: 700, color: "#0a2463", fontSize: 14 }}>{r.name}</div>
                    <div style={{ color: "#9ca3af", fontSize: 12 }}>{r.date}</div>
                  </div>
                </div>
                <div style={{ marginBottom: 12 }}>{Array.from({length:5}).map((_,i)=><span key={i} style={{color:i<r.rating?"#fbbf24":"#d1d5db"}}>★</span>)}</div>
                <p style={{ color: "#4b5563", fontSize: 13, lineHeight: 1.7, fontStyle: "italic" }}>&quot;{r.text}&quot;</p>
              </div>
            ))}
          </div>
          <div style={{ textAlign: "center", marginTop: 32 }}>
            <a href={waMsg()} target="_blank" rel="noopener" style={{ border: "2px solid #0a2463", color: "#0a2463", padding: "10px 28px", borderRadius: 999, fontWeight: 700, fontSize: 14, textDecoration: "none", display: "inline-block" }}>Book Your Stay Now →</a>
          </div>
        </div>
      </section>

      {/* LOCATION */}
      <section id="location" style={{ padding: "80px 0", background: "#f9fafb" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 1.5rem" }}>
          <div style={{ textAlign: "center", marginBottom: 48 }}>
            <span style={{ color: "#06a77d", fontWeight: 700, fontSize: 12, textTransform: "uppercase", letterSpacing: 3 }}>Find Us</span>
            <h2 className="pf" style={{ fontSize: "clamp(1.8rem,3.5vw,2.5rem)", fontWeight: 700, color: "#0a2463", marginTop: 8 }}>Location &amp; Directions</h2>
            <p style={{ color: "#9ca3af", marginTop: 12, fontSize: 15 }}>Ifako-Ijaiye, Ota — convenient access to sightseeing, recreation, and major roads</p>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(300px,1fr))", gap: 40, alignItems: "start" }}>
            <div style={{ borderRadius: 16, overflow: "hidden", boxShadow: "0 10px 30px rgba(0,0,0,.1)", height: 300 }}>
              <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3963.084985946816!2d3.2264!3d6.6955!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x103b92f3b7e1e3c9%3A0x1!2sOyero+Close%2C+Ota%2C+Ogun+State!5e0!3m2!1sen!2sng!4v1234567890" width="100%" height="100%" style={{border:0}} allowFullScreen loading="lazy" title="Hotel Map" />
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
              {[
                { icon:"📍", title:"Address", content: "Oyero Close, Ifako-Ijaiye, Ota 112104, Ogun State, Nigeria" },
                { icon:"📞", title:"Phone", content: null, phone: true },
                { icon:"🕐", title:"Check-in / Check-out", content: "Both at 12:00 PM (Noon) | 24/7 Front Desk" },
                { icon:"🏘️", title:"Neighbourhood", content: "Ifako-Ijaiye, Ota — 3.1/5 (Good for visitors)" },
              ].map(item => (
                <div key={item.title} style={{ display: "flex", gap: 16, background: "white", borderRadius: 12, padding: 16, boxShadow: "0 2px 8px rgba(0,0,0,.06)" }}>
                  <span style={{ fontSize: 22, flexShrink: 0 }}>{item.icon}</span>
                  <div>
                    <div style={{ fontWeight: 700, color: "#0a2463", marginBottom: 2, fontSize: 14 }}>{item.title}</div>
                    {item.phone
                      ? <a href="tel:+2348033090350" style={{ color: "#06a77d", fontWeight: 600, fontSize: 14, textDecoration: "none" }}>0803 309 0350</a>
                      : <div style={{ color: "#6b7280", fontSize: 13 }}>{item.content}</div>
                    }
                  </div>
                </div>
              ))}
              <div style={{ display: "flex", gap: 12 }}>
                <a href="https://maps.google.com/?q=Oyero+Close+Ifako-Ijaiye+Ota+Ogun+State+Nigeria" target="_blank" rel="noopener" className="btn-gold" style={{ flex: 1, textAlign: "center", padding: 12, borderRadius: 12, textDecoration: "none", fontSize: 14, display: "block" }}>🗺️ Get Directions</a>
                <a href={waMsg()} target="_blank" rel="noopener" className="btn-wa" style={{ flex: 1, textAlign: "center", padding: 12, borderRadius: 12, textDecoration: "none", fontSize: 14, display: "block" }}>📱 WhatsApp Us</a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* POLICIES */}
      <section style={{ padding: "64px 0", background: "#0a2463", color: "white" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 1.5rem" }}>
          <h2 className="pf" style={{ fontSize: "clamp(1.5rem,3vw,2rem)", fontWeight: 700, textAlign: "center", marginBottom: 40, color: "#fde68a" }}>Hotel Policies &amp; Information</h2>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(280px,1fr))", gap: 16 }}>
            {[
              ["🕐","Check-in / Check-out","Both at 12:00 PM (Noon). Early check-in or late check-out available on request."],
              ["🆓","Free Cancellation","Cancel at no charge up until check-in day. Stress-free, no-risk booking."],
              ["💳","Payment Methods","Cash (NGN), Visa/Mastercard cards, and direct bank transfers all accepted."],
              ["🪪","ID Requirement","Valid government-issued ID required at check-in (National ID, Passport, Driver's Licence)."],
              ["✨","Special Requests","We accommodate special requests subject to availability. Contact us in advance."],
              ["🔒","Security & Safety","24/7 trained security personnel, CCTV, and secure gated compound."],
            ].map(([icon,title,body])=>(
              <div key={title as string} style={{ background: "rgba(255,255,255,.08)", borderRadius: 12, padding: 20, transition: "background .2s" }}>
                <div style={{ fontSize: 22, marginBottom: 8 }}>{icon}</div>
                <div style={{ fontWeight: 700, color: "#fde68a", marginBottom: 6, fontSize: 14 }}>{title as string}</div>
                <p style={{ color: "#bfdbfe", fontSize: 12, lineHeight: 1.7 }}>{body as string}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section style={{ padding: "80px 0", background: "white" }}>
        <div style={{ maxWidth: 800, margin: "0 auto", padding: "0 1.5rem" }}>
          <div style={{ textAlign: "center", marginBottom: 48 }}>
            <span style={{ color: "#06a77d", fontWeight: 700, fontSize: 12, textTransform: "uppercase", letterSpacing: 3 }}>FAQ</span>
            <h2 className="pf" style={{ fontSize: "clamp(1.8rem,3.5vw,2.5rem)", fontWeight: 700, color: "#0a2463", marginTop: 8 }}>Frequently Asked Questions</h2>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            {FAQS.map((faq, i) => (
              <div key={i} style={{ border: "1px solid #e5e7eb", borderRadius: 12, overflow: "hidden" }}>
                <button onClick={() => setOpenFaq(openFaq===i ? null : i)} style={{ width: "100%", display: "flex", alignItems: "center", justifyContent: "space-between", padding: "16px 20px", background: openFaq===i ? "#f9fafb" : "white", border: "none", cursor: "pointer" }}>
                  <span style={{ fontWeight: 700, color: "#0a2463", fontSize: 14, textAlign: "left" }}>{faq.q}</span>
                  <span style={{ fontSize: 22, color: "#06a77d", marginLeft: 16, flexShrink: 0 }}>{openFaq===i ? "−" : "+"}</span>
                </button>
                {openFaq===i && <div style={{ padding: "0 20px 16px", color: "#6b7280", fontSize: 14, lineHeight: 1.7, borderTop: "1px solid #f3f4f6", background: "#f9fafb" }}>{faq.a}</div>}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" style={{ padding: "80px 0", background: "#f9fafb" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 1.5rem" }}>
          <div style={{ textAlign: "center", marginBottom: 48 }}>
            <span style={{ color: "#06a77d", fontWeight: 700, fontSize: 12, textTransform: "uppercase", letterSpacing: 3 }}>Get In Touch</span>
            <h2 className="pf" style={{ fontSize: "clamp(1.8rem,3.5vw,2.5rem)", fontWeight: 700, color: "#0a2463", marginTop: 8 }}>Contact &amp; Book Your Stay</h2>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(300px,1fr))", gap: 40 }}>
            <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
              <div style={{ background: "white", borderRadius: 20, padding: 24, boxShadow: "0 4px 20px rgba(0,0,0,.06)" }}>
                <h3 style={{ fontWeight: 700, color: "#0a2463", marginBottom: 16, fontSize: 16 }}>Quick Contact</h3>
                <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                  <a href="tel:+2348033090350" style={{ display: "flex", alignItems: "center", gap: 14, padding: 14, borderRadius: 12, background: "#0a2463", color: "white", textDecoration: "none" }}>
                    <span style={{ fontSize: 22 }}>📞</span>
                    <div><div style={{ fontSize: 11, color: "#93c5fd" }}>Call to Reserve (24/7)</div><div style={{ fontWeight: 700, fontSize: 15 }}>0803 309 0350</div></div>
                  </a>
                  <a href={waMsg()} target="_blank" rel="noopener" style={{ display: "flex", alignItems: "center", gap: 14, padding: 14, borderRadius: 12, background: "#22c55e", color: "white", textDecoration: "none" }}>
                    <span style={{ fontSize: 22 }}>💬</span>
                    <div><div style={{ fontSize: 11, color: "#dcfce7" }}>WhatsApp Instant Booking</div><div style={{ fontWeight: 700, fontSize: 15 }}>Message Us Now</div></div>
                  </a>
                </div>
              </div>
              <div style={{ background: "white", borderRadius: 20, padding: 24, boxShadow: "0 4px 20px rgba(0,0,0,.06)" }}>
                <h3 style={{ fontWeight: 700, color: "#0a2463", marginBottom: 14, fontSize: 15 }}>Trust &amp; Verification</h3>
                <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                  {["✅ Official Website","🆓 Free Cancellation","🍳 Free Breakfast","🔒 Secure Booking","⭐ 3.7/5 Rated","🅿️ Free Parking"].map(b=>(
                    <span key={b} style={{ background: "#f0fdf4", color: "#166534", fontSize: 11, fontWeight: 600, padding: "5px 10px", borderRadius: 999, border: "1px solid #bbf7d0" }}>{b}</span>
                  ))}
                </div>
              </div>
            </div>
            <div style={{ background: "white", borderRadius: 20, padding: 28, boxShadow: "0 4px 20px rgba(0,0,0,.06)" }}>
              <h3 style={{ fontWeight: 700, color: "#0a2463", marginBottom: 20, fontSize: 16 }}>Send an Enquiry</h3>
              <form action="https://formspree.io/f/yourformid" method="POST" style={{ display: "flex", flexDirection: "column", gap: 14 }}>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
                  <div>
                    <label style={{ fontSize: 11, color: "#6b7280", fontWeight: 700, textTransform: "uppercase", letterSpacing: 1, display: "block", marginBottom: 4 }}>Full Name</label>
                    <input name="name" type="text" required placeholder="Your name" style={{ width: "100%", border: "1px solid #e5e7eb", borderRadius: 8, padding: "9px 12px", fontSize: 14 }} />
                  </div>
                  <div>
                    <label style={{ fontSize: 11, color: "#6b7280", fontWeight: 700, textTransform: "uppercase", letterSpacing: 1, display: "block", marginBottom: 4 }}>Phone</label>
                    <input name="phone" type="tel" placeholder="080xxxxxxxx" style={{ width: "100%", border: "1px solid #e5e7eb", borderRadius: 8, padding: "9px 12px", fontSize: 14 }} />
                  </div>
                </div>
                <div>
                  <label style={{ fontSize: 11, color: "#6b7280", fontWeight: 700, textTransform: "uppercase", letterSpacing: 1, display: "block", marginBottom: 4 }}>Email Address</label>
                  <input name="email" type="email" placeholder="your@email.com" style={{ width: "100%", border: "1px solid #e5e7eb", borderRadius: 8, padding: "9px 12px", fontSize: 14 }} />
                </div>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
                  <div>
                    <label style={{ fontSize: 11, color: "#6b7280", fontWeight: 700, textTransform: "uppercase", letterSpacing: 1, display: "block", marginBottom: 4 }}>Check-In</label>
                    <input name="checkin" type="date" min={today} style={{ width: "100%", border: "1px solid #e5e7eb", borderRadius: 8, padding: "9px 12px", fontSize: 14 }} />
                  </div>
                  <div>
                    <label style={{ fontSize: 11, color: "#6b7280", fontWeight: 700, textTransform: "uppercase", letterSpacing: 1, display: "block", marginBottom: 4 }}>Check-Out</label>
                    <input name="checkout" type="date" min={today} style={{ width: "100%", border: "1px solid #e5e7eb", borderRadius: 8, padding: "9px 12px", fontSize: 14 }} />
                  </div>
                </div>
                <div>
                  <label style={{ fontSize: 11, color: "#6b7280", fontWeight: 700, textTransform: "uppercase", letterSpacing: 1, display: "block", marginBottom: 4 }}>Room Type</label>
                  <select name="room" style={{ width: "100%", border: "1px solid #e5e7eb", borderRadius: 8, padding: "9px 12px", fontSize: 14 }}>
                    <option value="">Select a room type</option>
                    {ROOMS.map(r=><option key={r.name} value={r.name}>{r.name} – {r.price}/night</option>)}
                  </select>
                </div>
                <div>
                  <label style={{ fontSize: 11, color: "#6b7280", fontWeight: 700, textTransform: "uppercase", letterSpacing: 1, display: "block", marginBottom: 4 }}>Special Requests</label>
                  <textarea name="message" rows={3} placeholder="Any special requirements or questions..." style={{ width: "100%", border: "1px solid #e5e7eb", borderRadius: 8, padding: "9px 12px", fontSize: 14, resize: "none" }} />
                </div>
                <button type="submit" style={{ background: "#0a2463", color: "white", padding: 14, borderRadius: 12, fontWeight: 700, fontSize: 15, border: "none", cursor: "pointer" }}>Send Enquiry</button>
                <p style={{ fontSize: 12, color: "#9ca3af", textAlign: "center" }}>Or WhatsApp us for instant response! 📱</p>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer style={{ background: "#111827", color: "#d1d5db", paddingTop: 64, paddingBottom: 24 }}>
        <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 1.5rem" }}>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(200px,1fr))", gap: 32, marginBottom: 48 }}>
            <div>
              <div className="pf" style={{ color: "white", fontSize: 20, fontWeight: 700, marginBottom: 4 }}>SOUTHGRAND</div>
              <div style={{ color: "#06a77d", fontSize: 10, letterSpacing: 3, marginBottom: 14 }}>INT&apos;L HOTEL</div>
              <p style={{ fontSize: 13, lineHeight: 1.7, marginBottom: 14 }}>International comfort and warm Nigerian hospitality in the heart of Ota, Ogun State.</p>
              <div style={{ display: "flex", gap: 10 }}>
                {[["f","https://facebook.com"],["ig","https://instagram.com"],["𝕏","https://twitter.com"]].map(([l,href])=>(
                  <a key={href as string} href={href as string} target="_blank" rel="noopener" style={{ width: 32, height: 32, background: "#374151", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 12, color: "white", textDecoration: "none" }}>{l}</a>
                ))}
              </div>
            </div>
            <div>
              <div style={{ fontWeight: 700, color: "white", marginBottom: 14, fontSize: 14 }}>Quick Links</div>
              <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                {[...NAV_LINKS,"Book Now"].map(l=>(
                  <button key={l} onClick={()=>scrollTo(l.toLowerCase().replace(/ /g,""))} style={{ background: "none", border: "none", color: "#d1d5db", cursor: "pointer", fontSize: 13, textAlign: "left", padding: 0 }}>{l}</button>
                ))}
              </div>
            </div>
            <div>
              <div style={{ fontWeight: 700, color: "white", marginBottom: 14, fontSize: 14 }}>Contact Info</div>
              <div style={{ display: "flex", flexDirection: "column", gap: 8, fontSize: 13 }}>
                <span>📍 Oyero Close, Ifako-Ijaiye, Ota, Ogun State</span>
                <a href="tel:+2348033090350" style={{ color: "#06a77d", textDecoration: "none" }}>📞 0803 309 0350</a>
                <a href={waMsg()} style={{ color: "#06a77d", textDecoration: "none" }}>💬 WhatsApp Us</a>
                <span>🕐 24/7 Front Desk</span>
                <span>🍳 Free Breakfast Included</span>
              </div>
            </div>
            <div>
              <div style={{ fontWeight: 700, color: "white", marginBottom: 14, fontSize: 14 }}>Newsletter</div>
              <p style={{ fontSize: 13, lineHeight: 1.6, marginBottom: 12 }}>Get exclusive deals and updates in your inbox.</p>
              <div style={{ display: "flex", gap: 8 }}>
                <input type="email" placeholder="Your email address" style={{ flex: 1, background: "#1f2937", border: "1px solid #374151", borderRadius: 8, padding: "8px 12px", fontSize: 13, color: "white", outline: "none", minWidth: 0 }} />
                <button style={{ background: "#06a77d", color: "white", padding: "8px 14px", borderRadius: 8, fontSize: 13, fontWeight: 700, border: "none", cursor: "pointer" }}>Go</button>
              </div>
            </div>
          </div>
          <div style={{ borderTop: "1px solid #374151", paddingTop: 24, textAlign: "center", fontSize: 12, color: "#6b7280" }}>
            <p>© 2026 SOUTHGRAND INT&apos;L HOTEL. All rights reserved. &nbsp;|&nbsp; Ifako-Ijaiye, Ota, Ogun State &nbsp;|&nbsp; <a href="tel:+2348033090350" style={{ color: "#06a77d", textDecoration: "none" }}>0803 309 0350</a></p>
          </div>
        </div>
      </footer>

      {/* SCROLL TO TOP */}
      {showTop && (
        <button onClick={()=>window.scrollTo({top:0,behavior:"smooth"})} style={{ position: "fixed", bottom: 88, right: 24, background: "#0a2463", color: "white", width: 48, height: 48, borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 20, border: "none", cursor: "pointer", boxShadow: "0 4px 20px rgba(0,0,0,.2)", zIndex: 40 }}>↑</button>
      )}

      {/* FLOATING WHATSAPP */}
      <a href={waMsg()} target="_blank" rel="noopener" title="Book via WhatsApp" style={{ position: "fixed", bottom: 24, right: 24, background: "#25D366", color: "white", width: 56, height: 56, borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 26, textDecoration: "none", boxShadow: "0 4px 20px rgba(37,211,102,.4)", zIndex: 40 }}>💬</a>

      {/* LIGHTBOX */}
      {lightbox && (
        <div onClick={()=>setLightbox(null)} style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,.92)", zIndex: 100, display: "flex", alignItems: "center", justifyContent: "center", padding: 16, cursor: "pointer" }}>
          <button onClick={()=>setLightbox(null)} style={{ position: "absolute", top: 16, right: 20, background: "none", border: "none", color: "white", fontSize: 36, cursor: "pointer" }}>×</button>
          <img src={lightbox} alt="Room preview" style={{ maxWidth: "100%", maxHeight: "90vh", borderRadius: 12, boxShadow: "0 0 60px rgba(0,0,0,.5)" }} />
        </div>
      )}

      {/* JSON-LD Schema */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{__html: JSON.stringify({
        "@context": "https://schema.org", "@type": "Hotel",
        "name": "SOUTHGRAND INT'L HOTEL",
        "description": "International standard hotel in Ota, Ogun State. Free breakfast, Wi-Fi, parking and pool.",
        "address": { "@type": "PostalAddress", "streetAddress": "Oyero Close", "addressLocality": "Ota", "addressRegion": "Ogun State", "postalCode": "112104", "addressCountry": "NG" },
        "telephone": "+2348033090350",
        "aggregateRating": { "@type": "AggregateRating", "ratingValue": "3.7", "reviewCount": "42" },
        "priceRange": "₦₦",
        "amenityFeature": ["Free Wi-Fi","Free Breakfast","Swimming Pool","Free Parking","Fitness Center","Bar & Restaurant"],
      })}} />
    </div>
  );
}