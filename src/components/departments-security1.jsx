import { useMemo } from "react";
import PropTypes from "prop-types";

const DepartmentsSecurity1 = ({
 className = "",
 departmentsSecurityPadding,
 prop,
 streamlineFreehandrolePlaying,
 streamlineFreehandrolePlayiTop,
 streamlineFreehandrolePlayiLeft,
 streamlineFreehandrolePlayiWidth,
 streamlineFreehandrolePlayiHeight,
 advancedEquipment,
 modernApprovedDiagnosticMachine,
}) => {
 const departmentsSecurity1Style = useMemo(() => {
 return {
 padding: departmentsSecurityPadding,
 };
 }, [departmentsSecurityPadding]);

 const streamlineFreehandrolePlayiIconStyle = useMemo(() => {
 return {
 top: streamlineFreehandrolePlayiTop,
 left: streamlineFreehandrolePlayiLeft,
 width: streamlineFreehandrolePlayiWidth,
 height: streamlineFreehandrolePlayiHeight,
 };
 }, [
 streamlineFreehandrolePlayiTop,
 streamlineFreehandrolePlayiLeft,
 streamlineFreehandrolePlayiWidth,
 streamlineFreehandrolePlayiHeight,
 ]);

 return (
 <div
 data-anim="scale" className={`anim-d2 w-num-312 rounded-num-20 bg-aliceblue flex flex-col items-start pt-num-12 pb-num-43 pl-num-19 pr-num-11 box-border gap-5 h-auto text-left text-[20px] text-darkslateblue-100 font-poppins transition-all duration-300 hover:[background:linear-gradient(116.77deg,_#f0f4ff,_#b1c5dd)] hover:shadow-lg hover:scale-105 hover:-translate-y-1 cursor-pointer ${className}`}
 style={departmentsSecurity1Style}
 >
 <div className="self-stretch flex flex-col items-start gap-2 w-full h-auto shrink-0">
 <div className="self-stretch flex items-start justify-between py-num-0 pl-num-0 pr-num-7 box-border gap-5 w-full h-auto">
 <div className="flex flex-col items-start pt-num-13 px-num-0 pb-num-0 box-border w-auto [align-self:unset] h-auto gap-0">
 <h3 className="m-0 relative text-[length:inherit] font-normal font-[inherit] block w-auto [align-self:unset] h-auto z-[2] mq450:text-num-16">
 {prop}
 </h3>
 </div>
 <div className="h-num-55 w-[55px] relative block gap-0 items-start">
 <div className="absolute top-[0px] left-[0px] rounded-num-50 bg-white w-full h-full block z-[2]" />
 <img
 className="cursor-pointer [border:none] p-num-0 bg-[transparent] absolute top-[14px] left-[14px] w-7 h-7 block gap-0 z-[3]"
 alt= ""
 src={streamlineFreehandrolePlaying}
 style={streamlineFreehandrolePlayiIconStyle}
 />
 </div>
 </div>
 <h3 className="m-0 self-stretch relative text-[length:inherit] font-semibold font-[inherit] block w-full h-auto z-[2] mq450:text-num-16">
 {advancedEquipment}
 </h3>
 </div>
 <div className="flex items-start py-num-0 px-num-2 box-border w-auto [align-self:unset] h-auto gap-0 shrink-0 text-num-15">
 <div className="relative leading-num-18 block w-auto [align-self:unset] h-auto z-[2]">
 {modernApprovedDiagnosticMachine}
 </div>
 </div>
 </div>
 );
};

DepartmentsSecurity1.propTypes = {
 className: PropTypes.string,
 prop: PropTypes.string,
 streamlineFreehandrolePlaying: PropTypes.string,
 advancedEquipment: PropTypes.string,
 modernApprovedDiagnosticMachine: PropTypes.string,

 /** Style props */
 departmentsSecurityPadding: PropTypes.string,
 streamlineFreehandrolePlayiTop: PropTypes.string,
 streamlineFreehandrolePlayiLeft: PropTypes.string,
 streamlineFreehandrolePlayiWidth: PropTypes.string,
 streamlineFreehandrolePlayiHeight: PropTypes.string,
};

export default DepartmentsSecurity1;
