import { useState, useEffect, useRef } from "react";

const days = [
  {
    date: "Apr 7 (Mon)",
    label: "Day 1",
    title: "Land, Smoke & Dive In 🌊🌿",
    location: "Pattaya",
    color: "#00E5FF",
    vibe: "ARRIVAL CHAOS",
    items: [
      { time: "6:10 AM", icon: "✈️", type: "travel", activity: "Land at DMK Airport", detail: "Clear immigration, grab bags. Get AIS SIM (₹500/person, unlimited data 8 days). Exchange some cash at SuperRich counter inside airport — better rates than outside." },
      { time: "7:30 AM", icon: "🚐", type: "travel", activity: "Private Van to Pattaya", detail: "Pre-book 10-seater van (~2,500 THB total ≈ ₹780/person). 2 hrs. Sleep, hype yourselves up." },
      { time: "10:00 AM", icon: "🏨", type: "hotel", activity: "Check-in — Private Airbnb Villa, South Pattaya", detail: "Private pool villa for 8. ~₹8,000–12,000/night total. Best base for the group. Park your bags, get in the pool for 30 mins." },
      { time: "11:30 AM", icon: "🌿", type: "weed", activity: "First Stop: Cannabis Cafe Crawl Begins", detail: "Walking Street area has 10+ dispensaries. Start at Wonderland Pattaya or Green House Pattaya. Sit in the lounge, pick a sativa for daytime energy. ~200–350 THB/gram. Legal, chill, amazing vibe." },
      { time: "1:00 PM", icon: "🌊", type: "activity", activity: "Coral Island (Koh Larn) — High & on the Sea", detail: "Speedboat from Bali Hai Pier. Jet ski, parasailing, banana boat, snorkeling. Nothing hits like doing water sports in that state. Full package ~800 THB (₹2,000/person). Back by 4PM." },
      { time: "5:00 PM", icon: "🍜", type: "food", activity: "Street Food + Beach Beers", detail: "Pattaya Beach Road food stalls. Tom Yum, grilled meats, mango sticky rice. Cold Chang (40 THB). Watch the sunset. Budget ₹400/person." },
      { time: "7:30 PM", icon: "🌿", type: "weed", activity: "Pre-game at the Villa", detail: "Head back, shower, smoke an indica, blast music. Get hyped as a group. This is the ritual for every night." },
      { time: "9:00 PM", icon: "🔥", type: "nightlife", activity: "Walking Street — Night 1", detail: "START: Mixx Discotheque (biggest club, insane light shows). Then Marine Bar (live rock covers, dangerously cheap drinks). Then Classroom Bar (themed, fun crowd). Finish at Lucifer Disco (underground vibe, goes till 4AM). Budget ₹1,500–2,500/person." },
    ],
  },
  {
    date: "Apr 8 (Tue)",
    label: "Day 2",
    title: "Adrenaline + Cabaret + Soi 6 Madness 🎭",
    location: "Pattaya",
    color: "#FF4081",
    vibe: "FULL SEND",
    items: [
      { time: "10:00 AM", icon: "🥞", type: "food", activity: "Late Breakfast Recovery", detail: "Hotel breakfast or 7-Eleven run. Grab electrolytes, hydrate. Thailand heat is real." },
      { time: "11:30 AM", icon: "🐅", type: "activity", activity: "Tiger Kingdom", detail: "Get up close with real tigers. ~600 THB (₹1,500). Wild photos, wild energy. Book ahead online." },
      { time: "1:30 PM", icon: "🏎️", type: "activity", activity: "Go-Karting at Pattaya Kart Speedway", detail: "Race each other. ~450 THB / 10 mins. Most competitive thing you'll do sober. Or not sober." },
      { time: "3:00 PM", icon: "🌿", type: "weed", activity: "Cannabis Cafe Session #2 — Try Something New", detail: "Head to High Society Pattaya or The Dispensary on Pattaya 2nd Road. Try a hybrid this time. Sit in the lounge, order snacks, enjoy the AC. Different strains hit very differently." },
      { time: "5:00 PM", icon: "🧖", type: "chill", activity: "Thai Massage — All 8 of You", detail: "Book a group session at any walk-in parlour. 1 hour full body Thai massage ~300 THB (₹750). You need this." },
      { time: "8:00 PM", icon: "💃", type: "nightlife", activity: "Alcazar Cabaret Show", detail: "World-famous ladyboy cabaret — jaw-dropping costumes, incredible performances. 800–1,200 THB/person. BOOK IN ADVANCE at alcazarshow.com. One of the most memorable nights of the trip." },
      { time: "10:30 PM", icon: "🍺", type: "nightlife", activity: "Soi 6 Bar Crawl", detail: "The most chaotic street in Pattaya. Small open-air bars, live bands, cold beer, meet people from everywhere. Very cheap — beers at 60–80 THB. Go bar by bar. No plan needed. Budget ₹800–1,500." },
      { time: "1:00 AM", icon: "🔥", type: "nightlife", activity: "LK Metro — Late Night", detail: "Pattaya's other nightlife hub. More clubs, cheaper entry. Great to end the night here around 2–3AM." },
    ],
  },
  {
    date: "Apr 9 (Wed)",
    label: "Day 3",
    title: "Sea Walking + Last Pattaya Night 🤿🔥",
    location: "Pattaya",
    color: "#00BCD4",
    vibe: "BUCKET LIST DAY",
    items: [
      { time: "9:00 AM", icon: "🌊", type: "activity", activity: "Sea Walking — Walk on the Ocean Floor", detail: "Helmet dive at Koh Sak Island. You literally walk underwater. ~1,200 THB (₹3,000). Most surreal thing ever, especially after last night." },
      { time: "12:00 PM", icon: "🪂", type: "activity", activity: "Bungee Jump at Jungle Bungy Pattaya", detail: "~1,500 THB (₹3,750). If the group is brave enough. Video package available. Scream it out." },
      { time: "2:00 PM", icon: "🏛️", type: "activity", activity: "Sanctuary of Truth", detail: "Insane 100% wooden temple by the sea. ~500 THB. Great for clearing your head and taking unreal photos." },
      { time: "4:00 PM", icon: "🛍️", type: "food", activity: "Pattaya Floating Market + Snacks", detail: "Shop for souvenirs, eat local food on the water. Cheap and chill. Budget ₹500–1,000." },
      { time: "6:30 PM", icon: "🌿", type: "weed", activity: "Pre-game Villa Session — Last Night in Pattaya", detail: "Go back, pool time, smoke, music. This is your last night in Pattaya — make it count." },
      { time: "9:00 PM", icon: "🔥", type: "nightlife", activity: "Walking Street — Final Night, No Holding Back", detail: "Hit every spot you missed. IBAR for electronic music. Sugar Sugar for more chill vibes. Windmill Club for the full Pattaya experience. Go until 3–4AM. Budget ₹2,000–3,000. Last night — spend it." },
    ],
  },
  {
    date: "Apr 10 (Thu)",
    label: "Day 4",
    title: "Bangkok Entry + Khao San Chaos 🏙️",
    location: "Pattaya → Bangkok",
    color: "#FF9800",
    vibe: "NEW CITY NEW ENERGY",
    items: [
      { time: "9:30 AM", icon: "🥞", type: "food", activity: "Breakfast + Check-out", detail: "Pack up the villa. Grab breakfast nearby. Rate your Pattaya experience out of 10." },
      { time: "10:30 AM", icon: "🚐", type: "travel", activity: "Private Van to Bangkok (Sukhumvit)", detail: "~2.5 hrs. ~2,500 THB total (₹780/person). Drop off at your hotel." },
      { time: "1:00 PM", icon: "🏨", type: "hotel", activity: "Check-in — Sukhumvit Soi 11 Hotel", detail: "This is THE area. BTS Nana or Asok station nearby. Surrounded by bars, clubs, dispensaries, restaurants. Ibis Sukhumvit 4 or Novotel Sukhumvit 20 — great options." },
      { time: "2:30 PM", icon: "⛩️", type: "activity", activity: "Grand Palace + Wat Pho", detail: "Grand Palace (500 THB) + Wat Pho reclining Buddha (200 THB). Do this while relatively fresh — you need energy. 3 hours total." },
      { time: "6:00 PM", icon: "🌿", type: "weed", activity: "Bangkok Dispensary First Hit — Mary Jane BKK", detail: "Famous dispensary on Sukhumvit. Multiple strains, proper lounge, cocktails too. Bangkok weed culture is next level. Try something you haven't had yet." },
      { time: "8:00 PM", icon: "🌅", type: "activity", activity: "Rooftop Bar — Brewski or CRU Champagne Bar", detail: "Get a cocktail with skyline views before the night begins. ~500–700 THB/drink. Worth every baht for the views." },
      { time: "10:00 PM", icon: "🔥", type: "nightlife", activity: "Khao San Road — Bangkok's Ground Zero for Chaos", detail: "Fire shows, bucket cocktails, live bands, people from 40 countries. Every bar is different. Start at Hippie Bar, then Bank Bar, then just follow the noise. Beers 80–100 THB. Buckets 150–200 THB. Budget ₹1,500–2,500." },
    ],
  },
  {
    date: "Apr 11 (Fri)",
    label: "Day 5",
    title: "Bangkok Deep + RCA Legendary Night 🌃",
    location: "Bangkok",
    color: "#9C27B0",
    vibe: "THE BIG ONE",
    items: [
      { time: "10:30 AM", icon: "🛍️", type: "activity", activity: "Chatuchak Weekend Market", detail: "Massive market. Clothes, art, food, everything. Free entry. Budget ₹500–2,000 for shopping." },
      { time: "1:00 PM", icon: "🍜", type: "food", activity: "Chinatown (Yaowarat) Street Food Lunch", detail: "Best street food in Bangkok. Michelin-starred stalls. Pad See Ew, dim sum, mango sticky rice, fresh coconuts. Budget ₹500–800." },
      { time: "3:00 PM", icon: "🌿", type: "weed", activity: "Cannabis Cafe Crawl — Sukhumvit Soi 4–11", detail: "This stretch has the best dispensaries in Bangkok. The Joint BKK (Soi 4), Bloom Dispensary (Soi 11), High Society (near BTS). Do a cafe hop — try 2–3 spots. Each has a lounge. Incredible afternoon vibe." },
      { time: "5:30 PM", icon: "🌆", type: "nightlife", activity: "Vertigo Rooftop Bar — Banyan Tree Hotel", detail: "One of the best views in Asia. 61st floor, open-air. Smart casual dress. Cocktails 600–800 THB. Go for the golden hour sunset. Worth it." },
      { time: "8:00 PM", icon: "🍻", type: "nightlife", activity: "Nana Plaza — Bangkok's Wildest Multi-Level Complex", detail: "3-floor open-air entertainment complex. Dozens of bars across all genres. Completely unique to Bangkok. Lively, chaotic, unforgettable. Budget ₹1,000–1,500 just here." },
      { time: "11:00 PM", icon: "🔥", type: "nightlife", activity: "RCA (Royal City Avenue) — THE BIG NIGHT", detail: "Bangkok's massive nightclub strip. Route 66 (most famous, multiple rooms, hip hop + EDM + Thai pop), Onyx (electronic/techno), Flix (pop/RnB). Cover usually 300–500 THB includes 1 drink. This is the best clubbing in Thailand. Go HARD. Budget ₹2,000–3,500. Stay till 2–3AM." },
    ],
  },
  {
    date: "Apr 12 (Sat)",
    label: "Day 6",
    title: "Last Morning + Fly Home ✈️",
    location: "Bangkok → India",
    color: "#78909C",
    vibe: "GOODBYE THAILAND",
    items: [
      { time: "9:00 AM", icon: "☕", type: "food", activity: "Last Thai Breakfast", detail: "Find a cafe near hotel. Last Thai coffee, last mango sticky rice, last pad thai. Take it all in." },
      { time: "10:30 AM", icon: "🛍️", type: "activity", activity: "Last Shopping — MBK Mall or Airport", detail: "Thai snacks to bring back (Lotus chips, dried mango, Tom Yum crackers), cheap clothes, last-minute gifts. Budget ₹500–2,000." },
      { time: "1:00 PM", icon: "🚇", type: "travel", activity: "Airport Rail Link to BKK (Suvarnabhumi)", detail: "From Phaya Thai BTS station. ~30 mins, 45 THB/person. Fastest + cheapest. Leave hotel by 1PM sharp for 5PM flight." },
      { time: "2:00 PM", icon: "✈️", type: "travel", activity: "Check-in at Suvarnabhumi Airport", detail: "3 hours before. Duty-free Thai whisky (Mekhong, Ruang Khao), snacks. Compare notes on the trip. Rate every night out of 10." },
      { time: "5:00 PM", icon: "🙏", type: "travel", activity: "Fly Home. Sawadee Krap. 🇹🇭", detail: "You've lived. See you next time, Thailand." },
    ],
  },
];

