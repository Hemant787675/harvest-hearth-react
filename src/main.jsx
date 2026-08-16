import React, { useEffect, useState } from "react";
import { createRoot } from "react-dom/client";
import "./styles.css";

const menu = {
  Starters: [
    ["Heirloom Tomato Gazpacho", "roasted garlic croutons, basil oil, microgreens", "$14"],
    ["Burrata & Stone Fruit", "grilled peaches, arugula, aged balsamic, toasted hazelnuts", "$18"],
    ["Farm Egg Tartine", "sourdough, whipped ricotta, pickled shallots, herb salad", "$16"],
    ["Spring Pea Soup", "mint crème fraîche, pea shoots, lemon zest", "$13"]
  ],
  Mains: [
    ["Pan-Seared Trout", "asparagus, fingerling potatoes, brown butter, capers", "$32"],
    ["Grass-Fed Ribeye", "roasted root vegetables, bone marrow jus, chimichurri", "$42"],
    ["Wild Mushroom Risotto", "porcini, chanterelle, truffle oil, aged parmesan", "$28"],
    ["Heritage Pork Chop", "braised greens, apple mostarda, sweet potato purée", "$36"]
  ],
  Desserts: [
    ["Lavender Crème Brûlée", "shortbread cookie, fresh berries", "$14"],
    ["Seasonal Fruit Galette", "vanilla bean ice cream, honey drizzle", "$15"],
    ["Dark Chocolate Torte", "raspberry coulis, whipped cream, edible flowers", "$16"]
  ]
};

const farms = [
  ["Sunnyside Organic Farm", "8 miles away", "Heirloom tomatoes, leafy greens, herbs", "https://images.unsplash.com/photo-1501004318641-b39e6451bec6?auto=format&fit=crop&w=900&q=85"],
  ["Blue Ridge Creamery", "22 miles away", "Artisan cheeses, fresh butter, crème fraîche", "https://images.unsplash.com/photo-1527156231393-7023794f363c?auto=format&fit=crop&w=900&q=85"],
  ["Willow Creek Ranch", "15 miles away", "Grass-fed beef, heritage pork, free-range eggs", "https://images.unsplash.com/photo-1500595046743-cd271d694d30?auto=format&fit=crop&w=900&q=85"]
];

const gallery = [
  "https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=1200&q=85",
  "https://images.unsplash.com/photo-1552566626-52f8b828add9?auto=format&fit=crop&w=1200&q=85",
  "https://images.unsplash.com/photo-1515003197210-e0cd71810b5f?auto=format&fit=crop&w=1200&q=85",
  "https://images.unsplash.com/photo-1514933651103-005eec06c04b?auto=format&fit=crop&w=1200&q=85",
  "https://images.unsplash.com/photo-1464226184884-fa280b87c399?auto=format&fit=crop&w=1200&q=85",
  "https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&w=1200&q=85"
];

