import TestimonialBubble from "./testimonial-bubble";
import PropTypes from "prop-types";

const DesktopView = ({ className = "" }) => {
 return (
 <section
 className={`w-num-271 !m-0 absolute top-[4603px] left-[1273px] flex items-start isolate h-auto gap-0 shrink-0 text-left text-num-25 text-darkslateblue-100 font-poppins ${className}`}
 >
 <img
 className="flex-1 relative max-w-full overflow-hidden max-h-full object-cover block h-num-387 z-[3] shrink-0"
 alt= ""
 src="/86f92569efb46d1f956493a9edfbb8cb-4@2x.png"
 />
 <div className="w-[116px] !m-0 absolute bottom-[0px] left-[51px] flex flex-col items-start pt-num-18 pb-num-144 pl-[262px] pr-num-0 box-border isolate gap-[114px] h-auto shrink-0">
 <TestimonialBubble
 frameDivBottom="unset"
 frameDivLeft="unset"
 frameDivTop="11px"
 frameDivRight="-352px"
 />
 <div className="w-num-216 flex items-start h-auto gap-[-216px] shrink-0">
 <div className="w-num-216 relative font-semibold block shrink-0 h-auto z-[5] mq450:text-[20px]">
 Komal Mallav
 </div>
 <div className="flex flex-col items-start pt-num-31 px-num-0 pb-num-0 box-border w-auto [align-self:unset] h-auto gap-0 ml-[-216px] relative text-num-15">
 <div className="relative leading-num-18 font-medium block w-auto [align-self:unset] h-auto z-[6]">
 Interior Designer
 </div>
 </div>
 </div>
 <div className="rounded-num-10_5 bg-orange flex items-start py-num-3 pl-num-13 pr-num-12 box-border w-auto [align-self:unset] h-auto gap-0 z-[5] shrink-0 text-num-12 text-black">
 <div className="relative leading-[125.91%] font-medium block w-auto [align-self:unset] h-auto z-[6] shrink-0">
 Nagpur
 </div>
 </div>
 <div className="w-num-483 h-num-346 absolute !m-0 top-[0px] right-[-367px] bottom-[0px] block gap-0 items-start shrink-0">
 <img
 className="absolute top-[0px] left-[0px] w-full h-full [background:linear-gradient(146.23deg,_#eff3fe,_#b4c7df)] block z-[2]"
 alt= ""
 src="/Vector-3.svg"
 />
 <div className="absolute top-[222px] left-[456px] w-[19px] h-num-19 block gap-0 items-start">
 <div className="absolute top-[0px] left-[0px] rounded-num-50 bg-orange w-full h-full block z-[3]" />
 <div className="absolute top-[7px] left-[7px] rounded-num-50 bg-white w-[5px] h-num-5 block z-[5]" />
 </div>
 </div>
 </div>
 <img
 className="h-num-213 w-num-468_5 absolute !m-0 right-[-246.5px] bottom-[-97px] [background:linear-gradient(260.61deg,_#ffb400,_#f4f7ff)] block z-[4] shrink-0"
 alt= ""
 src="/Vector-14.svg"
 />
 </section>
 );
};

DesktopView.propTypes = {
 className: PropTypes.string,
};

export default DesktopView;
