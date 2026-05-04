import { useState, useRef, useEffect } from "react";
import PropTypes from "prop-types";

const reviewsData = [
  { name: "Komal Mallav", role: "Interior Designer", city: "Nagpur",    text: "Outstanding service and compassionate care throughout my treatment, making me feel safe.", img: "/86f92569efb46d1f956493a9edfbb8cb-21@2x.png" },
  { name: "Ravi Sharma",  role: "Software Engineer",  city: "Pune",      text: "The doctors were incredibly professional and attentive. I felt genuinely cared for at every step.", img: "/86f92569efb46d1f956493a9edfbb8cb-21@2x.png" },
  { name: "Priya Desai",  role: "School Teacher",     city: "Mumbai",    text: "Exceptional facilities and a warm, welcoming staff. My recovery was smooth thanks to their team.", img: "/86f92569efb46d1f956493a9edfbb8cb-21@2x.png" },
  { name: "Amit Joshi",   role: "Business Owner",     city: "Nashik",    text: "World-class treatment at an affordable cost. The team went above and beyond for my comfort.", img: "/86f92569efb46d1f956493a9edfbb8cb-21@2x.png" },
  { name: "Sneha Patil",  role: "Graphic Designer",   city: "Aurangabad",text: "I am so grateful for the expert care I received here. The staff truly treats patients like family.", img: "/86f92569efb46d1f956493a9edfbb8cb-21@2x.png" },
];

// ─── Mobile Review Card — mirrors the desktop TestimonialsGrid design ─────────
// ALL values in rem so they scale with html { font-size: calc(100vw / 43.75) }
// At full 766px width: 1rem ≈ 17.5px. Card shrinks proportionally at any width.
//
// rem values (px ÷ 16 for reference at base 16px, but actual scale is viewport-driven):
//   CW  = 31.25rem  (≈ 500px at 16px base)
//   CH  = 22.188rem (≈ 355px)
//   photoW = 13.75rem (≈ 220px)

const ReviewCard = ({ review }) => (
  <div className="flex-shrink-0" style={{ width: "31.25rem", height: "36rem", position: "relative" }}>

    {/* [z=1] Card background — Vector-3.svg (speech-bubble shape)
        viewBox 483×346, scaled to card height 22.188rem.
        right-aligned: left = CW - rendW = 31.25 - (483/346×22.188) ≈ 1.313rem */}
    <img
      src="/Vector-3.svg"
      alt=""
      style={{
        position: "absolute",
        left: "1.3rem",
        top: 0,
        width: "29.95rem",
        height: "22.188rem",
        zIndex: 1,
        pointerEvents: "none",
        display: "block",
      }}
    />

    {/* [z=2] Orange ray — Vector-14.svg, tip anchored at dot (~14.7rem from top) */}
    <img
      src="/Vector-14.svg"
      alt=""
      style={{
        position: "absolute",
        left: 0,
        top: "14.7rem",
        width: "29.8rem",
        height: "13.75rem",
        zIndex: 2,
        pointerEvents: "none",
      }}
    />

    {/* [z=4] Person photo — full card height to cover SVG diagonal */}
    <img
      src={review.img}
      alt={review.name}
      style={{
        position: "absolute",
        left: 0,
        top: 0,
        width: "13.75rem",
        height: "22.188rem",
        objectFit: "cover",
        objectPosition: "top center",
        zIndex: 4,
      }}
    />

    {/* [z=4] Text content — right side of card */}
    <div
      style={{
        position: "absolute",
        top: "1.375rem",
        left: "14.875rem",
        right: "1rem",
        zIndex: 4,
        padding: "1rem 0.75rem 0.75rem 0.75rem",
      }}
    >
      <div style={{ fontWeight: 700, fontSize: "1.25rem", color: "#1a3a6b", lineHeight: 1.2, marginBottom: "0.25rem" }}>
        {review.name}
      </div>
      <div style={{ fontSize: "0.875rem", color: "#1a3a6b", fontWeight: 500, marginBottom: "0.5rem" }}>
        {review.role}
      </div>
      <div style={{ height: "1px", background: "#1a3a6b", marginBottom: "0.625rem" }} />
      <div style={{ fontSize: "0.813rem", color: "#1a3a6b", lineHeight: 1.6 }}>
        {review.text}
      </div>
      <div
        style={{
          display: "inline-block",
          marginTop: "0.75rem",
          background: "#ffb400",
          borderRadius: "1rem",
          padding: "0.25rem 1rem",
          fontSize: "0.813rem",
          fontWeight: 500,
          color: "#1a1a1a",
        }}
      >
        {review.city}
      </div>
    </div>

    {/* [z=5] Orange dot — anchors the ray tip */}
    <div
      style={{
        position: "absolute",
        right: "1.125rem",
        top: "14.1rem",
        width: "1.125rem",
        height: "1.125rem",
        borderRadius: "50%",
        background: "#ffb400",
        zIndex: 5,
      }}
    >
      <div
        style={{
          position: "absolute",
          top: "0.188rem",
          left: "0.188rem",
          width: "0.75rem",
          height: "0.75rem",
          borderRadius: "50%",
          background: "white",
        }}
      />
    </div>
  </div>
);

