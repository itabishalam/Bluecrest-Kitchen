import React, { useEffect, useRef, useState } from "react";

const scrollToSection = (id) => {
  const el = document.getElementById(id);
  if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
};

// tiny hook for scroll reveal animation
const useReveal = () => {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisible(true);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return [ref, visible];
};

function App() {
  return (
    <div className="app">
      <FloatingCTA />

      {/* NAVBAR */}
      <header className="navbar glassy">
        <div className="navbar__brand">
          <span className="brand-mark" />
          <span className="brand-name">Azure Spoon</span>
        </div>
        <nav className="navbar__links">
          <button onClick={() => scrollToSection("menu")} className="nav-link">
            Menu
          </button>
          <button
            onClick={() => scrollToSection("gallery")}
            className="nav-link"
          >
            Gallery
          </button>
          <button
            onClick={() => scrollToSection("booking")}
            className="nav-link"
          >
            Book
          </button>
          <button
            onClick={() => scrollToSection("reviews")}
            className="nav-link"
          >
            Reviews
          </button>
        </nav>
        <button
          className="btn btn-primary btn-sm"
          onClick={() => scrollToSection("booking")}
        >
          Book a table
        </button>
      </header>

      {/* HERO + SIGNATURES */}
      <Hero />
      <SignatureStrip />

      {/* MENU */}
      <section className="section" id="menu">
        <Menu />
      </section>

      {/* GALLERY */}
      <section className="section" id="gallery">
        <Gallery />
      </section>

      {/* BOOKING */}
      <section className="section section--accent" id="booking">
        <Booking />
      </section>

      {/* REVIEWS */}
      <section className="section" id="reviews">
        <Reviews />
      </section>

      {/* FOOTER */}
      <Footer />
    </div>
  );
}

/* ---------------- HERO ---------------- */

