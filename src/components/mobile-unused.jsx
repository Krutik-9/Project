import PropTypes from "prop-types";

const Unused = ({ className = "" }) => {
  return (
    <section
      className={`w-full !!m-[0 important] absolute right-[0rem] bottom-[60.275rem] left-[0rem] bg-whitesmoke flex flex-col items-end py-[1.887rem] px-[4rem] box-border gap-[2.156rem] max-w-full text-left text-[1.206rem] text-black font-poppins mq450:gap-[1.063rem] mq450:pl-[1.25rem] mq450:pr-[1.25rem] mq450:box-border ${className}`}
    >
      <div className="w-[44.075rem] h-[17.544rem] relative bg-whitesmoke hidden max-w-full shrink-0" />
      <div className="self-stretch flex items-start flex-wrap content-start gap-[1.45rem] shrink-0">
        <div className="rounded-num-14_6 [background:linear-gradient(180deg,_#f5f9fc,_#e4eef8)] flex items-start pt-[1.437rem] pb-[1.343rem] pl-[3.812rem] pr-[1.437rem] gap-[1.687rem] z-[2] mq450:pl-[1.25rem] mq450:box-border cursor-pointer interactive-card-lift">
          <div className="h-[5.806rem] w-[17.025rem] relative rounded-num-14_6 [background:linear-gradient(180deg,_#f5f9fc,_#e4eef8)] hidden shrink-0" />
          <div className="flex flex-col items-start pt-[0.593rem] px-[0rem] pb-[0rem] shrink-0">
            <div className="relative font-semibold z-[3]">Blood Tests</div>
          </div>
          <div className="h-[3.025rem] w-[3.025rem] relative shrink-0">
            <div className="absolute top-[0rem] left-[0rem] rounded-num-50 bg-orange w-full h-full z-[3]" />
            <img
              className="absolute top-[0.725rem] left-[0.625rem] w-[1.656rem] h-[1.656rem] object-contain z-[4]"
              loading="lazy"
              alt=""
              src="/line-md-arrow-left6@2x.png"
            />
          </div>
        </div>
        <div className="flex-1 rounded-num-14_6 [background:linear-gradient(180deg,_#f5f9fc,_#e4eef8)] flex items-start pt-[1.437rem] pb-[1.343rem] pl-[4.375rem] pr-[1.437rem] box-border gap-[2.856rem] min-w-[11.063rem] z-[2] cursor-pointer interactive-card-lift">
          <div className="h-[5.806rem] w-[17.025rem] relative rounded-num-14_6 [background:linear-gradient(180deg,_#f5f9fc,_#e4eef8)] hidden shrink-0" />
          <div className="h-[2.406rem] w-[5.25rem] flex flex-col items-start pt-[0.593rem] px-[0rem] pb-[0rem] box-border shrink-0">
            <div className="w-[5.25rem] h-[1.813rem] relative font-semibold inline-block z-[3]">
              Imaging
            </div>
          </div>
          <div className="h-[3.025rem] w-[3.025rem] relative shrink-0">
            <div className="absolute top-[0rem] left-[0rem] rounded-num-50 bg-orange w-full h-full z-[3]" />
            <img
              className="absolute top-[0.725rem] left-[0.625rem] w-[1.656rem] h-[1.656rem] object-contain z-[4]"
              alt=""
              src="/line-md-arrow-left6@2x.png"
            />
          </div>
        </div>
      </div>
      <div className="flex items-start justify-end py-[0rem] pl-[9.5rem] pr-[9.187rem] shrink-0 text-white mq625:pl-[4.75rem] mq625:pr-[4.563rem] mq625:box-border mq450:pl-[1.25rem] mq450:pr-[1.25rem] mq450:box-border">
        <div className="rounded-num-14_6 [background:linear-gradient(180deg,_#62acff,_#004da5)] flex items-start pt-[1.437rem] px-[1.25rem] pb-[1.343rem] gap-[0.825rem] z-[2] cursor-pointer interactive-card-lift">
          <div className="h-[5.806rem] w-[17.025rem] relative rounded-num-14_6 [background:linear-gradient(180deg,_#62acff,_#004da5)] hidden shrink-0" />
          <div className="flex flex-col items-start pt-[0.737rem] px-[0rem] pb-[0rem] shrink-0">
            <div className="relative font-semibold z-[3]">Health Packages</div>
          </div>
          <div className="h-[3.025rem] w-[3.025rem] relative shrink-0">
            <div className="absolute top-[0rem] left-[0rem] rounded-num-50 bg-orange w-full h-full z-[3]" />
            <img
              className="absolute top-[0.719rem] left-[0.625rem] w-[1.656rem] h-[1.656rem] object-contain z-[4]"
              loading="lazy"
              alt=""
              src="/line-md-arrow-left5@2x.png"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

Unused.propTypes = {
  className: PropTypes.string,
};

export default Unused;
