import { useEffect, useState, useCallback, useMemo } from "react";
import { client, urlFor } from "./sanityClient";
import "./App.css";

/* =========================================
   STATIC DATA
========================================= */
const NAV_LINKS = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "My Work", href: "#work" },
  { label: "Services", href: "#services" },
  { label: "Contact", href: "#contact" },
];

const CATEGORIES = ["All", "Navratri Special", "Designer Blouses", "Custom Dresses"];

const SERVICES = [
  {
    step: "01",
    title: "Navratri Special Chaniya Choli",
    desc: "Vibrant traditional Gamthi, mirror-work, and bespoke flared Chaniya Cholis crafted for festive celebrations.",
  },
  {
    step: "02",
    title: "Handwork & Designer Blouses",
    desc: "Intricate handcrafted Zardosi, pearl, Moti, and bespoke cut-back patterns tailored to complement your sarees and lehengas.",
  },
  {
    step: "03",
    title: "Custom Tailored Dresses",
    desc: "Contemporary silhouettes, Anarkalis, and Indo-Western gowns designed with customized fittings and fine fabrics.",
  },
];

/* =========================================
   SUBCOMPONENTS
========================================= */
function Navbar({ scrolled, menuOpen, setMenuOpen, closeMenu }) {
  return (
    <header className={`navbar ${scrolled ? "navbar-scrolled" : ""}`}>
      <a href="#home" className="logo" onClick={closeMenu}>
        <img src="/images/reena-logo.avif" alt="Reena Zala Fashion Designer" />
        <span>
          Reena Zala
          <small>Fashion Designer</small>
        </span>
      </a>

      <nav className="desktop-nav">
        {NAV_LINKS.map((link) => (
          <a key={link.href} href={link.href}>
            {link.label}
          </a>
        ))}
      </nav>

      <button
        className={`menu-button ${menuOpen ? "active" : ""}`}
        onClick={() => setMenuOpen((prev) => !prev)}
        aria-label="Toggle navigation menu"
        aria-expanded={menuOpen}
      >
        <span></span>
        <span></span>
      </button>

      {menuOpen && <div className="nav-backdrop" onClick={closeMenu} />}

      <nav className={`mobile-nav ${menuOpen ? "open" : ""}`}>
        {NAV_LINKS.map((link) => (
          <a key={link.href} href={link.href} onClick={closeMenu}>
            {link.label}
          </a>
        ))}
      </nav>
    </header>
  );
}

function ImageViewer({ works, selectedIndex, onClose, onPrev, onNext }) {
  if (selectedIndex === null || !works[selectedIndex]) return null;
  const currentItem = works[selectedIndex];

  return (
    <div className="image-viewer" onClick={onClose} role="dialog" aria-modal="true">
      <button className="viewer-close" onClick={onClose} aria-label="Close viewer">
        &times;
      </button>

      <button
        className="viewer-prev"
        onClick={(e) => {
          e.stopPropagation();
          onPrev();
        }}
        aria-label="Previous image"
      >
        &#8249;
      </button>

      <img
        src={currentItem.image}
        alt={currentItem.title}
        onClick={(e) => e.stopPropagation()}
      />

      <button
        className="viewer-next"
        onClick={(e) => {
          e.stopPropagation();
          onNext();
        }}
        aria-label="Next image"
      >
        &#8250;
      </button>

      <div className="viewer-info" onClick={(e) => e.stopPropagation()}>
        <p>{currentItem.category}</p>
        <h3>{currentItem.title}</h3>
      </div>
    </div>
  );
}