function Hero() {
  const [ref, visible] = useReveal();

  return (
    <section
      className={`hero hero--full reveal ${visible ? "reveal--visible" : ""}`}
      id="home"
      ref={ref}
    >
      <div className="hero__overlay" />
      <div className="hero__inner">
        <header className="hero__top">
          <div className="pill pill--soft">
            <span className="dot dot--blue" />
            Coastal dining · Yelahanka
          </div>
        </header>

        <div className="hero__main">
          <div className="hero__text">
            <h1>
              Date-night friendly,
              <span className="hero__accent"> blue-lit dining</span>.
            </h1>
            <p className="hero__subtitle">
              Azure Spoon is a calm, off–white and blue restaurant serving light
              plates, slow dinners, and coffee for conversations that stretch
              late into the night.
            </p>

            <div className="hero__actions">
              <button
                className="btn btn-primary btn-lg"
                onClick={() => scrollToSection("booking")}
              >
                Book a table
              </button>
              <button
                className="btn btn-ghost"
                onClick={() => scrollToSection("menu")}
              >
                View menu
              </button>
            </div>

            <div className="hero__social-proof">
              <div className="hero-avatars">
                <span className="avatar-badge">A</span>
                <span className="avatar-badge">R</span>
                <span className="avatar-badge">M</span>
              </div>
              <div className="hero-proof-text">
                <p className="hero-proof-main">4.8 · 1.2k+ guests</p>
                <p className="hero-proof-sub">“Best cozy spot in Yelahanka.”</p>
              </div>
            </div>
          </div>

          <div className="hero__side-card">
            <div className="hero__dish-photo" />
            <div className="hero__dish-info">
              <p className="hero-dish-label">Tonight’s highlight</p>
              <p className="hero-dish-name">Midnight Blue Pasta</p>
              <p className="hero-dish-meta">
                Fresh basil · lemon butter · chili oil
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------------- SIGNATURE STRIP ---------------- */

function SignatureStrip() {
  const dishes = [
    {
      emoji: "🍝",
      name: "Midnight Blue Pasta",
      line: "House-made linguine, lemon butter, chili oil.",
    },
    {
      emoji: "🥗",
      name: "Citrus Olive Toast",
      line: "Whipped feta, marinated olives, sourdough.",
    },
    {
      emoji: "🍰",
      name: "Blue Sea Cheesecake",
      line: "Baked cheesecake, blueberry compote.",
    },
  ];

  const [ref, visible] = useReveal();

  return (
    <section
      className={`signature-strip reveal ${visible ? "reveal--visible" : ""}`}
      ref={ref}
    >
      {dishes.map((dish) => (
        <div key={dish.name} className="signature-card">
          <span className="signature-emoji">{dish.emoji}</span>
          <div>
            <p className="signature-name">{dish.name}</p>
            <p className="signature-line">{dish.line}</p>
          </div>
        </div>
      ))}
    </section>
  );
}

/* ---------------- MENU ---------------- */

function Menu() {
  const [ref, visible] = useReveal();

  return (
    <div
      className={`section__inner reveal ${visible ? "reveal--visible" : ""}`}
      ref={ref}
    >
      <div className="section__header">
        <div className="pill pill--soft">
          <span className="dot dot--tiny" />
          Menu highlights
        </div>
        <h2>A small menu, carefully edited</h2>
        <p>
          Light plates, clean flavors, and just enough options to feel easy.
        </p>
      </div>

      <div className="menu-grid">
        <div className="menu-group glassy-soft">
          <h3>🥗 Small plates</h3>
          <MenuItem
            name="Citrus Olive Toast"
            description="Sourdough, marinated olives, whipped feta, lemon zest."
            price="₹260"
            tag="Fresh"
          />
          <MenuItem
            name="Charred Corn Salad"
            description="Grilled corn, spring greens, pickled onions, lime dressing."
            price="₹280"
          />
          <MenuItem
            name="Sea Salt Fries"
            description="Hand-cut, triple cooked, served with herb aioli."
            price="₹220"
          />
        </div>

        <div className="menu-group glassy-soft">
          <h3>🍝 Mains</h3>
          <MenuItem
            name="Blue Bowl Pasta"
            description="Homemade pasta, basil oil, roasted tomatoes, parmesan."
            price="₹420"
            tag="Chef’s pick"
          />
          <MenuItem
            name="Lemon Butter Chicken"
            description="Pan-seared chicken, garlic mash, seasonal veggies."
            price="₹480"
          />
          <MenuItem
            name="Coastal Veg Plate"
            description="Grilled vegetables, coconut rice, charred lime."
            price="₹390"
          />
        </div>

        <div className="menu-group glassy-soft">
          <h3>☕ Coffee & desserts</h3>
          <MenuItem
            name="Vanilla Cold Brew"
            description="Slow-steeped coffee, house vanilla, light sweet."
            price="₹220"
          />
          <MenuItem
            name="Blue Sea Cheesecake"
            description="Baked cheesecake, blueberry compote, citrus peel."
            price="₹260"
            tag="Best seller"
          />
          <MenuItem
            name="Dark Chocolate Pot"
            description="70% chocolate, sea salt flakes, whipped cream."
            price="₹240"
          />
        </div>
      </div>
    </div>
  );
}

function MenuItem({ name, description, price, tag }) {
  return (
    <div className="menu-item">
      <div>
        <p className="menu-item__name">
          {name}
          {tag && <span className="menu-item__tag">{tag}</span>}
        </p>
        <p className="menu-item__desc">{description}</p>
      </div>
      <span className="menu-item__price">{price}</span>
    </div>
  );
}

/* ---------------- GALLERY ---------------- */

function Gallery() {
  const [ref, visible] = useReveal();
  const items = [
    { type: "image", className: "bento-item bento-wide", src: "./assets/gallery-1.jpg", caption:"Warm lighting & deep wine tones." },
    { type: "image", className: "bento-item", src: "./assets/gallery-2.jpg", caption:"Slow pour of house red." },
    { type: "image", className:"bento-item bento-tall-2", src: "./assets/gallery-3.jpg", caption:"Truffle pasta plated fresh." },
    { type: "image", className:"bento-item bento-tall", src: "./assets/gallery-4.jpg", caption:"Soft ambient corners for two." },
    { type: "image", className:"bento-item bento-tall", src: "./assets/gallery-5.jpg", caption:"Small plates arriving in rhythm." },
     { type: "image", className:"bento-item bento-wide-short", src: "./assets/gallery-6.jpg", caption:"Small plates arriving in rhythm." },

  ];

  return (
    <div ref={ref} className={`section__inner reveal ${visible?"reveal--visible":""}`}>
      <div className="section__header">
        <h2>Bento Gallery</h2>
        <p>A curated peek into the restaurant mood.</p>
      </div>

      <div className="bento-grid">
        {items.map((item,i)=>(
          <figure key={i} className={item.className}>
            {item.type==="image" ? (
              <img src={item.src} className="bento-media" alt="" />
            ):(
              <video src={item.src} className="bento-media" muted loop autoPlay playsInline></video>
            )}
            <figcaption className="bento-cap">{item.caption}</figcaption>
          </figure>
        ))}
      </div>
    </div>
  );
}

/* ---------------- BOOKING ---------------- */

function Booking() {
  const [ref, visible] = useReveal();

  return (
    <div
      className={`section__inner booking-inner reveal ${
        visible ? "reveal--visible" : ""
      }`}
      ref={ref}
    >
      <div className="section__header">
        
        <h2>Book a table</h2>
        <p>
          Tell us when you&apos;re visiting and who you&apos;re bringing.
          We&apos;ll save you a corner and keep the cheesecake ready.
        </p>
      </div>

      <div className="booking-layout">
        <form
          className="booking-form glassy"
          onSubmit={(e) => {
            e.preventDefault();
            alert("Thank you! Your table request has been received.");
          }}
        >
          <div className="form-row">
            <div className="form-field">
              <label htmlFor="name">Name</label>
              <input
                id="name"
                type="text"
                placeholder="Your full name"
                required
              />
            </div>
            <div className="form-field">
              <label htmlFor="phone">Phone</label>
              <input id="phone" type="tel" placeholder="98765 43210" required />
            </div>
          </div>

          <div className="form-row form-row--three">
            <div className="form-field">
              <label htmlFor="date">Date</label>
              <input id="date" type="date" required />
            </div>
            <div className="form-field">
              <label htmlFor="time">Time</label>
              <input id="time" type="time" required />
            </div>
            <div className="form-field">
              <label htmlFor="guests">Guests</label>
              <select id="guests" defaultValue="2" required>
                <option value="1">1</option>
                <option value="2">2</option>
                <option value="3-4">3–4</option>
                <option value="5-6">5–6</option>
                <option value="7+">7+</option>
              </select>
            </div>
          </div>

          <div className="form-field">
            <label htmlFor="note">Notes</label>
            <textarea
              id="note"
              placeholder="Anniversary, proposal, birthday, seating preference..."
              rows="3"
            />
          </div>

          <button className="btn btn-primary btn-block" type="submit">
            Confirm booking request
          </button>
          <p className="form-helper">
            You&apos;ll get a confirmation via call or WhatsApp within 10
            minutes.
          </p>
        </form>

        <div className="booking-info">
          <div className="info-card">
            <h3>Walk-ins welcome</h3>
            <p>We always keep a few tables free for last-minute plans.</p>
          </div>
          <div className="info-card">
            <h3>Occasions & dates</h3>
            <p>
              Let us set up candles, flowers, or a small cake for your special
              night.
            </p>
          </div>
          <div className="info-card info-card--outline">
            <h3>Group dinners</h3>
            <p>
              For 7+ guests, we suggest a fixed menu so you can focus on
              talking, not choosing.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ---------------- REVIEWS ---------------- */

function Reviews() {
  const [ref, visible] = useReveal();

  return (
    <div
      className={`section__inner reveal ${visible ? "reveal--visible" : ""}`}
      ref={ref}
    >
      <div className="section__header">
        <h2>Guests talk, we listen</h2>
        <p>
          A few words from people who came for one coffee and stayed for the
          evening.
        </p>
      </div>

      <div className="reviews-grid">
        <ReviewCard
          name="Ananya"
          rating={5}
          text="Loved the calm vibe. The staff didn’t rush us at all, and the Blue Bowl Pasta is my new comfort order."
          tag="Regular"
        />
        <ReviewCard
          name="Rahul & Meera"
          rating={5}
          text="Perfect date spot. Soft music, private corners, and the cheesecake was unreal."
          tag="Date night"
        />
        <ReviewCard
          name="Aarav"
          rating={4}
          text="Great coffee, clean flavors, and good Wi-Fi. Finished a whole work sprint here."
          tag="Remote worker"
        />
      </div>
    </div>
  );
}

function ReviewCard({ name, rating, text, tag }) {
  return (
    <article className="review-card glassy-soft">
      <div className="review-card__header">
        <div className="avatar">
          <span>{name.charAt(0)}</span>
        </div>
        <div>
          <p className="review-card__name">{name}</p>
          <p className="review-card__rating">
            {"★".repeat(rating)}
            {"☆".repeat(5 - rating)}
          </p>
          <p className="review-card__tag">{tag}</p>
        </div>
      </div>
      <p className="review-card__text">{text}</p>
    </article>
  );
}

/* ---------------- FLOATING CTA ---------------- */

function FloatingCTA() {
  return (
    <div className="floating-cta">
      <span className="floating-dot" />
      <span className="floating-text">Planning something special tonight?</span>
      <button
        className="btn btn-primary btn-xs"
        onClick={() => scrollToSection("booking")}
      >
        Book a corner
      </button>
    </div>
  );
}

/* ---------------- FOOTER ---------------- */

function Footer() {
  return (
    <footer className="footer">
      <div className="footer__main">
        <div>
          <div className="navbar__brand">
            <span className="brand-mark" />
            <span className="brand-name">Azure Spoon</span>
          </div>
          <p className="footer__text">
            A soft blue restaurant for slow dinners, long conversations, and
            plates that feel light but memorable.
          </p>
        </div>
        <div className="footer__cols">
          <div>
            <h4>Visit us</h4>
            <p className="footer__text">
              2nd Floor, Corner House
              <br />
              Yelahanka New Town, Bangalore
            </p>
          </div>
          <div>
            <h4>Contact</h4>
            <p className="footer__text">
              +91 98765 43210
              <br />
              reservations@azurespoon.in
            </p>
          </div>
          <div>
            <h4>Hours</h4>
            <p className="footer__text">Mon – Sun: 10:00 AM – 11:00 PM</p>
          </div>
        </div>
      </div>
      <div className="footer__bottom">
        <span>© {new Date().getFullYear()} Azure Spoon.</span>
        <div className="footer-built">
                  <span style={{ color: "var(--gold-strong)" }}>Built by</span>{" "}
                  <a
                    href="https://www.linkedin.com/in/itabishalam/"
                    target="_blank"
                    rel="noreferrer"
                  >
                    Tabish Alam
                  </a>{" "}
                  ·{" "}
                  <a
                    href="https://github.com/TabishAlam"
                    target="_blank"
                    rel="noreferrer"
                  >
                    GitHub
                  </a>
                </div>
      </div>
    </footer>
  );
}

export default App;
