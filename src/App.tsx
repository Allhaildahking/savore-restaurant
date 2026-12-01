import { useEffect, useRef, useState } from "react";
import type { FormEvent } from "react";
import { ArrowDown, ArrowRight, ArrowUpRight, Menu, X, Check } from "lucide-react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const dishes = [
  { number: "01", name: "The Embered Plate", detail: "Charred seasonal vegetables · smoked herb oil", price: "₦18,500", image: "https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=720&q=72", tag: "A house favourite", category: "Mains" },
  { number: "02", name: "Slow Sunday", detail: "Tender short rib · pomme purée · red wine jus", price: "₦26,000", image: "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=1000&q=85", tag: "Chef's selection", category: "Mains" },
  { number: "03", name: "Golden Hour", detail: "Vanilla bean · warm caramel · toasted almond", price: "₦12,000", image: "https://images.unsplash.com/photo-1488477181946-6428a0291777?auto=format&fit=crop&w=1000&q=85", tag: "Something sweet", category: "Dessert" },
  { number: "04", name: "Coastal Catch", detail: "Pan-seared market fish · citrus beurre blanc · herbs", price: "₦24,500", image: "https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?auto=format&fit=crop&w=1000&q=85", tag: "From the coast", category: "Mains" },
  { number: "05", name: "Garden at Dusk", detail: "Heirloom tomatoes · whipped feta · basil oil", price: "₦15,000", image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=1000&q=85", tag: "Fresh & bright", category: "Starters" },
  { number: "06", name: "Midnight Indulgence", detail: "Dark chocolate crémeux · sea salt · olive oil", price: "₦13,500", image: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=1000&q=85", tag: "A sweet finish", category: "Dessert" },
];

function App() {
  const root = useRef<HTMLDivElement>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [menuCategory, setMenuCategory] = useState("All");
  const [submitted, setSubmitted] = useState(false);
  const [booking, setBooking] = useState({ name: "", email: "", date: "", time: "19:00", guests: "2", notes: "" });

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ctx = gsap.context(() => {
      const intro = gsap.timeline({ defaults: { ease: "power3.out" } });
      intro.from(".nav", { y: -24, opacity: 0, duration: 0.8 })
        .from(".hero-kicker, .hero-title, .hero-copy, .hero-actions", { y: 32, opacity: 0, duration: 0.9, stagger: 0.12 }, "-=0.35")
        .from(".hero-image-wrap", { clipPath: "inset(12% 12% 12% 12%)", scale: 1.08, duration: 1.35 }, "-=0.9");
      gsap.utils.toArray<HTMLElement>(".reveal").forEach((element) => {
        gsap.from(element, { y: 20, opacity: 0, duration: 0.5, ease: "power2.out", scrollTrigger: { trigger: element, start: "top 90%", once: true } });
      });
      gsap.utils.toArray<HTMLElement>(".dish-card").forEach((element) => {
        gsap.from(element, { y: 22, opacity: 0, duration: 0.45, ease: "power2.out", scrollTrigger: { trigger: element, start: "top 92%", once: true } });
      });

      if (window.matchMedia("(min-width: 1024px)").matches) {
        const deconstruct = gsap.timeline({
          scrollTrigger: {
            trigger: ".deconstruct-section",
            start: "top top",
            end: "+=115%",
            scrub: 0.8,
            pin: true,
            anticipatePin: 1,
          },
        });
        deconstruct
          .to(".plate-piece--tl", { x: -92, y: -72, rotation: -9, duration: 1 }, 0)
          .to(".plate-piece--tr", { x: 92, y: -72, rotation: 9, duration: 1 }, 0)
          .to(".plate-piece--bl", { x: -92, y: 72, rotation: 7, duration: 1 }, 0)
          .to(".plate-piece--br", { x: 92, y: 72, rotation: -7, duration: 1 }, 0)
          .to(".ingredient-note", { opacity: 1, y: 0, stagger: 0.12, duration: 0.45 }, 0.25)
          .to(".deconstruct-caption", { opacity: 0, y: -12, duration: 0.25 }, 0.1);
      }
    }, root);
    return () => ctx.revert();
  }, []);

  const closeMenu = () => setMenuOpen(false);
  const now = new Date();
  const minBookingDate = [now.getFullYear(), String(now.getMonth() + 1).padStart(2, "0"), String(now.getDate()).padStart(2, "0")].join("-");
  const updateBooking = (field: keyof typeof booking, value: string) => {
    setBooking((current) => ({ ...current, [field]: value }));
    setSubmitted(false);
  };
  const handleBooking = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitted(true);
  };

  return (
    <div ref={root} className="site-shell">
      <div className="announcement"><span>THE ART OF EXCEPTIONAL HOSPITALITY</span><span className="announcement-right">LAGOS · NIGERIA</span></div>
      <header className="nav">
        <a className="brand-lockup" href="#top" aria-label="Savore dining house home"><span className="brand-symbol" aria-hidden="true"><svg viewBox="0 0 44 44"><path d="M22 4.5c9.7 0 17.5 7.8 17.5 17.5S31.7 39.5 22 39.5 4.5 31.7 4.5 22 12.3 4.5 22 4.5Z" /><path d="M29.5 13.5c-7.8.8-13.4 5.5-15.2 13.8 7.7-.4 13.4-5.3 15.2-13.8Z" /><path d="M14.3 29.1c4.1-5.3 8.6-9.1 14.6-13.5" /></svg></span><span className="brand-type"><span className="wordmark">savore<span>.</span></span><small>DINING HOUSE</small></span></a>
        <nav className={menuOpen ? "nav-links open" : "nav-links"} aria-label="Main navigation">
          <a href="#story" onClick={closeMenu}>Our story</a><a href="#menu" onClick={closeMenu}>The menu</a><a href="#experience" onClick={closeMenu}>The experience</a>
          <a className="mobile-book" href="#reserve" onClick={closeMenu}>Book a table <ArrowUpRight size={15} /></a>
        </nav>
        <a className="nav-book" href="#reserve">Reserve a table <ArrowUpRight size={15} /></a>
        <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label={menuOpen ? "Close menu" : "Open menu"} aria-expanded={menuOpen}>{menuOpen ? <X /> : <Menu />}</button>
      </header>

      <main id="top">
        <section className="hero">
          <div className="hero-content">
            <p className="eyebrow hero-kicker"><span className="eyebrow-line" /> GOOD FOOD. GOOD COMPANY. GREAT STORIES.</p>
            <h1 className="hero-title">An address for<br /><em>distinguished</em> occasions.</h1>
            <p className="hero-copy">A private world of considered cuisine, impeccable service and gracious evenings. Welcome to a more distinguished way to dine.</p>
            <div className="hero-actions"><a className="button button-dark" href="#reserve">Request a reservation <ArrowUpRight size={16} /></a><a className="text-link" href="#story">Discover the house <ArrowRight size={15} /></a></div>
            <div className="hero-note"><span className="note-star">✳</span><span>A HOUSE FOR<br />EXCEPTIONAL OCCASIONS.</span></div>
          </div>
          <div className="hero-image-wrap"><span className="hero-side-note">A TABLE FOR EVERY STORY · LAGOS</span>
            <img className="hero-image" src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=1200&q=78" alt="Warmly lit fine dining table set for dinner" fetchPriority="high" />
            <div className="image-caption"><span>01 / 03</span><span>THE SAVORÉ DINING EXPERIENCE</span></div><div className="hero-image-stamp"><span>THE</span><strong>S</strong><span>TABLE</span></div>
          </div>
          <a className="scroll-cue" href="#story"><span>SCROLL TO EXPLORE</span><ArrowDown size={14} /></a>
        </section>

        <section className="intro-section" id="story">
          <div className="section-index reveal">01 <span>—</span> THE SAVORE STORY</div>
          <div className="intro-grid"><h2 className="intro-heading reveal">The tradition of<br /><em>fine hospitality.</em></h2><div className="intro-copy reveal"><p>Some occasions deserve more than a restaurant. SAVORÉ brings together considered cuisine, discreet service and an atmosphere shaped for meaningful gatherings.</p><p>From the first welcome to the final course, every detail is deliberate. A setting for private celebrations, important conversations and evenings remembered.</p><a href="#experience" className="underlined-link">A little more about us <ArrowUpRight size={15} /></a></div></div>
          <div className="story-image reveal"><img src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1200&q=72" alt="Intimate restaurant interior with warm lighting" loading="lazy" /><div className="story-image-label">COME AS YOU ARE. STAY A LITTLE LONGER.</div></div>
        </section>

        <section className="menu-section" id="menu">
          <div className="menu-top"><div className="section-index reveal">02 <span>—</span> FROM OUR KITCHEN</div><div className="menu-heading-row"><h2 className="section-heading reveal">The signature<br /><em>collection.</em></h2><p className="menu-intro reveal">A considered menu shaped by season, craft and the finest ingredients.</p></div></div>
          <section className="deconstruct-section" aria-label="A closer look at our signature dish">
            <div className="deconstruct-inner">
              <div className="deconstruct-copy">
                <span className="deconstruct-kicker">THE CHEF’S SIGNATURE · 01</span>
                <h3>Good food is<br /><em>never one thing.</em></h3>
                <p className="deconstruct-caption">A closer look at the layers, textures and little details behind our Embered Plate.</p>
                <div className="ingredient-notes">
                  <span className="ingredient-note"><b>01</b> CHARRED VEGETABLES</span>
                  <span className="ingredient-note"><b>02</b> SMOKED HERB OIL</span>
                  <span className="ingredient-note"><b>03</b> SEASONAL PRODUCE</span>
                  <span className="ingredient-note"><b>04</b> THE FINISHING TOUCH</span>
                </div>
              </div>
              <div className="plate-stage" role="img" aria-label="The Embered Plate, presented as a study of its ingredients">
                <div className="plate-piece plate-piece--tl" style={{ backgroundImage: `url("${dishes[0].image}")` }} />
                <div className="plate-piece plate-piece--tr" style={{ backgroundImage: `url("${dishes[0].image}")` }} />
                <div className="plate-piece plate-piece--bl" style={{ backgroundImage: `url("${dishes[0].image}")` }} />
                <div className="plate-piece plate-piece--br" style={{ backgroundImage: `url("${dishes[0].image}")` }} />
                <span className="plate-stage-index">A STUDY IN FLAVOUR</span>
              </div>
            </div>
          </section>
          <div className="menu-filters" role="group" aria-label="Filter menu by course">{["All", "Starters", "Mains", "Dessert"].map((category) => <button key={category} type="button" className={menuCategory === category ? "menu-filter active" : "menu-filter"} aria-pressed={menuCategory === category} onClick={() => setMenuCategory(category)}>{category}</button>)}</div>
          <div className="dish-grid">{dishes.filter((dish) => menuCategory === "All" || dish.category === menuCategory).map((dish) => <article className="dish-card" key={dish.number}><div className="dish-image-wrap"><img src={dish.image} alt={dish.name} loading="lazy" /><span className="dish-number">{dish.number}</span><span className="dish-category">{dish.category}</span></div><div className="dish-meta"><span>{dish.tag}</span><span>{dish.price}</span></div><h3>{dish.name}</h3><p>{dish.detail}</p></article>)}</div>
          <div className="menu-footer reveal"><span>GOOD THINGS TAKE TIME. OUR MENU CHANGES WITH THE SEASONS.</span><a href="#reserve">Plan your visit <ArrowUpRight size={15} /></a></div>
        </section>

        <section className="experience-section" id="experience">
          <div className="experience-image"><img src="https://images.unsplash.com/photo-1515003197210-e0cd7184f8b5?auto=format&fit=crop&w=1200&q=72" alt="Chef preparing a carefully plated dish" loading="lazy" /></div>
          <div className="experience-copy"><div className="section-index reveal">03 <span>—</span> THE EXPERIENCE</div><h2 className="section-heading reveal">An evening of<br /><em>quiet distinction.</em></h2><p className="reveal">From intimate dinners to distinguished gatherings, expect thoughtful menus, attentive service and an atmosphere that lets the occasion take centre stage.</p><a className="button button-light reveal" href="#reserve">Make an evening of it <ArrowUpRight size={16} /></a><span className="experience-aside">THOUGHTFULLY MADE<br />SINCERELY SERVED.</span></div>
        </section>

        <section className="quote-section"><span className="quote-mark reveal">“</span><blockquote className="reveal">For every important<br /><em>occasion.</em></blockquote><span className="quote-credit reveal">YOUR EVENING, THE SAVORE WAY</span></section>

        <section className="reserve-section" id="reserve">
          <div className="reserve-left"><div className="section-index reveal">04 <span>—</span> YOUR TABLE IS WAITING</div><h2 className="reveal">Your table<br />awaits <em>you.</em></h2></div>
          <div className="reserve-right reveal">
            <p>Share the details of your visit. Our reservations team will be pleased to help arrange your experience.</p>
            <form className="reservation-form" onSubmit={handleBooking}>
              <label>Your name<input required autoComplete="name" value={booking.name} onChange={(e) => updateBooking("name", e.target.value)} placeholder="Name for the table" /></label>
              <label>Email address<input required type="email" autoComplete="email" value={booking.email} onChange={(e) => updateBooking("email", e.target.value)} placeholder="you@example.com" /></label>
              <div className="booking-row">
                <label>Date<input required type="date" min={minBookingDate} value={booking.date} onChange={(e) => updateBooking("date", e.target.value)} /></label>
                <label>Time<select value={booking.time} onChange={(e) => updateBooking("time", e.target.value)}>{["12:00","13:00","14:00","17:00","18:00","19:00","20:00","21:00"].map((time) => <option key={time} value={time}>{time}</option>)}</select></label>
                <label>Guests<select value={booking.guests} onChange={(e) => updateBooking("guests", e.target.value)}>{["1","2","3","4","5","6","7","8"].map((n) => <option key={n} value={n}>{n}</option>)}</select></label>
              </div>
              <label>Anything we should know? <span className="optional-label">(optional)</span><textarea rows={3} value={booking.notes} onChange={(e) => updateBooking("notes", e.target.value)} placeholder="Occasion, dietary notes, seating requests..." /></label>
              <button className="button button-dark reservation-submit" type="submit">Send reservation request <ArrowUpRight size={16} /></button>
              {submitted && <div className="booking-confirmation" role="status"><Check size={17} /><span>Thanks, {booking.name}. This is a demonstration request. No reservation has been sent to a live restaurant.</span></div>}
            </form>
            <span className="reservation-hours">TUESDAY — SUNDAY · BY RESERVATION</span>
          </div>
        </section>
      </main>

      <a className="mobile-reserve-float" href="#reserve">Reserve your table <ArrowUpRight size={16} /></a><footer className="footer"><div className="footer-top"><a className="brand-lockup footer-brand" href="#top"><span className="brand-symbol" aria-hidden="true"><svg viewBox="0 0 44 44"><path d="M22 4.5c9.7 0 17.5 7.8 17.5 17.5S31.7 39.5 22 39.5 4.5 31.7 4.5 22 12.3 4.5 22 4.5Z" /><path d="M29.5 13.5c-7.8.8-13.4 5.5-15.2 13.8 7.7-.4 13.4-5.3 15.2-13.8Z" /><path d="M14.3 29.1c4.1-5.3 8.6-9.1 14.6-13.5" /></svg></span><span className="brand-type"><span className="wordmark">savore<span>.</span></span><small>DINING HOUSE</small></span></a><span>DISTINCTION IN EVERY DETAIL.</span><a href="#top" className="back-top">BACK TO TOP ↑</a></div><div className="footer-bottom"><span>© 2026 SAVORE RESTAURANT. A FICTIONAL DINING HOUSE.</span><span>MADE WITH INTENTION.</span><div><a href="#story">OUR STORY</a><a href="#reserve">RESERVATIONS</a></div></div></footer>
    </div>
  );
}

export default App;