function App() {
  const [tab, setTab] = useState("Starters");
  const [mobileOpen, setMobileOpen] = useState(false);
  const [lightbox, setLightbox] = useState(null);
  const [review, setReview] = useState(0);
  const reviews = [
    ["“The best meal I've had in years. You can taste the care in every bite.”", "Sarah M.", "Google Reviews"],
    ["“We drove two hours for the farm dinner and it was worth every mile. Extraordinary.”", "James & Lina T.", "Yelp"],
    ["“The mushroom risotto changed my life. I'm not exaggerating.”", "Devon R.", "OpenTable"]
  ];

  useEffect(() => {
    const id = setInterval(() => setReview(v => (v + 1) % reviews.length), 6000);
    return () => clearInterval(id);
  }, []);

  const scrollTo = (id) => {
    setMobileOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="site">
      <header className="nav">
        <button className="logo" onClick={() => scrollTo("top")}>
          <span className="wheat">⌁</span> HARVEST <i>&</i> HEARTH
        </button>
        <nav className={mobileOpen ? "open" : ""}>
          <button onClick={() => scrollTo("menu")}>Menu</button>
          <button onClick={() => scrollTo("farms")}>Our Farms</button>
          <button onClick={() => scrollTo("story")}>Our Story</button>
          <button onClick={() => scrollTo("events")}>Events</button>
          <button className="nav-cta" onClick={() => scrollTo("reserve")}>Reserve</button>
        </nav>
        <button className="hamb" onClick={() => setMobileOpen(v => !v)} aria-label="Open menu">☰</button>
      </header>

      <main id="top">
        <section className="hero">
          <div className="hero-image" />
          <div className="hero-shade" />
          <div className="hero-content">
            <div className="eyebrow">FARM · TABLE · SEASON</div>
            <div className="vine">⌁</div>
            <h1>Harvest<br /><em>& Hearth</em></h1>
            <p>From Our Farms to Your Fork</p>
            <div className="actions">
              <button className="primary" onClick={() => scrollTo("menu")}>View Today's Menu <span>↗</span></button>
              <button className="outline" onClick={() => scrollTo("reserve")}>Reserve a Table</button>
            </div>
          </div>
          <button className="scroll" onClick={() => scrollTo("philosophy")}>SCROLL <span>↓</span></button>
        </section>

        <section id="philosophy" className="philosophy section">
          <div className="leaf-art">❧</div>
          <div className="kicker">OUR PHILOSOPHY</div>
          <h2>Rooted in the Land,<br /><em>Served with Love</em></h2>
          <p>Every dish at Harvest & Hearth begins with a conversation — with the soil, the season, and the farmers who nurture our ingredients. We source 90% of our produce from farms within 30 miles, ensuring peak freshness and supporting our local food community. Our chefs craft each plate to honor the ingredient first, letting nature lead the way.</p>
          <div className="divider"><span>✦</span></div>
        </section>

        <section id="menu" className="menu section">
          <div className="section-head">
            <div><div className="kicker">02 / SEASONAL MENU</div><h2>What's Growing Now</h2></div>
            <p>Spring 2026 Menu</p>
          </div>
          <div className="tabs">
            {Object.keys(menu).map(t => <button key={t} className={tab === t ? "active" : ""} onClick={() => setTab(t)}>{t}</button>)}
          </div>
          <div className="menu-list">
            {menu[tab].map(([name, desc, price]) => (
              <article className="dish" key={name}>
                <div><h3>{name}</h3><p>{desc}</p></div><strong>{price}</strong>
              </article>
            ))}
          </div>
          <button className="text-link">View Full Menu <span>↗</span></button>
        </section>

        <section id="farms" className="farms section paper">
          <div className="center-head">
            <div className="kicker">03 / FARM FAMILY</div>
            <h2>Our Farm Family</h2>
            <p>We're proud to work with these local growers and producers.</p>
          </div>
          <div className="farm-grid">
            {farms.map(([name, distance, products, img]) => (
              <article className="farm-card" key={name}>
                <img src={img} alt={name} />
                <div className="farm-body">
                  <span className="badge">{distance}</span>
                  <h3>{name}</h3>
                  <p>{products}</p>
                  <button className="text-link">Learn More ↗</button>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="story" className="story section">
          <img className="chef-photo" src="https://images.unsplash.com/photo-1577219491135-ce391730fb2c?auto=format&fit=crop&w=1200&q=85" alt="Chef in the kitchen" />
          <div className="story-copy">
            <div className="kicker">04 / THE KITCHEN</div>
            <h2>Meet Chef<br /><em>Elara Voss</em></h2>
            <p>With 15 years of experience in kitchens from Lyon to Portland, Chef Elara brings a deep respect for seasonal cooking and traditional techniques. She joined Harvest & Hearth in 2022 with a mission: let the ingredients speak for themselves. Her menus change weekly based on what arrives from the farms — no two visits are ever quite the same.</p>
            <blockquote>“I don't write menus. The farms write them for me.”</blockquote>
            <div className="credentials"><span>James Beard Semifinalist 2025</span><span>Farm-to-Table Chef of the Year</span></div>
          </div>
        </section>

        <section className="gallery section">
          <div className="section-head"><div><div className="kicker">05 / MOMENTS</div><h2>A Taste of the Table</h2></div><p>Good food deserves a beautiful setting.</p></div>
          <div className="gallery-grid">
            {gallery.map((img, i) => <button className={"gallery-item g" + i} key={img} onClick={() => setLightbox(i)}><img src={img} alt="" /><span>+</span></button>)}
          </div>
        </section>

        <section id="events" className="events section">
          <div className="event-card dark-card">
            <div className="kicker">FARM DINNERS</div>
            <h2>Under the<br /><em>Open Sky</em></h2>
            <p>Join us for monthly farm dinners at our partner farms. A 5-course meal served under the stars, featuring ingredients harvested that afternoon.</p>
            <div className="event-meta">NEXT EVENT · APRIL 18, 2026<br /><b>$125 PER PERSON · WINE PAIRING INCLUDED</b></div>
            <button className="primary">Reserve Your Spot ↗</button>
          </div>
          <div className="event-card">
            <div className="kicker">PRIVATE DINING</div>
            <h2>Gather<br /><em>Together</em></h2>
            <p>Host your next celebration in our private dining room, seating up to 24 guests. Custom menus crafted by Chef Elara for your event.</p>
            <div className="event-meta">AVAILABLE TUESDAY–SUNDAY EVENINGS</div>
            <button className="outline dark-outline">Inquire Now ↗</button>
          </div>
        </section>

        <section className="reviews section">
          <div className="quote-mark">“</div>
          <div className="review">{reviews[review][0]}</div>
          <div className="reviewer">{reviews[review][1]} · {reviews[review][2]} · <span>★★★★★</span></div>
          <div className="dots">{reviews.map((_, i) => <button key={i} className={i === review ? "active" : ""} onClick={() => setReview(i)} />)}</div>
        </section>

        <section id="reserve" className="reserve section">
          <div className="center-head">
            <div className="kicker">06 / RESERVATIONS</div>
            <h2>Reserve Your Table</h2>
            <p>For parties larger than 12, please contact us directly.</p>
          </div>
          <form onSubmit={(e) => { e.preventDefault(); alert("Reservation request received — thank you!"); }}>
            <label>Date<input type="date" required /></label>
            <label>Time<select required><option value="">Select</option>{Array.from({length:10},(_,i)=>`${5+Math.floor(i/2)}:${i%2?'30':'00'} PM`).map(x=><option key={x}>{x}</option>)}</select></label>
            <label>Party Size<select required><option value="">Select</option>{Array.from({length:12},(_,i)=>i+1).map(x=><option key={x}>{x} {x===1?"Guest":"Guests"}</option>)}</select></label>
            <label>Name<input placeholder="Your name" required /></label>
            <label>Email<input type="email" placeholder="you@example.com" required /></label>
            <label>Phone<input placeholder="(555) 482-7700" /></label>
            <label className="full">Special Requests<textarea placeholder="Anything we should know? (optional)" /></label>
            <button className="primary full" type="submit">Book Now <span>↗</span></button>
          </form>
          <div className="call">Or call us at <b>(555) 482-7700</b></div>
        </section>

        <section className="location section">
          <div className="map"><div className="map-pin">✦</div><div className="map-label">HARVEST & HEARTH</div></div>
          <div className="location-copy">
            <div className="kicker">07 / FIND US</div>
            <h2>Visit Us</h2>
            <p><b>412 Elm Street</b><br />Ashford Valley, OR 97520</p>
            <div className="hours"><b>HOURS</b><p>Tuesday – Thursday: 5:00 PM – 9:30 PM<br />Friday – Saturday: 5:00 PM – 10:30 PM<br />Sunday Brunch: 10:00 AM – 2:00 PM<br />Monday: Closed</p></div>
            <p><b>(555) 482-7700</b><br />hello@harvestandhearth.com</p>
            <small>Free lot behind the building, street parking available.</small>
          </div>
        </section>

        <section className="newsletter">
          <div><div className="kicker">STAY IN SEASON</div><h2>Fresh from our table<br /><em>to your inbox.</em></h2></div>
          <form onSubmit={e => { e.preventDefault(); alert("You're on the list!"); }}><input type="email" required placeholder="Your email address" /><button className="primary">Subscribe ↗</button><small>One email per week. Unsubscribe anytime.</small></form>
        </section>
      </main>

      <footer>
        <div className="footer-brand"><span className="wheat">⌁</span> HARVEST & HEARTH <small>From Our Farms to Your Fork</small></div>
        <div className="footer-links"><button onClick={() => scrollTo("menu")}>Menu</button><button onClick={() => scrollTo("reserve")}>Reservations</button><button onClick={() => scrollTo("farms")}>Farm Partners</button><button onClick={() => scrollTo("story")}>About</button></div>
        <div className="copyright">© 2026 Harvest & Hearth · Proudly serving Ashford Valley since 2018.</div>
      </footer>

      <button className="mobile-reserve" onClick={() => scrollTo("reserve")}>Reserve a Table ↗</button>

      {lightbox !== null && (
        <div className="lightbox" onClick={() => setLightbox(null)}>
          <button className="close" onClick={() => setLightbox(null)}>×</button>
          <button className="prev" onClick={e => {e.stopPropagation(); setLightbox((lightbox - 1 + gallery.length) % gallery.length)}}>‹</button>
          <img src={gallery[lightbox]} alt="" />
          <button className="next" onClick={e => {e.stopPropagation(); setLightbox((lightbox + 1) % gallery.length)}}>›</button>
        </div>
      )}
    </div>
  );
}

createRoot(document.getElementById("root")).render(<App />);
