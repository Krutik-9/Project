import PropTypes from "prop-types";

const MobileFooter = ({ className = "" }) => {
  return (
    <footer
      className={`self-stretch font-poppins text-left ${className}`}
      style={{
        background: "#f8f9ff",
        borderRadius: "0",
        padding: "2.5rem 2rem 2.5rem 1rem",
        position: "relative",
        overflow: "hidden",
        display: "flex",
        flexDirection: "column",
      }}
    >
      {/* Orange glow blob — bottom-left, with left offset */}
      <div style={{
        position: "absolute",
        bottom: 0,
        left: "0.75rem",
        width: "16rem",
        height: "11rem",
        background: "radial-gradient(ellipse at bottom left, #FFB400 0%, rgba(255,180,0,0.45) 45%, transparent 72%)",
        pointerEvents: "none",
        zIndex: 0,
      }} />

      {/* Content wrapper sits above blob */}
      <div style={{ position: "relative", zIndex: 1 }}>

        {/* Logo */}
        <div style={{ marginBottom: "1.2rem" }}>
          <img src="/2-1@2x.png" alt="Elios Hospital" style={{ width: "10rem", objectFit: "contain" }} loading="lazy" />
        </div>

        {/* Elios Promise */}
        <div style={{ marginBottom: "1.6rem" }}>
          <div style={{ fontSize: "1.6rem", fontWeight: 700, color: "#111", marginBottom: "0.5rem", lineHeight: 1.3 }}>Elios Promise</div>
          <div style={{ fontSize: "1.05rem", fontWeight: 500, color: "#444", lineHeight: 1.65 }}>
            We deliver trusted and compassionate<br />healthcare with modern facilities and a<br />patient-first approach — ensuring quality<br />treatment, safety, and comfort at every<br />step of your healing journey.
          </div>
        </div>

        {/* Divider */}
        <div style={{ height: "2px", background: "#FFB400", marginBottom: "1.6rem", width: "40%", alignSelf: "flex-start", flexShrink: 0 }} />

        {/* Quick Links */}
        <div style={{ marginBottom: "1.6rem" }}>
          <div style={{ fontSize: "1.5rem", fontWeight: 700, color: "#111", marginBottom: "0.6rem" }}>Quick Links</div>
          <div style={{ fontSize: "1.05rem", fontWeight: 500, color: "#333", lineHeight: 2 }}>
            {[
              { label: "About US",     id: "section-about" },
              { label: "Tests",        id: "section-dna" },
              { label: "Packages",     id: "section-packages" },
              { label: "Reports",      id: null },
              { label: "Departments",  id: "section-departments" },
              { label: "Doctors",      id: "section-doctors" },
              { label: "For Doctors",  id: null },
              { label: "Contact us",   id: "section-contact" },
            ].map(({ label, id }) => (
              <div
                key={label}
                onClick={() => {
                  if (!id) return;
                  const el = document.getElementById(id);
                  if (el) {
                    const rect = el.getBoundingClientRect();
                    const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
                    window.scrollTo({ top: rect.top + scrollTop, behavior: "smooth" });
                  }
                }}
                style={{ cursor: id ? "pointer" : "default" }}
              >
                {label}
              </div>
            ))}
          </div>
        </div>

        {/* Divider */}
        <div style={{ height: "2px", background: "#FFB400", marginBottom: "1.6rem", width: "40%", alignSelf: "flex-start", flexShrink: 0 }} />

        {/* Contact Us */}
        <div style={{ marginBottom: "1.6rem" }}>
          <div style={{ fontSize: "1.5rem", fontWeight: 700, color: "#111", marginBottom: "0.8rem" }}>Contact Us</div>
          <div style={{ display: "flex", alignItems: "flex-start", gap: "0.5rem", marginBottom: "0.8rem" }}>
            <img src="/ic-round-phone.svg" alt="" style={{ width: "1.3rem", height: "1.3rem", marginTop: "0.15rem", flexShrink: 0 }} />
            <span style={{ fontSize: "1.05rem", fontWeight: 500, color: "#333" }}>+919684019396</span>
          </div>
          <div style={{ display: "flex", alignItems: "flex-start", gap: "0.5rem" }}>
            <img src="/mdi-location.svg" alt="" style={{ width: "1.3rem", height: "1.3rem", marginTop: "0.15rem", flexShrink: 0 }} />
            <span style={{ fontSize: "1.05rem", fontWeight: 500, color: "#333", lineHeight: 1.6 }}>
              RTPS Road, Besides<br />Asli Coffee, Nr. Police<br />Training Center,<br />Surendra Nagar,<br />Nagpur - 440015
            </span>
          </div>
        </div>

        {/* Divider */}
        <div style={{ height: "2px", background: "#FFB400", marginBottom: "1.6rem", width: "40%", alignSelf: "flex-start", flexShrink: 0 }} />

        {/* Follow Us */}
        <div style={{ marginBottom: "1.4rem" }}>
          <div style={{ fontSize: "1.5rem", fontWeight: 700, color: "#111", marginBottom: "0.6rem" }}>Follow Us</div>
          <div style={{ display: "flex", alignItems: "center", gap: "0.8rem" }}>
            <img src="/ic-baseline-facebook.svg" alt="Facebook"  style={{ width: "2.2rem", height: "2.2rem", cursor: "pointer" }} />
            <img src="/ri-instagram-fill.svg"    alt="Instagram" style={{ width: "2.2rem", height: "2.2rem", cursor: "pointer" }} />
            <img src="/prime-twitter@2x.png"     alt="Twitter"   style={{ width: "1.8rem", height: "1.8rem", objectFit: "cover", cursor: "pointer" }} />
            <img src="/iconoir-youtube-solid.svg" alt="YouTube"  style={{ width: "2.2rem", height: "2.2rem", cursor: "pointer" }} />
          </div>
        </div>

        {/* We Are Accept */}
        <div>
          <div style={{ fontSize: "1.5rem", fontWeight: 700, color: "#111", marginBottom: "0.7rem" }}>we Are Accept</div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "0.5rem", maxWidth: "18rem" }}>
            {[
              { src: "/download-1@2x.png",                              alt: "American Express" },
              { src: "/download-4@2x.png",                              alt: "UPI" },
              { src: "/download-5@2x.png",                              alt: "Mastercard" },
              { src: "/download-6@2x.png",                              alt: "Visa" },
              { src: "/paytm-logo-paytm-icon-free-free-vector-1@2x.png", alt: "Paytm" },
              { src: "/download-7@2x.png",                              alt: "NEFT" },
            ].map(p => (
              <div key={p.alt} style={{ height: "2.4rem", background: "white", borderRadius: "0.3427rem", display: "flex", alignItems: "center", justifyContent: "center", padding: "0.25rem 0.4rem", boxSizing: "border-box", border: "0.0571rem solid #eee" }}>
                <img src={p.src} alt={p.alt} style={{ width: "100%", height: "100%", objectFit: "contain" }} loading="lazy" />
              </div>
            ))}
          </div>
        </div>

      </div>
    </footer>
  );
};

MobileFooter.propTypes = { className: PropTypes.string };
export default MobileFooter;
