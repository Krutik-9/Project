import TestimonialBubble from "./testimonial-bubble";
import PropTypes from "prop-types";

const TestimonialCard = ({ className = "" }) => {
 return (
 <div
 className={`h-num-346 w-num-483 !m-0 absolute right-[-263px] bottom-[0px] flex items-end justify-end pt-num-18 px-num-5 pb-num-144 box-border isolate gap-[-216px] shrink-0 text-left text-num-25 text-darkslateblue-100 font-poppins ${className}`}
 >
 <div className="self-stretch w-num-216 flex flex-col items-start h-auto gap-0 shrink-0">
 <div className="self-stretch flex items-start w-full h-auto gap-[-216px]">
 <div className="w-num-216 flex items-start relative isolate h-auto gap-0">
 <div className="flex-1 relative font-semibold block h-auto z-[5] shrink-0 mq450:text-[20px]">
 Komal Mallav
 </div>
 <TestimonialBubble />
 </div>
 <div className="flex flex-col items-start pt-num-31 px-num-0 pb-num-0 box-border w-auto [align-self:unset] h-auto gap-0 ml-[-216px] relative text-num-15">
 <div className="relative leading-num-18 font-medium block w-auto [align-self:unset] h-auto z-[6]">
 Interior Designer
 </div>
 </div>
 </div>
 </div>
 <div className="w-[71px] rounded-num-10_5 bg-orange flex items-start py-num-3 px-num-13 box-border h-auto gap-0 z-[5] ml-[-216px] relative shrink-0 text-num-12 text-black">
 <div className="w-[27px] relative leading-[125.91%] font-medium block h-auto z-[6] shrink-0">
 Nagpur
 </div>
 </div>
 <div className="h-full w-full absolute !m-0 top-[0px] right-[0px] bottom-[0px] left-[0px] block gap-0 items-start shrink-0">
 <img
 className="absolute h-full w-full top-[0px] right-[0px] bottom-[0px] left-[0px] max-w-full overflow-hidden max-h-full [background:linear-gradient(146.23deg,_#eff3fe,_#b4c7df)] block z-[2]"
 alt= ""
 src="/Vector-3.svg"
 />
 <div className="absolute top-[222px] left-[456px] w-[19px] h-num-19 block gap-0 items-start">
 <div className="absolute top-[0px] left-[0px] rounded-num-50 bg-orange w-full h-full block z-[3]" />
 <div className="absolute top-[7px] left-[7px] rounded-num-50 bg-white w-[5px] h-num-5 block z-[5]" />
 </div>
 </div>
 </div>
 );
};

TestimonialCard.propTypes = {
 className: PropTypes.string,
};

export default TestimonialCard;