ReviewCard.propTypes = {
  review: PropTypes.shape({ name: PropTypes.string, role: PropTypes.string, text: PropTypes.string, img: PropTypes.string, city: PropTypes.string }),
};

// ─── Infinite auto-scrolling carousel — matches desktop TestimonialsGrid logic ──
const ReviewCarousel = () => {
  const carouselRef = useRef(null);

  useEffect(() => {
    const el = carouselRef.current;
    if (!el) return;
    const wrapper = el.querySelector(".mob-rev-wrapper");
    if (!wrapper) return;

    let manualOffset = 0, animStart = null, rafId = null, autoTimer = null;
    const DURATION = 52000;  // ← CAROUSEL SPEED: increase = slower, decrease = faster (doctor carousel = 40000)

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
      manualOffset = ((-matrix.m41) + getHalf()) % getHalf();
    }

    function scheduleResume() {
      clearTimeout(autoTimer);
      autoTimer = setTimeout(startAuto, 500);
    }

    // Touch — infinite loop
    let touchStartX = 0, touchStartOffset = 0;
    el.addEventListener("touchstart", e => {
      pauseAuto();
      touchStartX = e.touches[0].clientX;
      touchStartOffset = manualOffset;
    }, { passive: true });
    el.addEventListener("touchmove", e => {
      const half = getHalf();
      manualOffset = ((touchStartOffset + (touchStartX - e.touches[0].clientX)) % half + half) % half;
      wrapper.style.transform = `translateX(-${manualOffset}px)`;
    }, { passive: true });
    el.addEventListener("touchend", scheduleResume);

    // Mouse drag
    let isDragging = false, dragStartX = 0, dragStartOffset = 0;
    el.addEventListener("mousedown", e => {
      isDragging = true;
      pauseAuto();
      dragStartX = e.clientX;
      dragStartOffset = manualOffset;
      el.style.cursor = "grabbing";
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
      isDragging = false;
      el.style.cursor = "grab";
      scheduleResume();
    };
    window.addEventListener("mousemove", onMove);
    window.addEventListener("mouseup", onUp);

    startAuto();
    return () => {
      cancelAnimationFrame(rafId);
      clearTimeout(autoTimer);
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mouseup", onUp);
    };
  }, []);

  return (
    <div
      style={{ width: "100%", overflow: "hidden", cursor: "grab" }}
      ref={carouselRef}
    >
      <style>{`
        .mob-rev-wrapper {
          display: flex;
          gap: 2rem;
          padding: 0.5rem 0 0.5rem 0;
          width: max-content;
          will-change: transform;
        }
      `}</style>
      <div className="mob-rev-wrapper">
        {/* Duplicate for seamless infinite scroll — same as desktop */}
        {[...reviewsData, ...reviewsData].map((r, i) => (
          <ReviewCard key={i} review={r} />
        ))}
      </div>
    </div>
  );
};