/* =========================================
   MAIN APP COMPONENT
========================================= */
export default function App() {
  const [works, setWorks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [selectedWorkIndex, setSelectedWorkIndex] = useState(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const closeMenu = useCallback(() => setMenuOpen(false), []);
  const closeViewer = useCallback(() => setSelectedWorkIndex(null), []);

  // Fetch designs from Sanity
  useEffect(() => {
    const query = `*[_type == "work"] | order(order asc, _createdAt desc) {
      _id,
      title,
      category,
      image
    }`;

    client
      .fetch(query)
      .then((data) => {
        const formatted = data.map((item) => ({
          title: item.title,
          category: item.category || "Navratri Special",
          image: urlFor(item.image).auto("format").width(1200).quality(85).url(),
        }));
        setWorks(formatted);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Sanity error:", err);
        setLoading(false);
      });
  }, []);

  // Filtered designs based on active category
  const filteredWorks = useMemo(() => {
    if (selectedCategory === "All") return works;
    return works.filter((item) => item.category === selectedCategory);
  }, [works, selectedCategory]);

  const handlePrev = useCallback(() => {
    setSelectedWorkIndex((curr) => (curr === 0 ? filteredWorks.length - 1 : curr - 1));
  }, [filteredWorks.length]);

  const handleNext = useCallback(() => {
    setSelectedWorkIndex((curr) => (curr === filteredWorks.length - 1 ? 0 : curr + 1));
  }, [filteredWorks.length]);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow =
      menuOpen || selectedWorkIndex !== null ? "hidden" : "unset";
  }, [menuOpen, selectedWorkIndex]);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (selectedWorkIndex === null) return;
      if (e.key === "Escape") closeViewer();
      if (e.key === "ArrowLeft") handlePrev();
      if (e.key === "ArrowRight") handleNext();
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [selectedWorkIndex, closeViewer, handlePrev, handleNext]);

  return (
    <div className="app">
      <Navbar
        scrolled={scrolled}
        menuOpen={menuOpen}
        setMenuOpen={setMenuOpen}
        closeMenu={closeMenu}
      />

      <main>
        {/* HERO SECTION */}
        <section className="hero" id="home">
          <div className="hero-overlay"></div>
          <div className="hero-content">
            <p className="eyebrow">REENA ZALA CREATION</p>
            <h1>
              Fashion that
              <span> reflects you.</span>
            </h1>
            <p className="hero-description">
              Handcrafted Navratri Chaniya Cholis, bespoke handwork blouses, and custom-tailored designer creations.
            </p>
            <div className="hero-actions">
              <a href="#work" className="hero-button">
                Explore Collection
              </a>
              <a
                href="https://wa.me/918401955596"
                target="_blank"
                rel="noreferrer"
                className="hero-whatsapp"
              >
                WhatsApp
              </a>
            </div>
          </div>
          <div className="hero-caption">
            <span>NAVRATRI • BLOUSE COUTURE • DRESSES</span>
          </div>
        </section>

        {/* ABOUT SECTION */}
        <section className="about" id="about">
          <div className="about-image">
            <img src="/images/profile-picture.avif" alt="Reena Zala Fashion Designer" />
          </div>
          <div className="about-content">
            <p className="section-label">ABOUT THE DESIGNER</p>
            <h2>
              Meet
              <span> Reena Zala.</span>
            </h2>
            <p className="about-intro">
              Fashion is more than clothing. It is a way of expressing who you are.
            </p>
            <p className="about-text">
              Reena Zala is a fashion designer dedicated to creating elegant and unique
              designs that bring together rich traditional craftsmanship, festive art, and modern silhouettes.
            </p>
            <p className="about-text">
              Specializing in vibrant Navratri ensembles, intricate bridal and party blouses, and custom dresses with personalized fittings.
            </p>
            <a href="#contact" className="about-button">
              Get In Touch
            </a>
          </div>
        </section>

        {/* WORK / EDITORIAL GALLERY WITH CATEGORY FILTERS */}
        <section className="work" id="work">
          <div className="section-heading">
            <p className="section-label">MY WORK</p>
            <h2>
              A collection of
              <span> creativity.</span>
            </h2>
            <p>
              Explore our handcrafted Navratri sets, intricate handwork blouses, and custom dresses.
            </p>
          </div>

          {/* CATEGORY FILTER TABS */}
          <div className="filter-tabs">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                className={`filter-btn ${selectedCategory === cat ? "active" : ""}`}
                onClick={() => {
                  setSelectedCategory(cat);
                  setSelectedWorkIndex(null);
                }}
              >
                {cat}
              </button>
            ))}
          </div>

          {loading ? (
            <p style={{ textAlign: "center", color: "var(--text-muted)", padding: "40px 0" }}>
              Loading collection...
            </p>
          ) : filteredWorks.length === 0 ? (
            <p style={{ textAlign: "center", color: "var(--text-muted)", padding: "40px 0" }}>
              No designs uploaded in this category yet.
            </p>
          ) : (
            <div className="work-grid">
              {filteredWorks.map((work, index) => (
                <div
                  key={work.title + index}
                  className={`work-card work-card-${(index % 9) + 1}`}
                  onClick={() => setSelectedWorkIndex(index)}
                >
                  <img src={work.image} alt={work.title} loading="lazy" />
                  <div className="work-overlay">
                    <div>
                      <p>{work.category}</p>
                      <h3>{work.title}</h3>
                    </div>
                    <span>View +</span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>

        {/* SERVICES SECTION */}
        <section className="services" id="services">
          <p className="section-label">WHAT I OFFER</p>
          <h2>
            Designed especially
            <br />
            for you.
          </h2>

          <div className="services-list">
            {SERVICES.map((item) => (
              <div key={item.step}>
                <span>{item.step}</span>
                <h3>{item.title}</h3>
                <p>{item.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* CONTACT SECTION */}
        <section className="contact" id="contact">
          <div className="contact-content">
            <p className="section-label">LET'S CREATE TOGETHER</p>
            <h2>
              Have an idea?
              <span> Let's make it beautiful.</span>
            </h2>
            <p className="contact-description">
              Looking for a custom Navratri outfit, a bespoke blouse design, or custom stitching? Contact Reena Zala directly.
            </p>
            <div className="contact-buttons">
              <a href="tel:+918200520990" className="contact-button primary">
                Call Reena
              </a>
              <a
                href="https://wa.me/918401955596"
                target="_blank"
                rel="noreferrer"
                className="contact-button whatsapp"
              >
                WhatsApp
              </a>
            </div>
          </div>

          <div className="contact-details">
            <div className="contact-item">
              <span>PHONE</span>
              <a href="tel:+918200520990">+91 8200520990</a>
            </div>
            <div className="contact-item">
              <span>WHATSAPP</span>
              <a href="https://wa.me/918401955596" target="_blank" rel="noreferrer">
                +91 8401955596
              </a>
            </div>
            <div className="contact-item">
              <span>ADDRESS</span>
              <p>
                16, Gunatit Jayot Society,
                <br />
                Pavanchakki Road,
                <br />
                Nadiad - 387002
              </p>
            </div>
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer className="footer">
        <div className="footer-brand">
          <img src="/images/reena-logo.avif" alt="Reena Zala Creation" />
          <div>
            <h3>Reena Zala</h3>
            <p>Reena_zala_creation</p>
          </div>
        </div>

        <div className="footer-links">
          {NAV_LINKS.map((link) => (
            <a key={link.href} href={link.href}>
              {link.label}
            </a>
          ))}
        </div>

        <div className="footer-social">
          <a
            href="https://wa.me/918401955596"
            target="_blank"
            rel="noreferrer"
            aria-label="WhatsApp"
          >
            WhatsApp
          </a>
          <a href="tel:+918200520990" aria-label="Call Reena">
            Call
          </a>
        </div>

        <div className="footer-bottom">
          <p>© {new Date().getFullYear()} Reena Zala Creation. All rights reserved.</p>
          <p>Designed with ❤️</p>
        </div>
      </footer>

      {/* LIGHTBOX / IMAGE VIEWER MODAL */}
      <ImageViewer
        works={filteredWorks}
        selectedIndex={selectedWorkIndex}
        onClose={closeViewer}
        onPrev={handlePrev}
        onNext={handleNext}
      />
    </div>
  );
}