const dispensaries = [
  { city: "Pattaya", name: "Wonderland Dispensary", area: "Walking Street area", vibe: "Lounge + flavored joints, very tourist friendly", price: "200–400 THB/gram" },
  { city: "Pattaya", name: "High Society Pattaya", area: "Pattaya 2nd Road", vibe: "Huge menu, AC lounge, good for groups", price: "250–450 THB/gram" },
  { city: "Pattaya", name: "Green House Pattaya", area: "South Pattaya", vibe: "Chill garden lounge, great staff who explain strains", price: "200–350 THB/gram" },
  { city: "Bangkok", name: "Mary Jane Bangkok", area: "Sukhumvit Soi 5", vibe: "Most famous in BKK, cocktail bar + dispensary combo", price: "300–500 THB/gram" },
  { city: "Bangkok", name: "The Joint BKK", area: "Sukhumvit Soi 4", vibe: "Steps from Nana Plaza, late night, very chill lounge", price: "250–450 THB/gram" },
  { city: "Bangkok", name: "Bloom Dispensary", area: "Sukhumvit Soi 11", vibe: "Stylish interior, premium strains, great for groups", price: "300–600 THB/gram" },
];

const clubs = [
  { city: "Pattaya", name: "Mixx Discotheque", area: "Walking Street", genre: "EDM / Commercial", vibe: "Biggest club in Pattaya, 3 floors, laser shows", cover: "Free–200 THB" },
  { city: "Pattaya", name: "Lucifer Disco", area: "Walking Street", genre: "Mixed / Dark vibes", vibe: "Underground atmosphere, goes till 4–5AM", cover: "Free" },
  { city: "Pattaya", name: "IBAR", area: "Walking Street", genre: "Electronic", vibe: "Best sound system on Walking Street", cover: "100–200 THB" },
  { city: "Pattaya", name: "Marine Bar", area: "Walking Street", genre: "Live Rock", vibe: "Legendary live bands, dangerously cheap drinks", cover: "Free" },
  { city: "Pattaya", name: "Soi 6 Bars", area: "Soi 6", genre: "Bar Crawl", vibe: "Most chaotic street — 50+ open bars, live music", cover: "Free" },
  { city: "Bangkok", name: "Route 66", area: "RCA", genre: "Hip Hop + EDM + Thai Pop", vibe: "Most famous Bangkok club, multiple rooms, massive", cover: "300–500 THB" },
  { city: "Bangkok", name: "Onyx", area: "RCA", genre: "Techno / Electronic", vibe: "Best sound system in Thailand, proper ravers", cover: "300–500 THB" },
  { city: "Bangkok", name: "Hippie Bar", area: "Khao San Road", genre: "Mixed / Party", vibe: "Iconic Khao San spot, great crowd, buckets", cover: "Free" },
  { city: "Bangkok", name: "Nana Plaza", area: "Sukhumvit Nana", genre: "Bar Complex", vibe: "3-floor open complex, totally unique to BKK", cover: "Free entry" },
];

