import { useMemo } from "react";
import PropTypes from "prop-types";

const DepartmentsSecurity = ({
 className = "",
 departmentsSecurityPadding,
 prop,
 arcticonsemojiDepartmentStore,
 arcticonsemojiDepartmentStoWidth,
 arcticonsemojiDepartmentStoHeight,
 coreDepartments,
 availableDiagnosticSpecialties,
 availableDiagnosticSpecialtiWidth,
 availableDiagnosticSpecialtiDisplay,
}) => {
 const departmentsSecurityStyle = useMemo(() => {
 return {
 padding: departmentsSecurityPadding,
 };
 }, [departmentsSecurityPadding]);

 const arcticonsemojiDepartmentStoStyle = useMemo(() => {
 return {
 width: arcticonsemojiDepartmentStoWidth,
 height: arcticonsemojiDepartmentStoHeight,
 };
 }, [arcticonsemojiDepartmentStoWidth, arcticonsemojiDepartmentStoHeight]);

 const availableDiagnosticSpecialtiStyle = useMemo(() => {
 return {
 width: availableDiagnosticSpecialtiWidth,
 display: availableDiagnosticSpecialtiDisplay,
 };
 }, [availableDiagnosticSpecialtiWidth, availableDiagnosticSpecialtiDisplay]);

 return (
 <div
 data-anim="scale" className={`anim-d5 w-num-312 rounded-num-20 bg-aliceblue flex flex-col items-start pt-num-12 pb-num-43 pl-num-19 pr-num-18 box-border gap-5 h-auto text-left text-[20px] text-darkslateblue-100 font-poppins transition-all duration-300 hover:[background:linear-gradient(116.77deg,_#f0f4ff,_#b1c5dd)] hover:shadow-lg hover:scale-105 hover:-translate-y-1 cursor-pointer ${className}`}
 style={departmentsSecurityStyle}
 >
 <div className="self-stretch flex flex-col items-start gap-2 w-full h-auto shrink-0">
 <div className="self-stretch flex items-start justify-between gap-5 w-full h-auto">
 <div className="flex flex-col items-start pt-num-13 px-num-0 pb-num-0 box-border w-auto [align-self:unset] h-auto gap-0">
 <h3 className="m-0 relative text-[length:inherit] font-normal font-[inherit] block w-auto [align-self:unset] h-auto z-[1] mq450:text-num-16">
 {prop}
 </h3>
 </div>
 <div className="h-num-55 w-[55px] relative block gap-0 items-start">
 <div className="absolute top-[0px] left-[0px] rounded-num-50 bg-white w-full h-full block z-[1]" />
 <img
 className="cursor-pointer [border:none] p-num-0 bg-[transparent] absolute top-[14px] left-[11px] w-[30px] h-num-30 block gap-0 z-[2]"
 alt= ""
 src={arcticonsemojiDepartmentStore}
 style={arcticonsemojiDepartmentStoStyle}
 />
 </div>
 </div>
 <h3 className="m-0 w-num-220 relative text-[length:inherit] font-semibold font-[inherit] block h-auto z-[1] mq450:text-num-16">
 {coreDepartments}
 </h3>
 </div>
 <div
 className="w-[245px] relative text-num-15 leading-num-18 block h-auto z-[1] shrink-0"
 style={availableDiagnosticSpecialtiStyle}
 >
 {availableDiagnosticSpecialties}
 </div>
 </div>
 );
};

DepartmentsSecurity.propTypes = {
 className: PropTypes.string,
 prop: PropTypes.string,
 arcticonsemojiDepartmentStore: PropTypes.string,
 coreDepartments: PropTypes.string,
 availableDiagnosticSpecialties: PropTypes.string,

 /** Style props */
 departmentsSecurityPadding: PropTypes.string,
 arcticonsemojiDepartmentStoWidth: PropTypes.string,
 arcticonsemojiDepartmentStoHeight: PropTypes.string,
 availableDiagnosticSpecialtiWidth: PropTypes.string,
 availableDiagnosticSpecialtiDisplay: PropTypes.string,
};

export default DepartmentsSecurity;
