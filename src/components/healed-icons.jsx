import PropTypes from "prop-types";

const HealedIcons = ({ className = "" }) => {
 return (
 <div
 className={`w-[760px] h-[1801.7px] absolute !m-0 top-[-432.9px] right-[0px] block gap-0 items-start shrink-0 ${className}`}
 >
 <img
 className="absolute top-[0px] left-[415px] [filter:blur(375px)] w-num-404_2 h-num-1009_8 bg-darkslateblue-400 block shrink-0"
 alt= ""
 src="/Sites-All.svg"
 style={{pointerEvents:"none",userSelect:"none"}}
 />
 <img
 className="absolute top-[791.9px] left-[558px] [filter:blur(375px)] w-num-404_2 h-num-1009_8 bg-darkslateblue-300 block z-[1] shrink-0"
 alt= ""
 src="/Sites-All.svg"
 style={{pointerEvents:"none",userSelect:"none"}}
 />
 <section className="absolute top-[609.9px] left-[0px] w-[693px] h-num-600 block gap-0 items-start shrink-0 text-left text-num-93_7 text-darkslateblue-200 font-poppins">
 <div className="absolute h-num-600 top-[0px] bottom-[0px] left-[0px] rounded-num-190_5 [background:linear-gradient(180deg,_#e7f0f9,_#98b1d7)] w-num-348 block gap-0 items-start z-[1]">
 <div className="absolute top-[0px] left-[0px] w-full h-full block gap-0 items-start">
 <img
 className="absolute top-[160px] left-[0px] rounded-num-174 w-num-348 h-[440px] object-cover block z-[3]"
 loading="lazy"
 alt= ""
 src="/Background@2x.png"
 />
 <div className="absolute top-[0px] left-[0px] rounded-num-190_5 [background:linear-gradient(180deg,_rgba(231,_240,_249,_0),_rgba(152,_177,_215,_0.5))] w-full h-full block z-[4]" />
 <h2 className="m-0 absolute top-[100px] left-[46px] text-[length:inherit] leading-num-111 font-semibold font-[inherit] block w-[300px] h-num-111 z-[5] mq450:text-num-28 mq450:leading-[44px] mq800:text-num-47 mq800:leading-[67px]" style={{color:"rgba(0, 77, 165, 0.28)"}}>
 ELIOS
 </h2>
 <h3 className="m-0 absolute top-[203px] left-[53px] text-num-24 font-semibold font-[inherit] block min-w-num-114 w-[114px] h-num-37 z-[6] mq450:text-num-19" style={{color:"rgba(0, 77, 165, 0.28)"}}>
 HOSPITAL
 </h3>
 </div>
 </div>
 <div className="absolute top-[0px] left-[0px] rounded-tl-num-174 rounded-tr-num-0 rounded-br-num-0 rounded-bl-[172px] [background:linear-gradient(180deg,_#e7f0f9,_rgba(152,_177,_215,_0))] w-full h-full block z-[2]" />
 <div className="absolute top-[62px] left-[498px] [backdrop-filter:blur(12.6px)] rounded-num-9 bg-gray-200 w-[148px] h-num-62 block gap-0 items-start z-[3] text-[24.1px] text-black">
 <div className="absolute top-[8px] left-[4px] w-[46px] h-num-46 block gap-0 items-start">
 <div className="absolute top-[0px] left-[0px] rounded-num-50 bg-white w-full h-full block z-[4]" />
 <img
 className="absolute top-[11px] left-[11px] w-6 h-6 block gap-0 z-[5]"
 alt= ""
 src="/covid-quarantine-place-hospital.svg"
 />
 </div>
 <h2 className="m-0 absolute top-[6.1px] left-[58px] text-[length:inherit] font-medium font-[inherit] block min-w-[55px] z-[4] mq450:text-num-19">
 1000
 </h2>
 <div className="absolute top-[34px] left-[58px] text-[11.6px] text-darkslategray-100 block min-w-[78px] z-[5]">
 Healed Lungs
 </div>
 </div>
 </section>
 <div className="absolute top-[480.9px] left-[419px] w-[55px] h-num-55 block gap-0 items-start shrink-0 cursor-pointer"
   onMouseEnter={e=>{const bg=e.currentTarget.querySelector(".profile-bg");if(bg)bg.style.background="#1a3a8f"}}
   onMouseLeave={e=>{const bg=e.currentTarget.querySelector(".profile-bg");if(bg)bg.style.background="linear-gradient(180deg, #59a4f7, #0552aa)"}}
 >
   <div className="profile-bg absolute top-[0px] left-[0px] rounded-num-50 w-full h-full block z-[1]" style={{background:"linear-gradient(180deg, #59a4f7, #0552aa)",transition:"background 0.25s ease"}} />
   <img
     className="cursor-pointer [border:none] p-num-0 bg-[transparent] absolute top-[9px] left-[9px] w-9 h-9 block gap-0 z-[2]"
     alt= ""
     src="/iconamoon-profile-thin.svg"
   />
 </div>
 </div>
 );
};

HealedIcons.propTypes = {
 className: PropTypes.string,
};

export default HealedIcons;