const budget = [
  { category: "✈️ Flights", perPerson: "₹15,000", color: "#607D8B" },
  { category: "🏨 Villa Pattaya (3 nights)", perPerson: "₹3,600–4,500", color: "#FF6B35" },
  { category: "🏨 Hotel Bangkok (2 nights)", perPerson: "₹3,000–4,000", color: "#FF6B35" },
  { category: "🚐 Transfers (van both ways)", perPerson: "₹1,560", color: "#2196F3" },
  { category: "🌿 Cannabis (5 sessions)", perPerson: "₹1,500–2,500", color: "#4CAF50" },
  { category: "🌊 Activities & Tours", perPerson: "₹5,000–7,000", color: "#00BCD4" },
  { category: "🍜 Food (street food focus)", perPerson: "₹3,000–4,000", color: "#FF9800" },
  { category: "🍺 Nightlife (5 nights)", perPerson: "₹7,500–12,000", color: "#E91E63" },
  { category: "🛍️ Shopping + SIM + Misc", perPerson: "₹2,000–3,000", color: "#9C27B0" },
];

const typeColors = {
  travel: "#607D8B",
  hotel: "#FF6B35",
  weed: "#4CAF50",
  activity: "#00BCD4",
  food: "#FF9800",
  nightlife: "#E91E63",
  chill: "#9C27B0",
};

