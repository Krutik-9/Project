import { useState, useRef, useEffect } from "react";
import DoctorCard from "./doctor-card";
import PropTypes from "prop-types";

const DoctorsPanel = ({ className = "" }) => {
 const [hoveredIndex, setHoveredIndex] = useState(null);
 const carouselRef = useRef(null);

 const doctorsData = [
 { name: "Om Pawar", role: "Heart Surgeon", image: "/ea6fe185f5a1f0aedae12d4a4a8dc05d-1@2x.png" },
 { name: "Dr. Priya", role: "Cardiologist", image: "/ea6fe185f5a1f0aedae12d4a4a8dc05d-1@2x.png" },
 { name: "Dr. Sharma", role: "Neurologist", image: "/ea6fe185f5a1f0aedae12d4a4a8dc05d-1@2x.png" },
 { name: "Dr. Gupta", role: "Orthopedic", image: "/ea6fe185f5a1f0aedae12d4a4a8dc05d-1@2x.png" },
 { name: "Dr. Singh", role: "Pediatrician", image: "/ea6fe185f5a1f0aedae12d4a4a8dc05d-1@2x.png" },
 ];

 const DoctorCardItem = ({ doctor, index }) => {
 const isHovered = hoveredIndex === index;
 const scale = isHovered ? 1.15 : hoveredIndex !== null ? 0.85 : 1;

 return (
 <div
 className="flex-shrink-0 transition-transform duration-300 ease-out"
 style={{
 transform: `scale(${scale})`,
 }}
 onMouseEnter={() => setHoveredIndex(index)}
 onMouseLeave={() => setHoveredIndex(null)}
 >
 <section className={`rounded-[23.2px] flex flex-col items-start p-8 box-border gap-3 h-auto z-[2] text-left text-[20.7px] text-darkslateblue-100 font-poppins transition-all duration-300 ${isHovered ? '[background:linear-gradient(150.99deg,_#d7e2ef,_#8baed6)]' : 'bg-white border border-gray-200'}`}>
 <div className="self-stretch rounded-[14px] [background:linear-gradient(135.19deg,_#e2e9fb,_#aec2db)] flex items-start pt-3 px-12 pb-0 box-border w-full h-auto gap-0 z-[3] shrink-0">
 <img
 className="flex-1 relative max-w-full overflow-hidden max-h-full object-cover block h-[260px] z-[4] shrink-0"
 loading="lazy"
 alt={doctor.name}
 src={doctor.image}
 />
 </div>
 <div className="self-stretch rounded-num-20 bg-white flex flex-col items-start pt-num-8 pb-5 pl-9 pr-8 box-border gap-4 w-full h-auto z-[3] shrink-0">
 <div className="w-full flex flex-col items-start h-auto gap-0 shrink-0">
 <div className="relative font-semibold block w-auto z-[4]">
 {doctor.name}
 </div>
 <div className="self-stretch relative text-[18px] block w-full h-auto z-[5]">
 {doctor.role}
 </div>
 </div>
 <div className="self-stretch flex items-start justify-between gap-5 w-full h-auto shrink-0">
 {/* Instagram */}
 <div className="h-12 w-12 relative block gap-0 items-start cursor-pointer" style={{ transition: "transform 0.2s ease" }} onMouseEnter={e => e.currentTarget.style.transform = "translateY(-5px)"} onMouseLeave={e => e.currentTarget.style.transform = "translateY(0px)"}>
 <div className="absolute top-[0px] left-[0px] rounded-num-50 bg-darkslateblue-100 w-full h-full block z-[4]" />
 <img className="absolute top-3 left-3 w-6 h-6 block gap-0 z-[5]" alt="instagram" src="/lets-icons-insta-light2.svg" />
 </div>
 {/* Facebook */}
 <div className="h-12 w-12 relative block gap-0 items-start cursor-pointer" style={{ transition: "transform 0.2s ease" }} onMouseEnter={e => e.currentTarget.style.transform = "translateY(-5px)"} onMouseLeave={e => e.currentTarget.style.transform = "translateY(0px)"}>
 <div className="absolute top-[0px] left-[0px] rounded-num-50 bg-white border-darkslateblue-100 border-solid border-[1px] box-border w-full h-full block z-[4]" />
 <img className="absolute top-2 left-2 w-8 h-8 block gap-0 z-[5]" alt="facebook" src="/proicons-facebook.svg" />
 </div>
 {/* WhatsApp */}
 <div className="h-12 w-12 relative block gap-0 items-start cursor-pointer" style={{ transition: "transform 0.2s ease" }} onMouseEnter={e => e.currentTarget.style.transform = "translateY(-5px)"} onMouseLeave={e => e.currentTarget.style.transform = "translateY(0px)"}>
 <div className="absolute top-[0px] left-[0px] rounded-num-50 bg-white border-darkslateblue-100 border-solid border-[1px] box-border w-full h-full block z-[4]" />
 <img className="absolute top-2 left-2 w-8 h-8 block gap-0 z-[5]" alt="whatsapp" src="/ic-round-whatsapp.svg" />
 </div>
 {/* Phone */}
 <div className="h-12 w-12 relative block gap-0 items-start cursor-pointer" style={{ transition: "transform 0.2s ease" }} onMouseEnter={e => e.currentTarget.style.transform = "translateY(-5px)"} onMouseLeave={e => e.currentTarget.style.transform = "translateY(0px)"}>
 <div className="absolute top-[0px] left-[0px] rounded-num-50 bg-white border-darkslateblue-100 border-solid border-[1px] box-border w-full h-full block z-[4]" />
 <img className="absolute top-2.5 left-2.5 w-7 h-7 block gap-0 z-[5]" alt="phone" src="/carbon-phone-voice2.svg" />
 </div>
 </div>
 </div>
 </section>
 </div>
 );
 };

 useEffect(() => {
   const el = carouselRef.current;
   if (!el) return;
   const wrapper = el.querySelector('.doc-carousel-wrapper');
   if (!wrapper) return;

   let manualOffset = 0;
   let animStart = null;
   let rafId = null;
   let autoTimer = null;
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
 <div
 className={`self-stretch flex flex-col items-start gap-[18px] max-w-full w-full h-auto shrink-0 text-left text-[18px] text-black font-poppins ${className}`}
 >
 <div className="rounded-num-25_5 bg-orange flex items-start py-num-14 px-11 box-border w-auto [align-self:unset] h-auto gap-0 z-[1]">
 <div className="relative leading-[125.91%] font-medium block w-auto [align-self:unset] h-auto z-[2] shrink-0">
 DOCTORS
 </div>
 </div>
 <div className="self-stretch flex flex-col items-end max-w-full w-full h-auto gap-[-37px]">
 <section className="self-stretch flex items-start justify-between gap-5 max-w-full w-full h-auto text-left text-num-50 text-darkslateblue-100 font-poppins mq1350:flex-wrap mq1350:gap-5">
 <h1 className="m-0 h-num-150 relative text-[length:inherit] font-semibold font-[inherit] block min-w-num-578 max-w-full w-auto [align-self:unset] z-[1] mq450:text-[30px] mq800:text-num-40 mq800:min-w-full mq1350:flex-1">
 MEET OUR SPECIALIZED
 <br />
 <span className="leading-[104.73%]">MEDICAL TEAM</span>
 </h1>
 <div className="flex flex-col items-start pt-num-15 px-num-0 pb-num-0 box-border max-w-full w-auto [align-self:unset] h-auto gap-0 text-[20px]">
 <div className="relative block w-auto [align-self:unset] h-auto z-[1] mq450:text-num-16">
 A Dedicated Team of Expert Doctors, Committed to
 <br />
 <span className="leading-num-30">Your Care</span>
 </div>
 </div>
 </section>

 {/* Carousel Container */}
 <div className="flex items-center justify-center py-num-0 pl-num-0 pr-num-0 box-border h-auto gap-0 mt-[10px] relative" style={{width: "calc(100% + 134px)", marginLeft: "-67px", marginRight: "-67px"}}>
 <style>{`
   .doc-carousel-container {
     overflow: hidden;
     width: 100%;
     cursor: grab;
     -ms-overflow-style: none;
     scrollbar-width: none;
   }
   .doc-carousel-container::-webkit-scrollbar { display: none; }
   .doc-carousel-wrapper {
     display: flex;
     gap: 2rem;
     padding: 1.5rem 0;
     will-change: transform;
   }
 `}</style>
 <div className="doc-carousel-container w-full" ref={carouselRef}>
   <div className="doc-carousel-wrapper flex">
     {doctorsData.map((doctor, index) => (
       <DoctorCardItem key={`first-${index}`} doctor={doctor} index={index} />
     ))}
     {doctorsData.map((doctor, index) => (
       <DoctorCardItem key={`second-${index}`} doctor={doctor} index={index} />
     ))}
   </div>
 </div>
 </div>
 </div>
 </div>
 );
};

DoctorsPanel.propTypes = {
 className: PropTypes.string,
};

export default DoctorsPanel;