const FrameComponent5 = ({ className = "" }) => {
  const [openFaq, setOpenFaq] = useState(null);
  const faqs = [
    {
      q: "Do I need an appointment to visit?",
      a: "Walk-ins are welcome, but booking in advance helps reduce wait time and secures your preferred slot.",
    },
    {
      q: "How can I book an appointment?",
      a: "Use the Book a Test CTA, call support, or visit the front desk and our team will schedule it instantly.",
    },
    {
      q: "Do you accept health insurance?",
      a: "Yes, selected insurance plans are supported. Carry your policy details for fast confirmation.",
    },
    {
      q: "What are the hospital visiting hours?",
      a: "Our teams are available throughout working hours with priority handling for urgent requirements.",
    },
  ];

  const toggleFaq = (index) => {
    if (openFaq !== null && openFaq !== index) {
      setOpenFaq(null);
      setTimeout(() => setOpenFaq(index), 10);
    } else {
      setOpenFaq(openFaq === index ? null : index);
    }
  };

  return (
    <div className={`self-stretch flex flex-col max-w-full text-left text-[1.019rem] text-darkslateblue-100 font-poppins ${className}`}>

      {/* ── "REVIEWS FROM OUR PATIENTS" heading — matches DEPARTMENTS style ── */}
      <div className="self-stretch bg-ghostwhite pl-[1.5rem] pr-[3.25rem] pt-[3.75rem] pb-[0rem] text-[3.644rem] font-semibold text-darkslateblue-100">
        {/* PATIENT pill — same alignment as DEPARTMENTS pill */}
        <div className="flex items-start py-[0rem] px-[0rem] mb-[1.5rem]">
          <div className="rounded-[1.9876rem] bg-orange flex items-start pt-[1.018rem] px-[3.75rem] pb-[1.075rem] text-[1.313rem]">
            <h3 className="m-0 relative leading-[125.91%] font-medium font-[inherit] text-black">PATIENT</h3>
          </div>
        </div>
        {/* Heading — darkslateblue, small left padding */}
        <div className="font-semibold text-darkslateblue-100">
          {`REVIEWS FROM OUR `}
          <span>PATIENTS</span>
        </div>
      </div>

      {/* ── ghostwhite block: carousel + gap + FAQ + GET IN TOUCH ── */}
      <div className="self-stretch bg-ghostwhite flex flex-col items-start pl-[3.437rem] pr-[3.25rem] pb-[3rem] mq450:pl-[1.25rem] mq450:pr-[1.25rem]">

        {/* carousel — full bleed, breaks out of parent padding */}
        <div className="self-stretch pt-[4rem] pb-[0rem]" style={{ marginLeft: "-3.437rem", marginRight: "-3.25rem" }}>
          <ReviewCarousel />
        </div>

        {/* ↓↓ FAQ GAP FROM CAROUSEL: change mt-[Xrem] below to adjust gap between carousel and FAQ */}
        <section className="self-stretch flex flex-col items-start gap-[1rem] mt-[-4rem] text-left text-[3.031rem] text-darkslateblue-100 font-poppins">
          <h2 className="m-0 w-[11.694rem] relative text-[length:inherit] font-semibold font-[inherit] inline-block z-[1]">
            FAQ
          </h2>
          <div className="self-stretch flex flex-col items-start text-[1.819rem]">
            {faqs.map((item, index) => {
              const isOpen = openFaq === index;
              return (
                <div key={item.q} className="self-stretch border-b border-darkslateblue-100">
                  <button
                    type="button"
                    className="w-full border-none bg-transparent p-0 text-left cursor-pointer py-[0.7rem]"
                    onClick={() => toggleFaq(index)}
                  >
                    <div className="self-stretch flex items-center justify-between gap-[1rem]">
                      <div className="flex-1 flex flex-col items-start">
                        <h2 className="m-0 self-stretch relative text-[1.6rem] font-semibold font-[inherit] z-[1] mq450:text-[1.25rem]">
                          {item.q}
                        </h2>
                      </div>
                      <span
                        className="flex-shrink-0 w-[2.244rem] h-[2.244rem] rounded-num-50 bg-orange flex items-center justify-center text-[1.6rem] font-semibold text-darkslateblue-100 transition-transform duration-300"
                        style={{ transform: isOpen ? "rotate(45deg)" : "rotate(0deg)" }}
                      >
                        +
                      </span>
                    </div>
                  </button>
                  <div
                    style={{
                      display: "grid",
                      gridTemplateRows: isOpen ? "1fr" : "0fr",
                      transition: "grid-template-rows 0.35s cubic-bezier(0.4,0,0.2,1)",
                    }}
                  >
                    <div style={{ overflow: "hidden" }}>
                      <p className="m-0 pb-[0.8rem] pr-[0.5rem] text-[1.05rem] leading-[1.55] text-darkslateblue-100">
                        {item.a}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* ↓↓ GET IN TOUCH GAP FROM FAQ: change mt-[5rem] below to adjust gap between FAQ and GET IN TOUCH */}
        <section id="section-contact" className="self-stretch flex flex-col items-start mt-[4rem] text-left text-[2.988rem] text-darkslateblue-100 font-poppins">
          <div className="w-[23.106rem] h-[5.194rem] relative font-semibold inline-block shrink-0 max-w-full z-[2]">
            GET IN TOUCH
          </div>
          <div className="self-stretch flex flex-col items-start gap-[1.193rem] max-w-full">
            <div className="self-stretch rounded-num-24_4 bg-white border-darkslateblue-100 border-solid border-[1px] box-border flex items-start pt-[0.937rem] px-[1.187rem] pb-[0.812rem] max-w-full z-[3]">
              <input
                className="w-full [border:none] [outline:none] font-poppins text-[0.894rem] bg-[transparent] relative leading-[1.075rem] text-darkslateblue-100 text-left inline-block p-num-0 z-[4] shrink-0"
                placeholder="Name"
                type="text"
              />
            </div>
            <div className="self-stretch rounded-num-24_4 bg-white border-darkslateblue-100 border-solid border-[1px] box-border flex items-start pt-[1rem] px-[1.187rem] pb-[0.75rem] max-w-full z-[2]">
              <input
                className="w-full [border:none] [outline:none] font-poppins text-[0.894rem] bg-[transparent] relative leading-[1.075rem] text-darkslateblue-100 text-left inline-block p-num-0 z-[3] shrink-0"
                placeholder="Email"
                type="text"
              />
            </div>
            <div className="self-stretch rounded-num-24_4 bg-white border-darkslateblue-100 border-solid border-[1px] box-border flex items-start pt-[0.812rem] px-[1.187rem] pb-[3.062rem] max-w-full z-[2]">
              <input
                className="w-full [border:none] [outline:none] font-poppins text-[0.894rem] bg-[transparent] relative leading-[1.075rem] text-darkslateblue-100 text-left inline-block p-num-0 z-[3] shrink-0"
                placeholder="Send Us Message"
                type="text"
              />
            </div>
            <div className="w-full flex justify-center pt-[1.5rem] text-[1.194rem] text-white">
              <div className="rounded-num-29_6 bg-darkslateblue-100 flex items-center justify-center pt-[0.95rem] px-[1.562rem] pb-[0.937rem] cursor-pointer interactive-button-pop">
                <div className="relative z-[3] shrink-0">Send Us Message</div>
              </div>
            </div>
          </div>
        </section>

      </div>
    </div>
  );
};

FrameComponent5.propTypes = {
  className: PropTypes.string,
};

export default FrameComponent5;
