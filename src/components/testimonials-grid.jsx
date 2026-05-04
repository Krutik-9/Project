import { useRef, useEffect } from "react";
import PropTypes from "prop-types";

const TestimonialsGrid = ({ className = "" }) => {
  const reviewCarouselRef = useRef(null);
  const reviewsData = [
    {
      name: "Komal Mallav",
      role: "Interior Designer",
      city: "Nagpur",
      text: "Outstanding service and compassionate care throughout my treatment, making me feel safe.",
      image: "/86f92569efb46d1f956493a9edfbb8cb-4@2x.png",
    },
    {
      name: "Ravi Sharma",
      role: "Software Engineer",
      city: "Pune",
      text: "The doctors were incredibly professional and attentive. I felt genuinely cared for at every step of the process.",
      image: "/86f92569efb46d1f956493a9edfbb8cb-4@2x.png",
    },
    {
      name: "Priya Desai",
      role: "School Teacher",
      city: "Mumbai",
      text: "Exceptional facilities and a warm, welcoming staff. My recovery was smooth thanks to their dedicated team.",
      image: "/86f92569efb46d1f956493a9edfbb8cb-4@2x.png",
    },
    {
      name: "Amit Joshi",
      role: "Business Owner",
      city: "Nashik",
      text: "World-class treatment at an affordable cost. The entire team went above and beyond to ensure my comfort.",
      image: "/86f92569efb46d1f956493a9edfbb8cb-4@2x.png",
    },
    {
      name: "Sneha Patil",
      role: "Graphic Designer",
      city: "Aurangabad",
      text: "I am so grateful for the expert care I received here. The staff truly treats every patient like family.",
      image: "/86f92569efb46d1f956493a9edfbb8cb-4@2x.png",
    },
  ];

  // ─────────────────────────────────────────────────────────────────────────
  // LAYOUT CONSTANTS — derived from pixel-measuring 
  // ─────────────────────────────────────────────────────────────────────────
  const CW = 510;   // total card slot width  (photo zone + card bg zone)
  const CH = 340;   // card height

  // ── Vector-3.svg (speech-bubble card background) ──────────────────────
  // viewBox="0 0 483 346" — right-aligned to CW, scaled to CH height.
  const svgOrigW = 483;
  const svgOrigH = 346;
  const svgScale = CH / svgOrigH;          // ≈ 0.9827
  const svgRendW = svgOrigW * svgScale;    // ≈ 474.6 px
  const svgRendH = CH;                     // 340 px
  const svgLeft  = CW - svgRendW;         // ≈ 25.4 px (left edge of SVG in card coords)

  // Photo occupies x = 0..215, y = 0..CH (full card height, z=4 so it covers SVG).
  // The SVG's lower-left diagonal area (x=25..215) is hidden by the photo on top.
  // Only the right portion of the SVG (x=215..500) is visible — no leak possible.
  const photoW   = 215;
  const photoH   = CH;   // full card height so photo fully covers SVG on its left side

  // ── Orange dot ────────────────────────────────────────────────────────
  // Pixel-measured from screenshot:
  //   dot is 20 px from card RIGHT edge, 23 px ABOVE card bottom edge.
  // In code coords (CW=500, CH=340):
  const dotX = CW - 20;   // 480 px from left
  const dotY = 225;   // 317 px from top
  const dotR = 9;          // dot radius

  // ── Orange ray (Vector-14.svg) ────────────────────────────────────────
  // viewBox="0 0 469 213"
  // Shape: narrow TIP at TOP-RIGHT corner (x=469, y≈0..6)
  //        wide BASE fans to BOTTOM-LEFT (x=0, y=116..213)
  // → Place image so its TOP-RIGHT corner sits on the dot center.
  //   image.right  = dotX   →  left = dotX − rayRendW
  //   image.top    = dotY   (tip y = dotY; ray fans downward-left from there)
  const rayRendW = dotX;          // 480 px — left edge of ray image = x=0
  const rayRendH = 220;           // height — ray fans downward this far
  const rayLeft  = 0;             // dotX - rayRendW = 0
  const rayTop   = dotY;          // tip sits exactly on dot
  const rayAngle = -50;

  useEffect(() => {
    const el = reviewCarouselRef.current;
    if (!el) return;
    const wrapper = el.querySelector('.rev-carousel-wrapper');
    if (!wrapper) return;

    let manualOffset = 0, animStart = null, rafId = null, autoTimer = null;
    const DURATION = 40000;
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

    // NO wheel listener — wheel always scrolls the page normally

    let isDragging = false, dragStartX = 0, dragStartOffset = 0;
    el.addEventListener('mousedown', e => {
      isDragging = true; dragStartX = e.clientX;
      pauseAuto(); dragStartOffset = manualOffset;
      el.style.cursor = 'grabbing';
      e.preventDefault();
    });
    const onMove = e => {
      if (!isDragging) return;
      const half = getHalf();
      manualOffset = ((dragStartOffset + (dragStartX - e.clientX)) % half + half) % half;
      wrapper.style.transform = `translateX(-${manualOffset}px)`;
    };
    const onUp = () => {
      if (!isDragging) return;
      isDragging = false; el.style.cursor = 'grab';
      scheduleResume();
    };
    window.addEventListener('mousemove', onMove);
    window.addEventListener('mouseup', onUp);

    let touchStartX = 0, touchStartOffset = 0;
    el.addEventListener('touchstart', e => { touchStartX = e.touches[0].clientX; pauseAuto(); touchStartOffset = manualOffset; }, { passive: true });
    el.addEventListener('touchmove', e => {
      const half = getHalf();
      manualOffset = ((touchStartOffset + (touchStartX - e.touches[0].clientX)) % half + half) % half;
      wrapper.style.transform = `translateX(-${manualOffset}px)`;
    }, { passive: true });
    el.addEventListener('touchend', scheduleResume);

    startAuto();
    return () => {
      cancelAnimationFrame(rafId);
      clearTimeout(autoTimer);
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('mouseup', onUp);
    };
  }, []);

  return (
    <section
      className={`self-stretch flex flex-col items-start max-w-full w-full h-auto shrink-0 font-poppins ${className}`}
    >
      <style>{`
        .rev-carousel-wrapper {
          display: flex;
          gap: 2rem;
          padding: 1rem 0 0.5rem 0;
          width: max-content;
          will-change: transform;
        }
        .rev-carousel-container {
          overflow: hidden;
          width: calc(100% + 134px);
          margin-left: -67px;
          margin-right: -67px;
          cursor: grab;
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
        .rev-carousel-container::-webkit-scrollbar { display: none; }
      `}</style>

      <div className="rev-carousel-container" ref={reviewCarouselRef}>
        <div className="rev-carousel-wrapper">
          {[...reviewsData, ...reviewsData].map((review, idx) => (
            <div
              key={idx}
              className="flex-shrink-0 relative"
              style={{ width: `${CW}px`, height: `${CH + rayRendH}px` }}
              // ↑ extra height below card so the ray doesn't get clipped by overflow:hidden
            >

              {/* ── [z=1] Card background (Vector-3.svg) ───────────────────────── */}
              {/* Right-aligned to card slot. Photo (z=4) covers the left portion,
                  so no diagonal background leaks into the photo zone. */}
              <img
                src="/Vector-3.svg"
                alt=""
                style={{
                  position: "absolute",
                  left: `${svgLeft}px`,
                  top: 0,
                  width: `${svgRendW}px`,
                  height: `${svgRendH}px`,
                  display: "block",
                  zIndex: 1,
                  pointerEvents: "none",
                }}
              />

              {/* ── [z=2] Orange ray ────────────────────────────────────────────── */}
              {/* Tip (top-right of image) is anchored to dot center (dotX, dotY).
                  Ray fans downward-left beneath the card. */}
              <img
                src="/Vector-14.svg"
                alt=""
                style={{
                  position: "absolute",
                  left: `${rayLeft}px`,
                  top: `${rayTop}px`,
                  width: `${rayRendW}px`,
                  height: `${rayRendH}px`,
                  zIndex: 2,
                  pointerEvents: "none",
                }}
              />

              {/* ── [z=4] Person photo ──────────────────────────────────────────── */}
              {/* Full card height so it completely covers the SVG's left diagonal zone
                  — this is what prevents background from leaking through. */}
              <img
                src={review.image}
                alt={review.name}
                style={{
                  position: "absolute",
                  left: 0,
                  top: 0,
                  width: `${photoW}px`,
                  height: `${photoH}px`,
                  objectFit: "cover",
                  objectPosition: "top center",
                  zIndex: 4,
                }}
              />

              {/* ── [z=4] Text content (right side of card) ─────────────────────── */}
              <div
                style={{
                  position: "absolute",
                  top: "22px",
                  left: `${photoW + 31}px`,
                  right: "18px",
                  zIndex: 4,
                  padding: "18px 16px 14px 16px",
                }}
              >
                <div style={{ fontWeight: 700, fontSize: "20px", color: "#1a3a6b", lineHeight: 1.2, marginBottom: "2px" }}>
                  {review.name}
                </div>
                <div style={{ fontSize: "14px", color: "#1a3a6b", fontWeight: 500, marginBottom: "5px" }}>
                  {review.role}
                </div>
                <div style={{ height: "1px", background: "#1a3a6b", marginBottom: "10px" }} />
                <div style={{ fontSize: "13.5px", color: "#1a3a6b", lineHeight: 1.6 }}>
                  {review.text}
                </div>
                <div
                  style={{
                    display: "inline-block",
                    marginTop: "12px",
                    background: "#ffb400",
                    borderRadius: "20px",
                    padding: "4px 16px",
                    fontSize: "13px",
                    fontWeight: 500,
                    color: "#1a1a1a",
                  }}
                >
                  {review.city}
                </div>
              </div>

              {/* ── [z=5] Orange dot — anchors the ray tip ──────────────────────── */}
              {/* Pixel-measured: 20px from card right, 23px above card bottom. */}
              <div
                style={{
                  position: "absolute",
                  left: `${dotX - dotR}px`,
                  top: `${dotY - dotR}px`,
                  width: `${dotR * 2}px`,
                  height: `${dotR * 2}px`,
                  borderRadius: "50%",
                  background: "#ffb400",
                  zIndex: 5,
                }}
              >
                {/* white inner dot */}
                <div
                  style={{
                    position: "absolute",
                    top: "4px",
                    left: "4px",
                    width: `${dotR * 2 - 8}px`,
                    height: `${dotR * 2 - 8}px`,
                    borderRadius: "50%",
                    background: "white",
                  }}
                />
              </div>

            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

TestimonialsGrid.propTypes = {
  className: PropTypes.string,
};

export default TestimonialsGrid;