const typeLabels = {
  travel: "TRAVEL",
  hotel: "STAY",
  weed: "🌿 SMOKE",
  activity: "ACTIVITY",
  food: "FOOD",
  nightlife: "🔥 NIGHTLIFE",
  chill: "CHILL",
};

export default function ThailandWildTrip() {
  const [activeDay, setActiveDay] = useState(0);
  const [activeTab, setActiveTab] = useState("itinerary");
  const [clubFilter, setClubFilter] = useState("All");
  const [isMobile, setIsMobile] = useState(false);
  const touchStartX = useRef(null);
  const touchStartY = useRef(null);

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 600);
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);

  const handleTouchStart = (e) => {
    touchStartX.current = e.touches[0].clientX;
    touchStartY.current = e.touches[0].clientY;
  };

  const handleTouchEnd = (e) => {
    if (touchStartX.current === null) return;
    const dx = e.changedTouches[0].clientX - touchStartX.current;
    const dy = e.changedTouches[0].clientY - touchStartY.current;
    if (Math.abs(dx) > Math.abs(dy) && Math.abs(dx) > 50) {
      if (dx < 0) setActiveDay(d => Math.min(days.length - 1, d + 1));
      else setActiveDay(d => Math.max(0, d - 1));
    }
    touchStartX.current = null;
    touchStartY.current = null;
  };

  return (
    <div style={{
      fontFamily: "'Segoe UI', system-ui, sans-serif",
      background: "#0a0a0f",
      minHeight: "100vh",
      color: "#fff",
    }}>
      {/* Header */}
      <div style={{
        background: "linear-gradient(135deg, #1a0533 0%, #0d1a2e 50%, #1a1a0d 100%)",
        padding: "36px 24px 28px",
        textAlign: "center",
        borderBottom: "1px solid rgba(255,255,255,0.06)",
        position: "relative",
        overflow: "hidden",
      }}>
        <div style={{
          position: "absolute", inset: 0,
          background: "radial-gradient(ellipse at 30% 50%, rgba(255,64,129,0.15) 0%, transparent 60%), radial-gradient(ellipse at 70% 30%, rgba(0,229,255,0.1) 0%, transparent 60%)",
          pointerEvents: "none"
        }} />
        <div style={{ fontSize: "12px", letterSpacing: "5px", textTransform: "uppercase", color: "rgba(255,255,255,0.5)", marginBottom: "10px" }}>
          🇮🇳 8 PEOPLE · INDIA → THAILAND 🇹🇭
        </div>
        <h1 style={{ margin: "0 0 6px", fontSize: "clamp(32px, 6vw, 52px)", fontWeight: "900", letterSpacing: "-2px", background: "linear-gradient(90deg, #FF4081, #FF9800, #00E5FF)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
          THAILAND UNFILTERED
        </h1>
        <p style={{ margin: "0 0 18px", color: "rgba(255,255,255,0.6)", fontSize: "15px" }}>
          April 7–12 · Pattaya + Bangkok · Drink. Smoke. Party. Repeat.
        </p>
        <div style={{ display: "flex", justifyContent: "center", gap: "10px", flexWrap: "wrap" }}>
          {[
            { label: "3 nights Pattaya 🌊", color: "#00E5FF" },
            { label: "2 nights Bangkok 🏙️", color: "#FF4081" },
            { label: "Cannabis ✅ Legal", color: "#4CAF50" },
            { label: "Budget: ₹42–53k/person", color: "#FF9800" },
          ].map(tag => (
            <span key={tag.label} style={{
              border: `1px solid ${tag.color}55`,
              background: `${tag.color}11`,
              color: tag.color,
              borderRadius: "20px", padding: "5px 14px", fontSize: "12px", fontWeight: "600"
            }}>{tag.label}</span>
          ))}
        </div>
      </div>

      {/* Tabs */}
      <div style={{
        display: "flex", gap: "4px",
        padding: isMobile ? "12px 12px 0" : "18px 16px 0",
        overflowX: "auto", borderBottom: "1px solid rgba(255,255,255,0.06)",
        scrollbarWidth: "none", msOverflowStyle: "none",
        WebkitOverflowScrolling: "touch",
      }}>
        {[
          { id: "itinerary", label: isMobile ? "📅 Days" : "📅 Itinerary" },
          { id: "smoke", label: isMobile ? "🌿 Smoke" : "🌿 Dispensaries" },
          { id: "clubs", label: isMobile ? "🔥 Clubs" : "🔥 Clubs & Bars" },
          { id: "budget", label: "💰 Budget" },
          { id: "tips", label: "💡 Tips" },
        ].map(tab => (
          <button key={tab.id} onClick={() => setActiveTab(tab.id)} style={{
            flexShrink: 0,
            background: activeTab === tab.id ? "rgba(255,255,255,0.1)" : "transparent",
            border: activeTab === tab.id ? "1px solid rgba(255,255,255,0.2)" : "1px solid transparent",
            borderBottom: activeTab === tab.id ? "2px solid #FF4081" : "2px solid transparent",
            borderRadius: "8px 8px 0 0",
            padding: isMobile ? "9px 14px" : "10px 18px",
            color: activeTab === tab.id ? "#fff" : "rgba(255,255,255,0.45)",
            cursor: "pointer", fontSize: isMobile ? "12px" : "13px", fontWeight: "600",
            whiteSpace: "nowrap",
          }}>{tab.label}</button>
        ))}
      </div>

      <div style={{ maxWidth: "860px", margin: "0 auto", padding: "24px 16px 60px" }}>

        {/* ITINERARY */}
        {activeTab === "itinerary" && (
          <div>
            {/* Mobile: dropdown selector */}
            {isMobile ? (
              <div style={{ marginBottom: "16px" }}>
                <select
                  value={activeDay}
                  onChange={e => setActiveDay(Number(e.target.value))}
                  style={{
                    width: "100%", background: "#1a1a2e",
                    border: `1px solid ${days[activeDay].color}66`,
                    borderRadius: "10px", padding: "12px 16px",
                    color: days[activeDay].color, fontSize: "14px", fontWeight: "700",
                    cursor: "pointer", appearance: "none",
                    backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 12 12'%3E%3Cpath fill='%23ffffff66' d='M6 8L1 3h10z'/%3E%3C/svg%3E")`,
                    backgroundRepeat: "no-repeat", backgroundPosition: "right 14px center",
                    paddingRight: "36px",
                  }}
                >
                  {days.map((day, i) => (
                    <option key={i} value={i} style={{ background: "#1a1a2e", color: "#fff" }}>
                      {day.label} — {day.date} · {day.title}
                    </option>
                  ))}
                </select>
                <div style={{ display: "flex", justifyContent: "space-between", marginTop: "8px", gap: "8px" }}>
                  <button
                    onClick={() => setActiveDay(d => Math.max(0, d - 1))}
                    disabled={activeDay === 0}
                    style={{
                      flex: 1, padding: "10px", borderRadius: "8px",
                      background: activeDay === 0 ? "rgba(255,255,255,0.04)" : "rgba(255,255,255,0.08)",
                      border: "1px solid rgba(255,255,255,0.1)", color: activeDay === 0 ? "rgba(255,255,255,0.2)" : "#fff",
                      cursor: activeDay === 0 ? "default" : "pointer", fontSize: "14px",
                    }}
                  >← Prev</button>
                  <div style={{ display: "flex", gap: "4px", alignItems: "center" }}>
                    {days.map((_, i) => (
                      <div key={i} onClick={() => setActiveDay(i)} style={{
                        width: i === activeDay ? "20px" : "6px", height: "6px",
                        borderRadius: "3px", cursor: "pointer", transition: "all 0.3s",
                        background: i === activeDay ? days[activeDay].color : "rgba(255,255,255,0.2)",
                      }} />
                    ))}
                  </div>
                  <button
                    onClick={() => setActiveDay(d => Math.min(days.length - 1, d + 1))}
                    disabled={activeDay === days.length - 1}
                    style={{
                      flex: 1, padding: "10px", borderRadius: "8px",
                      background: activeDay === days.length - 1 ? "rgba(255,255,255,0.04)" : `${days[activeDay].color}33`,
                      border: `1px solid ${activeDay === days.length - 1 ? "rgba(255,255,255,0.1)" : days[activeDay].color + "66"}`,
                      color: activeDay === days.length - 1 ? "rgba(255,255,255,0.2)" : days[activeDay].color,
                      cursor: activeDay === days.length - 1 ? "default" : "pointer", fontSize: "14px", fontWeight: "600",
                    }}
                  >Next →</button>
                </div>
                <div style={{ textAlign: "center", fontSize: "11px", color: "rgba(255,255,255,0.25)", marginTop: "6px" }}>
                  ← swipe left/right to change day →
                </div>
              </div>
            ) : (
              /* Desktop: pill tabs */
              <div style={{ display: "flex", gap: "8px", marginBottom: "20px", overflowX: "auto", paddingBottom: "8px" }}>
                {days.map((day, i) => (
                  <button key={i} onClick={() => setActiveDay(i)} style={{
                    flexShrink: 0, background: activeDay === i ? `${day.color}22` : "rgba(255,255,255,0.04)",
                    border: `1px solid ${activeDay === i ? day.color : "rgba(255,255,255,0.08)"}`,
                    borderRadius: "10px", padding: "10px 14px", cursor: "pointer",
                    color: activeDay === i ? day.color : "rgba(255,255,255,0.5)",
                    textAlign: "center", minWidth: "78px", transition: "all 0.2s",
                  }}>
                    <div style={{ fontSize: "10px", fontWeight: "700", letterSpacing: "1px", marginBottom: "4px" }}>{day.label}</div>
                    <div style={{ fontSize: "12px" }}>{day.date.split("(")[0].trim()}</div>
                  </button>
                ))}
              </div>
            )}

            <div
              style={{ background: "rgba(255,255,255,0.03)", borderRadius: "14px", border: `1px solid ${days[activeDay].color}33`, overflow: "hidden" }}
              onTouchStart={handleTouchStart}
              onTouchEnd={handleTouchEnd}
            >
              <div style={{ padding: "20px 24px", borderBottom: `1px solid ${days[activeDay].color}22`, background: `linear-gradient(90deg, ${days[activeDay].color}15, transparent)` }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "8px" }}>
                  <div>
                    <div style={{ fontSize: "11px", letterSpacing: "3px", color: days[activeDay].color, fontWeight: "700" }}>{days[activeDay].vibe}</div>
                    <h2 style={{ margin: "4px 0 0", fontSize: "20px", fontWeight: "800" }}>{days[activeDay].title}</h2>
                  </div>
                  <span style={{ fontSize: "12px", color: "rgba(255,255,255,0.4)", background: "rgba(255,255,255,0.06)", padding: "4px 12px", borderRadius: "8px" }}>📍 {days[activeDay].location}</span>
                </div>
              </div>

              <div style={{ padding: "16px" }}>
                {days[activeDay].items.map((item, j) => (
                  <div key={j} style={{
                    display: "flex", gap: "14px", padding: "14px",
                    borderRadius: "10px", marginBottom: "8px",
                    background: `${typeColors[item.type]}08`,
                    border: `1px solid ${typeColors[item.type]}22`,
                  }}>
                    <span style={{ fontSize: "20px", flexShrink: 0, marginTop: "2px" }}>{item.icon}</span>
                    <div style={{ flex: 1 }}>
                      <div style={{ display: "flex", gap: "8px", alignItems: "center", flexWrap: "wrap", marginBottom: "6px" }}>
                        <span style={{ fontSize: "11px", background: `${typeColors[item.type]}33`, color: typeColors[item.type], padding: "2px 8px", borderRadius: "6px", fontWeight: "700", letterSpacing: "0.5px" }}>
                          {typeLabels[item.type]}
                        </span>
                        <span style={{ fontSize: "12px", color: "rgba(255,255,255,0.4)" }}>{item.time}</span>
                        <span style={{ fontWeight: "700", fontSize: "14px" }}>{item.activity}</span>
                      </div>
                      <p style={{ margin: 0, fontSize: "12px", color: "rgba(255,255,255,0.55)", lineHeight: "1.6" }}>{item.detail}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {!isMobile && (
            <div style={{ display: "flex", justifyContent: "space-between", marginTop: "14px" }}>
              <button onClick={() => setActiveDay(Math.max(0, activeDay - 1))} disabled={activeDay === 0} style={{
                background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.1)",
                borderRadius: "8px", padding: "10px 20px", color: activeDay === 0 ? "rgba(255,255,255,0.2)" : "#fff",
                cursor: activeDay === 0 ? "default" : "pointer", fontSize: "13px"
              }}>← Prev</button>
              <button onClick={() => setActiveDay(Math.min(days.length - 1, activeDay + 1))} disabled={activeDay === days.length - 1} style={{
                background: activeDay === days.length - 1 ? "rgba(255,255,255,0.06)" : "linear-gradient(90deg, #FF4081, #FF9800)",
                border: "none", borderRadius: "8px", padding: "10px 20px",
                color: activeDay === days.length - 1 ? "rgba(255,255,255,0.2)" : "#fff",
                cursor: activeDay === days.length - 1 ? "default" : "pointer", fontSize: "13px", fontWeight: "600"
              }}>Next →</button>
            </div>
            )}
          </div>
        )}

        {/* DISPENSARIES */}
        {activeTab === "smoke" && (
          <div>
            <div style={{ background: "rgba(76,175,80,0.1)", border: "1px solid rgba(76,175,80,0.3)", borderRadius: "12px", padding: "16px 18px", marginBottom: "24px" }}>
              <h3 style={{ margin: "0 0 6px", color: "#81C784" }}>🌿 Cannabis is Legal in Thailand</h3>
              <p style={{ margin: 0, fontSize: "13px", color: "rgba(255,255,255,0.7)", lineHeight: "1.6" }}>
                Thailand decriminalized cannabis in 2022. Hundreds of licensed dispensaries operate openly in Pattaya and Bangkok. You can buy, smoke in lounges, and carry for personal use. <strong style={{ color: "#FF5252" }}>NEVER take it outside Thailand.</strong> Crossing borders = serious criminal offense.
              </p>
            </div>

            {["Pattaya", "Bangkok"].map(city => (
              <div key={city} style={{ marginBottom: "28px" }}>
                <h2 style={{ fontSize: "18px", marginBottom: "14px", color: city === "Pattaya" ? "#00E5FF" : "#FF4081" }}>
                  📍 {city}
                </h2>
                <div style={{ display: "grid", gap: "12px" }}>
                  {dispensaries.filter(d => d.city === city).map((d, i) => (
                    <div key={i} style={{ background: "rgba(76,175,80,0.07)", border: "1px solid rgba(76,175,80,0.2)", borderRadius: "12px", padding: "16px" }}>
                      <div style={{ display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: "8px", marginBottom: "8px" }}>
                        <div>
                          <div style={{ fontWeight: "700", fontSize: "16px" }}>{d.name}</div>
                          <div style={{ fontSize: "12px", color: "rgba(255,255,255,0.45)", marginTop: "2px" }}>📍 {d.area}</div>
                        </div>
                        <div style={{ color: "#81C784", fontWeight: "700", fontSize: "14px", textAlign: "right" }}>
                          {d.price}
                        </div>
                      </div>
                      <p style={{ margin: 0, fontSize: "13px", color: "rgba(255,255,255,0.6)" }}>💬 {d.vibe}</p>
                    </div>
                  ))}
                </div>
              </div>
            ))}

            <div style={{ background: "rgba(255,82,82,0.08)", border: "1px solid rgba(255,82,82,0.25)", borderRadius: "12px", padding: "16px" }}>
              <h3 style={{ margin: "0 0 8px", color: "#FF5252", fontSize: "15px" }}>⚠️ Rules to Follow</h3>
              <div style={{ display: "grid", gap: "6px" }}>
                {[
                  "Only smoke in licensed dispensary lounges or private spaces (hotel room, villa)",
                  "Don't smoke on the street, in restaurants, near temples or public spaces",
                  "Absolutely DO NOT carry it to the airport or attempt to take it home",
                  "Don't buy from street dealers — go to licensed shops only",
                  "Driving after consumption is illegal and dangerous",
                ].map((rule, i) => (
                  <div key={i} style={{ fontSize: "13px", color: "rgba(255,255,255,0.65)", display: "flex", gap: "8px" }}>
                    <span style={{ color: "#FF5252", flexShrink: 0 }}>✗</span> {rule}
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* CLUBS & BARS */}
        {activeTab === "clubs" && (
          <div>
            <div style={{ display: "flex", gap: "8px", marginBottom: "20px", flexWrap: "wrap" }}>
              {["All", "Pattaya", "Bangkok"].map(f => (
                <button key={f} onClick={() => setClubFilter(f)} style={{
                  background: clubFilter === f ? "rgba(255,64,129,0.25)" : "rgba(255,255,255,0.05)",
                  border: `1px solid ${clubFilter === f ? "#FF4081" : "rgba(255,255,255,0.1)"}`,
                  borderRadius: "20px", padding: "7px 18px",
                  color: clubFilter === f ? "#FF4081" : "rgba(255,255,255,0.5)",
                  cursor: "pointer", fontSize: "13px", fontWeight: "600"
                }}>{f}</button>
              ))}
            </div>

            <div style={{ display: "grid", gap: "12px" }}>
              {clubs.filter(c => clubFilter === "All" || c.city === clubFilter).map((club, i) => (
                <div key={i} style={{
                  background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)",
                  borderRadius: "12px", padding: "16px",
                  borderLeft: `3px solid ${club.city === "Pattaya" ? "#00E5FF" : "#FF4081"}`
                }}>
                  <div style={{ display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: "8px" }}>
                    <div>
                      <div style={{ fontWeight: "700", fontSize: "16px" }}>{club.name}</div>
                      <div style={{ display: "flex", gap: "8px", marginTop: "5px", flexWrap: "wrap" }}>
                        <span style={{ fontSize: "11px", background: `${club.city === "Pattaya" ? "#00E5FF" : "#FF4081"}22`, color: club.city === "Pattaya" ? "#00E5FF" : "#FF4081", padding: "2px 8px", borderRadius: "6px" }}>{club.city}</span>
                        <span style={{ fontSize: "11px", background: "rgba(255,255,255,0.06)", color: "rgba(255,255,255,0.5)", padding: "2px 8px", borderRadius: "6px" }}>📍 {club.area}</span>
                        <span style={{ fontSize: "11px", background: "rgba(255,152,0,0.15)", color: "#FFB74D", padding: "2px 8px", borderRadius: "6px" }}>🎵 {club.genre}</span>
                      </div>
                    </div>
                    <div style={{ textAlign: "right" }}>
                      <div style={{ color: "#FF9800", fontWeight: "700", fontSize: "13px" }}>Cover: {club.cover}</div>
                    </div>
                  </div>
                  <p style={{ margin: "10px 0 0", fontSize: "13px", color: "rgba(255,255,255,0.55)" }}>💬 {club.vibe}</p>
                </div>
              ))}
            </div>

            <div style={{ marginTop: "24px", background: "rgba(255,152,0,0.08)", border: "1px solid rgba(255,152,0,0.2)", borderRadius: "12px", padding: "16px" }}>
              <h3 style={{ margin: "0 0 8px", color: "#FFB74D", fontSize: "15px" }}>🍺 Drink Pricing Guide</h3>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))", gap: "8px" }}>
                {[
                  { item: "Chang / Leo Beer", price: "60–100 THB" },
                  { item: "Cocktail (bar)", price: "150–250 THB" },
                  { item: "Bucket cocktail", price: "150–200 THB" },
                  { item: "Club drink included", price: "100–150 THB" },
                  { item: "Bottle of whisky", price: "1,000–2,500 THB" },
                  { item: "Red Bull (Thailand)", price: "30–50 THB" },
                ].map((d, i) => (
                  <div key={i} style={{ display: "flex", justifyContent: "space-between", fontSize: "13px", background: "rgba(255,255,255,0.04)", padding: "8px 12px", borderRadius: "8px" }}>
                    <span style={{ color: "rgba(255,255,255,0.7)" }}>{d.item}</span>
                    <span style={{ color: "#FFB74D", fontWeight: "600" }}>{d.price}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* BUDGET */}
        {activeTab === "budget" && (
          <div>
            <div style={{ textAlign: "center", background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.08)", borderRadius: "16px", padding: "24px", marginBottom: "24px" }}>
              <div style={{ fontSize: "13px", color: "rgba(255,255,255,0.4)", marginBottom: "4px", letterSpacing: "2px" }}>TOTAL ESTIMATE PER PERSON</div>
              <div style={{ fontSize: "44px", fontWeight: "900", background: "linear-gradient(90deg, #FF4081, #FF9800)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
                ₹42,000 – 53,000
              </div>
              <div style={{ fontSize: "14px", color: "rgba(255,255,255,0.4)", marginTop: "6px" }}>Within your ₹50k target on budget settings · Go max for ₹53k ✅</div>
            </div>

            <div style={{ display: "grid", gap: "8px", marginBottom: "24px" }}>
              {budget.map((item, i) => (
                <div key={i} style={{
                  background: "rgba(255,255,255,0.04)", border: `1px solid ${item.color}22`,
                  borderRadius: "10px", padding: "14px 18px",
                  display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "8px"
                }}>
                  <div>
                    <div style={{ fontWeight: "600", fontSize: "14px" }}>{item.category}</div>
                  </div>
                  <div style={{ color: item.color, fontWeight: "700", fontSize: "15px" }}>{item.perPerson}</div>
                </div>
              ))}
            </div>

            <div style={{ background: "rgba(33,150,243,0.08)", border: "1px solid rgba(33,150,243,0.2)", borderRadius: "12px", padding: "16px" }}>
              <h3 style={{ margin: "0 0 10px", color: "#64B5F6", fontSize: "15px" }}>💱 Money Tips</h3>
              <div style={{ display: "grid", gap: "6px" }}>
                {[
                  "1 THB ≈ ₹2.50. Carry ~25,000–30,000 THB as cash for 5 days",
                  "Exchange at SuperRich Thailand (Bangkok) or Vasu Exchange — best rates. Avoid airport counters",
                  "Use Niyo Global or Wise card for card payments — zero forex markup",
                  "Thai ATMs charge ~180–220 THB per withdrawal — withdraw big amounts each time",
                  "Group tip: pool cash for villa, van, group activities to keep accounting simple",
                ].map((tip, i) => (
                  <div key={i} style={{ fontSize: "13px", color: "rgba(255,255,255,0.65)", display: "flex", gap: "8px" }}>
                    <span style={{ color: "#64B5F6", flexShrink: 0 }}>→</span> {tip}
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* TIPS */}
        {activeTab === "tips" && (
          <div style={{ display: "grid", gap: "12px" }}>
            {[
              { emoji: "🛂", title: "Visa for Indians", color: "#00E5FF", content: "India gets 30-day visa-on-arrival at DMK. Fill arrival card on the plane. Carry 10,000 THB per person as proof of funds. No pre-approval needed. Takes 20–40 mins at immigration." },
              { emoji: "📱", title: "Must-Have Apps", color: "#FF9800", content: "Grab (rides + food delivery), Google Maps (download Thailand offline map), XE Currency, Agoda or Booking.com, WhatsApp for group coordination. Get AIS SIM at the airport — ₹500 for 8 days unlimited." },
              { emoji: "🚐", title: "Getting Around Pattaya", color: "#4CAF50", content: "Songthaew (shared pickup trucks) = 10 THB flat anywhere on the route. Grab works in Pattaya too. Never get in a tuk-tuk without agreeing price first — they WILL scam you otherwise." },
              { emoji: "🚇", title: "Getting Around Bangkok", color: "#9C27B0", content: "BTS Skytrain is your best friend — fast, cheap, AC. Get a Rabbit Card (reloadable). Grab for late nights when BTS stops. Airport Rail Link from Phaya Thai station = 45 THB to BKK Airport, ~30 mins." },
              { emoji: "🌡️", title: "April Heat — Prepare", color: "#FF5252", content: "35–40°C in April. Peak Thai summer. Pack light cotton clothes, sunscreen SPF50+, hats. Stay hydrated — get electrolyte sachets from 7-Eleven (everywhere). Evenings are way more comfortable." },
              { emoji: "⚠️", title: "Safety for Your Group", color: "#FF4081", content: "Buddy system at night — no one goes alone. Don't leave drinks unattended. Keep a group member relatively sober to navigate home. Keep hotel card in pocket (has your address). Emergency: 191 (Police), 1669 (Medical)." },
              { emoji: "💊", title: "Stay Healthy", color: "#81C784", content: "Don't mix substances recklessly — Thailand heat + alcohol + weed + not enough water is a bad combo. Eat something before heavy nights. 7-Eleven has amazing food 24/7 — Pad Krapow, instant noodles, fresh rolls." },
              { emoji: "🙏", title: "Quick Cultural Rules", color: "#FFB74D", content: "Remove shoes at temples. Cover shoulders+knees at Grand Palace. Never disrespect the Thai Royal Family (serious criminal offense). Wai gesture (palms together) for greetings — Thais love it from tourists." },
            ].map((tip, i) => (
              <div key={i} style={{
                background: `${tip.color}08`, border: `1px solid ${tip.color}25`,
                borderRadius: "12px", padding: "16px 18px"
              }}>
                <div style={{ display: "flex", gap: "12px" }}>
                  <span style={{ fontSize: "22px", flexShrink: 0 }}>{tip.emoji}</span>
                  <div>
                    <h3 style={{ margin: "0 0 6px", fontSize: "14px", color: tip.color, fontWeight: "700" }}>{tip.title}</h3>
                    <p style={{ margin: 0, fontSize: "13px", color: "rgba(255,255,255,0.6)", lineHeight: "1.6" }}>{tip.content}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
