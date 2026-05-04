import PropTypes from "prop-types";

const HeroSection = ({ className = "" }) => {
 return (
 <div
 className={`absolute top-[1084.1px] left-[0px] [background:linear-gradient(180deg,_#fff,_rgba(232,_239,_246,_0))] w-full flex items-end pt-[110.4px] px-num-37 pb-[41.6px] box-border gap-8 max-w-full h-auto z-[2] mq800:gap-4 mq1350:flex-wrap ${className}`}
 >
 <section data-anim="left" className="flex items-start relative isolate min-w-[726px] max-w-full w-auto [align-self:unset] h-auto gap-0 shrink-0 text-left text-num-25 text-black font-poppins mq1125:min-w-full mq1350:flex-1">
 <div className="h-[447px] w-[663px] absolute !m-0 bottom-[0px] left-[30px] rounded-[43px] [background:linear-gradient(116.14deg,_#dde6f0,_#81a7d3)] block z-[3]" />
 <div className="flex-1 flex items-start justify-end pt-num-111 px-[74px] pb-[26px] box-border bg-[url('/public/2-4@2x.png')] bg-cover bg-no-repeat bg-[top] max-w-full h-auto gap-0 z-[4] mq450:pl-num-20 mq450:pr-num-20 mq450:box-border">
 <div className="[backdrop-filter:blur(20px)] rounded-[19px] bg-gray-300 flex flex-col items-start pt-num-18 px-num-11 pb-num-43 box-border gap-[58px] w-auto [align-self:unset] h-auto z-[5] shrink-0">
 <div className="flex items-end pt-num-0 px-num-0 pb-num-21 box-border gap-[19px] w-auto [align-self:unset] h-auto shrink-0">
 <div className="h-num-55 w-[55px] relative block gap-0 items-start">
 <div className="absolute top-[0px] left-[0px] rounded-num-50 bg-darkslateblue-100 w-full h-full block z-[6]" />
 <img
 className="cursor-pointer [border:none] p-num-0 bg-[transparent] absolute top-[5px] left-[5px] w-[46px] h-num-46 block gap-0 z-[7]"
 alt= ""
 src="/ic-baseline-plus.svg"
 />
 </div>
 <div className="flex flex-col items-start justify-end pt-num-0 px-num-0 pb-[1.5px] box-border w-auto [align-self:unset] h-auto gap-0">
 <div className="rounded-[25.2px] bg-white flex items-start pt-num-6 px-num-29 pb-[6.5px] box-border w-auto [align-self:unset] h-auto gap-0 z-[6]">
 <h2 className="m-0 relative text-[length:inherit] font-normal font-[inherit] block w-auto [align-self:unset] h-auto z-[7] shrink-0 mq450:text-[20px]">
 ELIOS
 </h2>
 </div>
 </div>
 </div>
 <div className="flex flex-col items-start w-auto [align-self:unset] h-auto gap-[-10px] shrink-0 text-darkslateblue-100">
 <h2 className="m-0 relative text-[length:inherit] font-medium font-[inherit] block w-auto [align-self:unset] h-auto z-[6] mq450:text-[20px]">
 FROM
 </h2>
 <h3 className="m-0 relative text-[20px] font-light font-[inherit] text-black block w-auto [align-self:unset] h-auto z-[7] mt-[-10px] mq450:text-num-16">
 5|05|2025
 </h3>
 </div>
 <div className="flex items-start py-num-0 pl-num-5 pr-num-0 box-border w-auto [align-self:unset] h-auto gap-0 shrink-0 text-[18px]">
 <div className="relative leading-[125.91%] font-medium block w-auto [align-self:unset] h-auto z-[6]">
 Caring for Life, Every <br />
 Day With Compassion <br />
 and Excellence.
 </div>
 </div>
 </div>
 </div>
 </section>
 <section id="about-us-content" data-anim="right" className="flex flex-col items-start pt-num-0 px-num-0 pb-num-43 box-border min-w-num-578 max-w-full w-auto [align-self:unset] h-auto gap-0 shrink-0 text-left text-[18px] text-black font-poppins mq800:min-w-full mq1350:flex-1">
 <div className="self-stretch flex flex-col items-start gap-[25px] max-w-full w-full h-auto">
 <div className="rounded-num-25_5 bg-orange flex items-start py-num-14 px-num-43 box-border w-auto [align-self:unset] h-auto gap-0 z-[3]">
 <div className="relative leading-[125.91%] font-medium block w-auto [align-self:unset] h-auto z-[4] shrink-0">
 ABOUT US
 </div>
 </div>
 <div className="self-stretch flex flex-col items-start gap-[21px] max-w-full w-full h-auto text-num-50 text-darkslateblue-100">
 <div className="self-stretch flex flex-col items-start max-w-full w-full h-auto gap-0">
 <h2 className="m-0 self-stretch relative text-[length:inherit] leading-num-68 font-semibold font-[inherit] block w-full h-auto z-[3] mq450:text-[30px] mq450:leading-[41px] mq800:text-num-40 mq800:leading-[54px]">
 YOUR ELIOS HOPSITAL
 </h2>
 <div className="relative text-[20px] block max-w-full w-auto [align-self:unset] h-auto z-[4] mq450:text-num-16">
 We provide trusted, compassionate healthcare with <br />
 modern facilities and a patient-focused approach, <br />
 ensuring quality care and comfort at every step.
 </div>
 </div>
 <div className="w-[497px] flex items-end gap-[29px] max-w-full h-auto text-[18px] text-black mq800:flex-wrap">
 <button
 className="cursor-pointer [border:none] py-num-0 pl-num-0 pr-num-10 bg-[transparent] flex-1 flex flex-col items-start box-border min-w-[159px] h-auto gap-0"
 onClick={() => { const el = document.getElementById("section-departments"); if(el) el.scrollIntoView({behavior:"smooth",block:"start"}); }}
 >
 <div
   className="self-stretch rounded-num-31 bg-darkslateblue-100 flex items-start py-num-16 px-num-28 box-border relative isolate w-full h-auto gap-0 z-[3]"
   style={{transition:"transform 0.22s cubic-bezier(0.22,1,0.36,1),background 0.22s,box-shadow 0.22s"}}
   onMouseEnter={e=>{e.currentTarget.style.transform="translateY(-4px)";e.currentTarget.style.background="#1a3a8f";e.currentTarget.style.boxShadow="0 10px 28px rgba(0,77,165,0.28)"}}
   onMouseLeave={e=>{e.currentTarget.style.transform="none";e.currentTarget.style.background="";e.currentTarget.style.boxShadow="none"}}
 >
 <h3 className="m-0 relative text-[20px] font-normal font-poppins text-white text-left block w-auto [align-self:unset] h-auto z-[4] shrink-0">
 Learn More
 </h3>
 <img
 className="w-[34.5px] absolute !m-0 right-[23.5px] bottom-[12.5px] max-h-full object-contain block h-num-34_5 gap-0 z-[4] shrink-0"
 loading="lazy"
 alt= ""
 src="/line-md-arrow-left4@2x.png"
 />
 </div>
 </button>
 <button className="cursor-pointer [border:none] pt-num-0 px-num-0 pb-num-15 bg-[transparent] flex flex-col items-start justify-end box-border w-auto [align-self:unset] h-auto gap-0">
 <div className="flex items-start relative isolate w-auto [align-self:unset] h-auto gap-0">
 <div className="h-[61px] w-[57px] absolute !m-0 right-[-1px] bottom-[-38.28px] rounded-t-num-9 rounded-b-num-28_5 bg-lavender-100 [transform:rotate(-36.97deg)] [transform-origin:0_0] block z-[3] shrink-0" />
 <img
 className="w-8 relative max-h-full block h-8 gap-0 z-[4] shrink-0"
 alt= ""
 src="/carbon-phone-voice3.svg"
 />
 </div>
 </button>
 <div className="flex flex-col items-start justify-end pt-num-0 px-num-0 pb-num-5 box-border w-auto [align-self:unset] h-auto gap-0">
 <div className="flex flex-col items-start w-auto [align-self:unset] h-auto gap-0">
 <div className="relative leading-[125.91%] font-medium block shrink-0 w-auto [align-self:unset] h-auto z-[3]">
 For Any Questions
 </div>
 <div className="flex items-start pt-num-0 px-num-0 pb-num-0 box-border w-auto [align-self:unset] h-auto gap-0 text-[20px]">
 <h3 className="mt-[-3px] m-0 relative text-[length:inherit] font-normal font-[inherit] block shrink-0 w-auto [align-self:unset] h-auto z-[4] mq450:text-num-16">
 +9960513453
 </h3>
 </div>
 </div>
 </div>
 </div>
 </div>
 </div>
 </section>
 </div>
 );
};

HeroSection.propTypes = {
 className: PropTypes.string,
};

export default HeroSection;
