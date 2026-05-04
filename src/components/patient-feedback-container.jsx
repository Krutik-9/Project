import PropTypes from "prop-types";

const PatientFeedbackContainer = ({ className = "" }) => {
 return (
 <section
 data-anim="up"
 className={`self-stretch flex flex-col items-start gap-3 max-w-full w-full h-auto shrink-0 text-left text-[18px] text-black font-poppins ${className}`}
 >
 <div className="self-stretch flex items-start gap-[338px] max-w-full w-full h-auto text-num-50 text-darkslateblue-100 mq450:gap-[42px] mq800:gap-[84px] mq1350:gap-[169px] mq1350:flex-wrap">
 <h1 className="m-0 h-num-150 relative text-[length:inherit] font-semibold font-[inherit] block max-w-full w-auto [align-self:unset] z-[2] mq450:text-[30px] mq800:text-num-40 mq800:min-w-full mq1350:flex-1">
 {`REVIEWS FROM OUR `}
 <span className="leading-[50px]">PATIENTS</span>
 </h1>
 <div className="flex flex-col items-start pt-num-11 px-num-0 pb-num-0 box-border max-w-full w-auto [align-self:unset] h-auto gap-0 text-[20px]">
 <h3 className="m-0 relative text-[length:inherit] font-normal font-[inherit] block whitespace-nowrap w-auto [align-self:unset] h-auto z-[2] mq450:text-num-16">
 Experiences That Speak for Themselves
 </h3>
 </div>
 </div>
 </section>
 );
};

PatientFeedbackContainer.propTypes = {
 className: PropTypes.string,
};

export default PatientFeedbackContainer;
