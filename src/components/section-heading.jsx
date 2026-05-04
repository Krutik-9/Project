import PropTypes from "prop-types";

const SectionHeading = ({ className = "" }) => {
  return (
    <section
      className={`absolute top-[69px] left-[0px] w-full flex items-start max-w-full h-auto text-left text-num-50 text-darkslateblue-100 font-poppins ${className}`}
    >
      <h1 className="m-0 h-num-150 relative text-[length:inherit] font-semibold font-[inherit] block max-w-full mq450:text-[30px] mq800:text-num-40 pl-[132px]">
        WHY CHOOSE ELIOS
      </h1>
    </section>
  );
};

SectionHeading.propTypes = {
  className: PropTypes.string,
};

export default SectionHeading;
