import { useEffect, useRef, useState } from "react";
import PropTypes from "prop-types";

const doctorsData = [
  { name: "Om Pawar",    role: "Heart Surgeon", image: "/ea6fe185f5a1f0aedae12d4a4a8dc05d-31@2x.png" },
  { name: "Dr. Priya",  role: "Cardiologist",  image: "/ea6fe185f5a1f0aedae12d4a4a8dc05d-31@2x.png" },
  { name: "Dr. Sharma", role: "Neurologist",   image: "/ea6fe185f5a1f0aedae12d4a4a8dc05d-31@2x.png" },
  { name: "Dr. Gupta",  role: "Orthopedic",    image: "/ea6fe185f5a1f0aedae12d4a4a8dc05d-31@2x.png" },
  { name: "Dr. Singh",  role: "Pediatrician",  image: "/ea6fe185f5a1f0aedae12d4a4a8dc05d-31@2x.png" },
];

const DoctorCardMobile = ({ doctor, onIconInteract }) => {
  const [cardPressed, setCardPressed] = useState(false);
  const [iconPressed, setIconPressed] = useState(null);
  const iconActive = useRef(false);

  const handleIconDown = (e, key) => {
    e.stopPropagation();
    iconActive.current = true;
    setCardPressed(false);
    setIconPressed(key);
  };
  const handleIconUp = (e) => {
    e.stopPropagation();
    iconActive.current = false;
    setIconPressed(null);
    // tell carousel to resume after icon interaction
    onIconInteract && onIconInteract();
  };
  const handleIconLeave = () => {
    iconActive.current = false;
    setIconPressed(null);
  };

  return (
    <div
      className="flex-shrink-0"
      style={{ width: "32.624rem" }}
      onMouseDown={() => { if (!iconActive.current) setCardPressed(true); }}
      onMouseUp={() => setCardPressed(false)}
      onMouseLeave={() => setCardPressed(false)}
      onTouchStart={() => { if (!iconActive.current) setCardPressed(true); }}
      onTouchEnd={() => setCardPressed(false)}
    >
      <div style={{
        width: "32.624rem", height: "44.304rem",
        borderRadius: "1.7648rem",
        background: "linear-gradient(150.99deg, #D7E2EF 1.41%, #8BAED6 97.11%)",
        position: "relative",
        boxSizing: "border-box",
        /* box-shadow for border — does NOT affect layout, so zero jump */
        boxShadow: cardPressed ? "0 0 0 2.5px #004DA5" : "none",
        transition: "box-shadow 0.15s ease",
      }}>
        {/* Photo bg */}
        <div style={{ position:"absolute", top:"0.665rem", left:"0.686rem", width:"31.171rem", height:"30.007rem", borderRadius:"1.0623rem", background:"linear-gradient(135.19deg,#E2E9FB 0.34%,#AEC2DB 100%)", zIndex:2 }}>
          <img style={{ position:"absolute", top:"0.975rem", left:"4.238rem", width:"22.683rem", height:"29.053rem", objectFit:"cover", zIndex:3 }} loading="lazy" alt={doctor.name} src={doctor.image} />
        </div>
        {/* Info box — left:0.686rem, width:31.252rem → right gap matches left gap exactly
            To adjust width: edit width on line 40 in mobile-frame-component6.jsx */}
        <div style={{ position:"absolute", top:"31.5rem", left:"0.686rem", width:"31.252rem", height:"11.969rem", borderRadius:"1.5193rem", background:"#fff", zIndex:2 }}>
          <div style={{ position:"absolute", top:"0.665rem", left:"3.076rem", fontSize:"1.722rem", fontWeight:600, color:"#1a3a6b", lineHeight:1.25, zIndex:3 }}>{doctor.name}</div>
          <div style={{ position:"absolute", top:"2.559rem", left:"3.076rem", fontSize:"1.549rem", fontWeight:400, color:"#1a3a6b", lineHeight:1.25, zIndex:4 }}>{doctor.role}</div>
          {/* Instagram — blue filled */}
          <div
            onMouseDown={(e) => handleIconDown(e, "insta")}
            onMouseUp={handleIconUp}
            onMouseLeave={handleIconLeave}
            onTouchStart={(e) => handleIconDown(e, "insta")}
            onTouchEnd={handleIconUp}
            style={{ position:"absolute", top:"6.260rem", left:"3.076rem", width:"3.959rem", height:"3.959rem", borderRadius:"50%", background:"#004DA5", zIndex:3, cursor:"pointer", transform: iconPressed==="insta" ? "translateY(-0.3rem)" : "translateY(0)", transition:"transform 0.15s ease" }}
          >
            <img style={{ position:"absolute", top:"0.934rem", left:"0.934rem", width:"2.066rem", height:"2.066rem" }} loading="lazy" alt="Instagram" src="/lets-icons-insta-light3.svg" />
          </div>
          {/* Facebook — white bg, blue border */}
          <div
            onMouseDown={(e) => handleIconDown(e, "fb")}
            onMouseUp={handleIconUp}
            onMouseLeave={handleIconLeave}
            onTouchStart={(e) => handleIconDown(e, "fb")}
            onTouchEnd={handleIconUp}
            style={{ position:"absolute", top:"6.260rem", left:"10.134rem", width:"3.959rem", height:"3.959rem", borderRadius:"50%", background:"#fff", border:"0.0787rem solid #004DA5", boxSizing:"border-box", zIndex:3, cursor:"pointer", transform: iconPressed==="fb" ? "translateY(-0.3rem)" : "translateY(0)", transition:"transform 0.15s ease" }}
          >
            <img style={{ position:"absolute", top:"0.600rem", left:"0.600rem", width:"2.754rem", height:"2.754rem" }} loading="lazy" alt="Facebook" src="/proicons-facebook.svg" />
          </div>
          {/* WhatsApp — white bg, blue border */}
          <div
            onMouseDown={(e) => handleIconDown(e, "wa")}
            onMouseUp={handleIconUp}
            onMouseLeave={handleIconLeave}
            onTouchStart={(e) => handleIconDown(e, "wa")}
            onTouchEnd={handleIconUp}
            style={{ position:"absolute", top:"6.260rem", left:"17.192rem", width:"3.959rem", height:"3.959rem", borderRadius:"50%", background:"#fff", border:"0.0787rem solid #004DA5", boxSizing:"border-box", zIndex:3, cursor:"pointer", transform: iconPressed==="wa" ? "translateY(-0.3rem)" : "translateY(0)", transition:"transform 0.15s ease" }}
          >
            <img style={{ position:"absolute", top:"0.669rem", left:"0.669rem", width:"2.583rem", height:"2.583rem" }} loading="lazy" alt="WhatsApp" src="/ic-round-whatsapp.svg" />
          </div>
          {/* Phone — white bg, blue border */}
          <div
            onMouseDown={(e) => handleIconDown(e, "phone")}
            onMouseUp={handleIconUp}
            onMouseLeave={handleIconLeave}
            onTouchStart={(e) => handleIconDown(e, "phone")}
            onTouchEnd={handleIconUp}
            style={{ position:"absolute", top:"6.260rem", left:"24.250rem", width:"3.959rem", height:"3.959rem", borderRadius:"50%", background:"#fff", border:"0.0787rem solid #004DA5", boxSizing:"border-box", zIndex:3, cursor:"pointer", transform: iconPressed==="phone" ? "translateY(-0.3rem)" : "translateY(0)", transition:"transform 0.15s ease" }}
          >
            <img style={{ position:"absolute", top:"0.856rem", left:"0.856rem", width:"2.238rem", height:"2.238rem" }} loading="lazy" alt="Phone" src="/carbon-phone-voice4.svg" />
          </div>
        </div>
      </div>
    </div>
  );
};

