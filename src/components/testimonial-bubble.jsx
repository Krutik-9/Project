import { useMemo } from "react";
import PropTypes from "prop-types";

const TestimonialBubble = ({
 className = "",
 frameDivBottom,
 frameDivLeft,
 frameDivTop,
 frameDivRight,
}) => {
 const frameDivStyle = useMemo(() => {
 return {
 bottom: frameDivBottom,
 left: frameDivLeft,
 top: frameDivTop,
 right: frameDivRight,
 };
 }, [frameDivBottom, frameDivLeft, frameDivTop, frameDivRight]);

 return (
 <div
 className={`h-num-181_4 w-num-306_7 absolute !m-0 bottom-[-129.4px] left-[-100.7px] block gap-0 items-start shrink-0 text-left text-num-15 text-darkslateblue-100 font-poppins ${className}`}
 style={frameDivStyle}
 >
 <img
 className="absolute top-[0px] left-[0px] w-full h-full [background:linear-gradient(179.77deg,_#fff,_rgba(196,_211,_231,_0))] block z-[4]"
 loading="lazy"
 alt= ""
 src="/Vector-4.svg"
 />
 <div className="absolute top-[62px] left-[100.7px] flex flex-col items-start gap-2.5 w-auto [align-self:unset] h-auto">
 <div className="w-num-191 h-px relative border-darkslateblue-100 border-solid border-t-[1px] box-border block border-[1px] z-[5]" />
 <div className="relative leading-num-18 block w-auto [align-self:unset] h-auto z-[5]">
 Outstanding service and <br />
 compassionate care <br />
 throughout my treatment,
 <br />
 making me feel safe and <br />
 supported.
 </div>
 </div>
 </div>
 );
};

TestimonialBubble.propTypes = {
 className: PropTypes.string,

 /** Style props */
 frameDivBottom: PropTypes.string,
 frameDivLeft: PropTypes.string,
 frameDivTop: PropTypes.string,
 frameDivRight: PropTypes.string,
};

export default TestimonialBubble;
