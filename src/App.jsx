import { useEffect, useState, useCallback } from "react";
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

const WORKS = [
  {
    image: "/images/dress-1.avif",
    title: "Handcrafted Zari Silk Blouse",
    category: "Bespoke Couture",
  },
  {
    image: "/images/dress-2.avif",
    title: "Embroidered Velvet Lehenga",
    category: "Bridal Collection",
  },
  {
    image: "/images/dress-3.avif",
    title: "Floral Cutwork Neckline",
    category: "Custom Stitching",
  },
  {
    image: "/images/dress-4.avif",
    title: "Royal Pastel Anarkali",
    category: "Occasion Wear",
  },
  {
    image: "/images/dress-5.avif",
    title: "Minimalist Linen Silhouette",
    category: "Contemporary",
  },
  {
    image: "/images/dress-6.avif",
    title: "Traditional Mirror-Work Choli",
    category: "Festive Series",
  },
  {
    image: "/images/dress-7.avif",
    title: "Pearl & Moti Border Blouse",
    category: "Detail Collection",
  },
  {
    image: "/images/dress-8.avif",
    title: "Deep Back Dori Design",
    category: "Bespoke Cut",
  },
  {
    image: "/images/dress-9.avif",
    title: "Gold Threadwork Gown",
    category: "Reception Wear",
  },
];

const SERVICES = [
  {
    step: "01",
    title: "Custom Designs",
    desc: "Unique outfits tailored to your specific measurements, personal style, and occasion needs.",
  },
  {
    step: "02",
    title: "Bridal Wear",
    desc: "Intricate, handcrafted couture designed for your most memorable milestone moments.",
  },
  {
    step: "03",
    title: "Personal Styling",
    desc: "Dedicated consultations to help curate silhouettes, fabrics, and palettes that suit you.",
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

function ImageViewer({ selectedIndex, onClose, onPrev, onNext }) {
  if (selectedIndex === null) return null;
  const currentItem = WORKS[selectedIndex];

  return (
    <div
      className="image-viewer"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
    >
      <button
        className="viewer-close"
        onClick={onClose}
        aria-label="Close viewer"
      >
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
  const [selectedWorkIndex, setSelectedWorkIndex] = useState(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const closeMenu = useCallback(() => setMenuOpen(false), []);
  const closeViewer = useCallback(() => setSelectedWorkIndex(null), []);

  const handlePrev = useCallback(() => {
    setSelectedWorkIndex((curr) => (curr === 0 ? WORKS.length - 1 : curr - 1));
  }, []);

  const handleNext = useCallback(() => {
    setSelectedWorkIndex((curr) => (curr === WORKS.length - 1 ? 0 : curr + 1));
  }, []);

  // Navbar scroll monitor
  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Body scroll lock
  useEffect(() => {
    document.body.style.overflow =
      menuOpen || selectedWorkIndex !== null ? "hidden" : "unset";
  }, [menuOpen, selectedWorkIndex]);

  // Keyboard navigation for image viewer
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
              Elegant designs, thoughtful details and creations made especially
              for you.
            </p>
            <div className="hero-actions">
              <a href="#work" className="hero-button">
                Explore My Work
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
            <span>DESIGN • CREATIVITY • ELEGANCE</span>
          </div>
        </section>

        {/* ABOUT SECTION */}
        <section className="about" id="about">
          <div className="about-image">
            <img
              src="/images/profile-picture.avif"
              alt="Reena Zala Fashion Designer"
            />
          </div>
          <div className="about-content">
            <p className="section-label">ABOUT THE DESIGNER</p>
            <h2>
              Meet
              <span> Reena Zala.</span>
            </h2>
            <p className="about-intro">
              Fashion is more than clothing. It is a way of expressing who you
              are.
            </p>
            <p className="about-text">
              Reena Zala is a fashion designer dedicated to creating elegant and
              unique designs that bring together creativity, traditional beauty
              and modern style.
            </p>
            <p className="about-text">
              From special occasions to custom creations, every design is
              thoughtfully created with attention to detail and individuality.
            </p>
            <a href="#contact" className="about-button">
              Get In Touch
            </a>
          </div>
        </section>

        {/* WORK SECTION */}
        <section className="work" id="work">
          <div className="section-heading">
            <p className="section-label">MY WORK</p>
            <h2>
              A collection of
              <span> creativity.</span>
            </h2>
            <p>
              A selection of designs created with passion, creativity and
              attention to detail.
            </p>
          </div>

          <div className="work-grid">
            {WORKS.map((work, index) => (
              <div
                key={work.title}
                className={`work-card work-card-${index + 1}`}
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
              Looking for a unique outfit or a custom fashion design? Get in
              touch with Reena Zala to discuss your ideas.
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
              <a
                href="https://wa.me/918401955596"
                target="_blank"
                rel="noreferrer"
              >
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
          <p>
            © {new Date().getFullYear()} Reena Zala Creation. All rights
            reserved.
          </p>
          <p>Designed with ❤️</p>
        </div>
      </footer>

      {/* LIGHTBOX / IMAGE VIEWER MODAL */}
      <ImageViewer
        selectedIndex={selectedWorkIndex}
        onClose={closeViewer}
        onPrev={handlePrev}
        onNext={handleNext}
      />
    </div>
  );
}