DoctorCardMobile.propTypes = {
  doctor: PropTypes.shape({ name: PropTypes.string, role: PropTypes.string, image: PropTypes.string }),
};

const FrameComponent6 = ({ className = "" }) => {
  const carouselRef = useRef(null);
  const scheduleResumeRef = useRef(null);

  useEffect(() => {
    const el = carouselRef.current;
    if (!el) return;
    const wrapper = el.querySelector(".doc-mob-wrapper");
    if (!wrapper) return;

    let manualOffset = 0, animStart = null, rafId = null, autoTimer = null;
    const DURATION = 52000; // ← SPEED: increase = slower, decrease = faster. Review carousel = 52000 (same)

    function getHalf() { return wrapper.scrollWidth / 2; }

    function startAuto() {
      cancelAnimationFrame(rafId);
      const half = getHalf();
      manualOffset = ((manualOffset % half) + half) % half;
      animStart = performance.now() - (manualOffset / half) * DURATION;
      function tick(now) {
        const px = ((now - animStart) % DURATION) / DURATION * half;
        wrapper.style.transform = `translateX(-${px}px)`;
        rafId = requestAnimationFrame(tick);
      }
      rafId = requestAnimationFrame(tick);
    }

    function pauseAuto() {
      cancelAnimationFrame(rafId);
      clearTimeout(autoTimer);
      const matrix = new DOMMatrix(getComputedStyle(wrapper).transform);
      manualOffset = (-matrix.m41 + getHalf()) % getHalf();
    }

    function scheduleResume() {
      clearTimeout(autoTimer);
      autoTimer = setTimeout(startAuto, 500);
    }
    scheduleResumeRef.current = scheduleResume;

    let isDragging = false, dragStartX = 0, dragStartOffset = 0;
    el.addEventListener("mousedown", e => { isDragging = true; dragStartX = e.clientX; pauseAuto(); dragStartOffset = manualOffset; el.style.cursor = "grabbing"; e.preventDefault(); });
    const onMove = e => { if (!isDragging) return; const half = getHalf(); manualOffset = ((dragStartOffset + (dragStartX - e.clientX)) % half + half) % half; wrapper.style.transform = `translateX(-${manualOffset}px)`; };
    const onUp = () => { if (!isDragging) return; isDragging = false; el.style.cursor = "grab"; scheduleResume(); };
    window.addEventListener("mousemove", onMove);
    window.addEventListener("mouseup", onUp);

    let touchStartX = 0, touchStartOffset = 0;
    el.addEventListener("touchstart", e => { touchStartX = e.touches[0].clientX; pauseAuto(); touchStartOffset = manualOffset; }, { passive: true });
    el.addEventListener("touchmove", e => { const half = getHalf(); manualOffset = ((touchStartOffset + (touchStartX - e.touches[0].clientX)) % half + half) % half; wrapper.style.transform = `translateX(-${manualOffset}px)`; }, { passive: true });
    el.addEventListener("touchend", scheduleResume);

    startAuto();
    return () => { cancelAnimationFrame(rafId); clearTimeout(autoTimer); window.removeEventListener("mousemove", onMove); window.removeEventListener("mouseup", onUp); };
  }, []);

  return (
    <section className={`self-stretch flex flex-col items-start pt-[0rem] pb-[2rem] px-[0rem] isolate shrink-0 text-left text-[1.219rem] text-black font-poppins ${className}`}>
      <div className="ml-[1.6rem] mt-[2.2rem] rounded-[1.5764rem] bg-orange flex items-start py-[0.943rem] px-[2.937rem] z-[1]">
        <div className="relative leading-[125.91%] font-medium z-[2] shrink-0">DOCTORS</div>
      </div>
      <div className="ml-[1.6rem] mt-[1rem] text-[3.381rem] font-semibold text-darkslateblue-100 z-[1]">
        MEET OUR SPECIALIZED<br /><span>MEDICAL TEAM</span>
      </div>
      <div className="self-stretch bg-ghostwhite mt-[1.5rem] pb-[2rem] overflow-hidden">
        <style>{`
          .doc-mob-carousel { overflow:hidden; width:100%; cursor:grab; padding:2rem 0 1rem 1.6rem; box-sizing:border-box; }
          .doc-mob-wrapper { display:flex; gap:1.5rem; width:max-content; will-change:transform; }
        `}</style>
        <div className="doc-mob-carousel" ref={carouselRef}>
          <div className="doc-mob-wrapper">
            {[...doctorsData, ...doctorsData].map((doc, idx) => (
              <DoctorCardMobile key={idx} doctor={doc} onIconInteract={() => scheduleResumeRef.current && scheduleResumeRef.current()} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

FrameComponent6.propTypes = { className: PropTypes.string };
export default FrameComponent6;
