import PropTypes from "prop-types";

const DnaTestingSection = ({ className = "" }) => {
 return (
 <div
 className={`self-stretch flex items-start gap-[20.4px] max-w-full w-full h-auto shrink-0 mq1350:flex-wrap ${className}`}
 >
 <section data-anim="left" className="flex-1 flex flex-col items-start py-num-0 pl-num-0 pr-num-30 box-border relative isolate gap-[368px] max-w-full h-auto text-left text-num-50 text-darkslateblue-100 font-poppins mq800:min-w-full">
 <img
 className="w-full h-full absolute !m-0 top-[0px] right-[0px] bottom-[0px] left-[0px] max-w-full overflow-hidden max-h-full object-cover block z-[1] shrink-0"
 alt= ""
 src="/Mask-group@2x.png"
 />
 <div className="w-[582px] flex items-start py-num-0 px-num-2 box-border max-w-full h-auto gap-0 shrink-0">
 <h1 className="m-0 h-num-150 flex-1 relative text-[length:inherit] font-semibold font-[inherit] block max-w-full z-[2] mq450:text-[30px] mq800:text-num-40">
 WE OFFER PRO DNA
 <br />
 <span className="leading-[100%]">TESTING</span>
 </h1>
 </div>
 <div className="self-stretch flex items-start justify-between gap-5 w-full h-auto shrink-0 text-[20px] text-black mq800:flex-wrap mq800:gap-5">
 <div className="flex flex-col items-start pt-num-22 px-num-0 pb-num-0 box-border w-auto [align-self:unset] h-auto gap-0">
 <div className="self-stretch rounded-num-31 bg-white flex items-start py-num-7 pl-num-14 pr-num-10 box-border gap-2 w-full h-auto z-[2] mq450:flex-wrap">
 <div className="flex flex-col items-start pt-num-9 px-num-0 pb-num-0 box-border w-auto [align-self:unset] h-auto gap-0 shrink-0">
 <h3 className="m-0 relative text-[length:inherit] font-semibold font-[inherit] block w-auto [align-self:unset] h-auto z-[3] mq450:text-num-16">
 DNA REPORTS: 5:5K
 </h3>
 </div>
 <div className="h-12 w-12 relative block gap-0 items-start shrink-0">
 <div className="absolute top-[0px] left-[0px] rounded-num-50 bg-darkslateblue-100 w-full h-full block z-[3]" />
 <img
 className="absolute top-[11px] left-[11px] w-[26px] h-num-26 block gap-0 z-[4]"
 loading="lazy"
 alt= ""
 src="/oui-app-reporting.svg"
 />
 </div>
 </div>
 </div>
 <div className="rounded-num-28_5 bg-white flex items-start pt-num-7 pb-num-6 pl-num-18 pr-num-7 box-border gap-3.5 w-auto [align-self:unset] h-auto z-[2] cursor-pointer" style={{position:"relative",top:"0px",transition:"top 0.3s cubic-bezier(0.22,1,0.36,1),box-shadow 0.3s"}} onMouseEnter={e=>{e.currentTarget.style.top="-10px";e.currentTarget.style.boxShadow="0 16px 36px rgba(5,82,170,0.18)"}} onMouseLeave={e=>{e.currentTarget.style.top="0px";e.currentTarget.style.boxShadow="none"}}>
 <div className="flex flex-col items-start pt-num-8 px-num-0 pb-num-0 box-border w-auto [align-self:unset] h-auto gap-0 shrink-0">
 <h3 className="m-0 relative text-[length:inherit] font-normal font-[inherit] block w-auto [align-self:unset] h-auto z-[3] mq450:text-num-16">
 Get Started
 <br />
 </h3>
 </div>
 <div className="h-11 w-11 relative block gap-0 items-start shrink-0">
 <div className="absolute top-[0px] left-[0px] rounded-num-50 bg-orange w-full h-full block z-[3]" />
 <img
 className="absolute top-[6px] left-[3px] w-[34.5px] h-num-34_5 object-contain block gap-0 z-[4]"
 alt= ""
 src="/line-md-arrow-left@2x.png"
 />
 </div>
 </div>
 </div>
 </section>
 <section data-anim="right" className="flex flex-col items-start gap-5 min-w-[497px] max-w-full w-auto [align-self:unset] h-auto text-left text-[30px] text-black font-poppins mq800:min-w-full mq1350:flex-1">
 <div className="self-stretch rounded-num-38 [background:linear-gradient(108.68deg,_#dae4f0,_#85aad4)] flex items-start pt-[163px] px-num-30 pb-num-38 box-border max-w-full w-full h-auto gap-0 z-[1]">
 <h3 className="m-0 relative text-[length:inherit] leading-num-30 font-semibold font-[inherit] block w-auto [align-self:unset] h-auto z-[3] shrink-0 mq450:text-[18px] mq450:leading-num-18 mq800:text-num-24 mq800:leading-6">
 <span>
 {`Trusted`}
 <br />
 {`& Secure`}
 <br />
 {``}
 </span>
 <span className="text-darkslateblue-100">Testing</span>
 </h3>
 </div>
 <div className="self-stretch rounded-num-38 bg-gainsboro-200 flex flex-col items-start pt-num-94 pb-num-10 pl-[274px] pr-num-9 box-border relative isolate gap-[27px] max-w-full w-full h-auto z-[1] text-num-50 text-white">
 <img
 className="w-full absolute !m-0 h-full top-[0px] right-[0px] bottom-[0px] left-[0px] rounded-num-22 max-w-full overflow-hidden max-h-full object-cover block z-[2] shrink-0"
 loading="lazy"
 alt= ""
 src="/aae15a803ab3a93cca6fa52263936860-1@2x.png"
 />
 <div className="self-stretch flex flex-col items-start w-full h-auto gap-[-22px] shrink-0">
 <h2 className="m-0 self-stretch relative text-[length:inherit] leading-[70px] font-semibold font-[inherit] block w-full h-auto z-[3] mq450:text-[30px] mq450:leading-[42px] mq800:text-num-40 mq800:leading-[56px]">
 99.9%
 </h2>
 <h2 className="m-0 w-[203px] relative text-[35px] font-normal font-[inherit] block h-auto z-[4] mt-[-22px] mq450:text-[21px] mq800:text-num-28">
 Accurancy
 </h2>
 </div>
 <div className="self-stretch flex items-start py-num-0 pl-num-15 pr-num-25 box-border w-full h-auto gap-0 shrink-0 text-right text-[20px]">
 <div className="flex-1 relative block h-auto z-[3] mq450:text-num-16">
 DNA matching
 <br />
 <span className="leading-[25px]">Rate</span>
 </div>
 </div>
 </div>
 </section>
 </div>
 );
};

DnaTestingSection.propTypes = {
 className: PropTypes.string,
};

export default DnaTestingSection;
