import PropTypes from "prop-types";

const DnaContainer = ({ className = "" }) => {
  return (
    <section
      className={`w-[41.95rem] flex items-start pt-[0rem] px-[1.625rem] pb-[4.406rem] box-border relative isolate max-w-full shrink-0 text-left text-[1.019rem] text-black font-poppins mq625:pb-[2.875rem] mq625:box-border ${className}`}
    >
      <div className="flex-1 flex flex-col items-end gap-[1.7rem] max-w-full shrink-0">
        <div className="self-stretch flex items-start justify-between gap-[1.25rem] mq450:flex-wrap mq450:gap-[1.25rem]">
          <div className="flex flex-col items-start pt-[1.118rem] px-[0rem] pb-[0rem]">
            <div className="self-stretch rounded-[1.4450rem] bg-white flex items-start py-[0.356rem] pl-[0.687rem] pr-[0.5rem] gap-[0.387rem] z-[1] cursor-pointer interactive-card-lift">
              <div className="h-[3.156rem] w-[13.8rem] relative rounded-[1.4450rem] bg-white hidden shrink-0" />
              <div className="flex flex-col items-start pt-[0.456rem] px-[0rem] pb-[0rem] shrink-0">
                <div className="relative font-semibold z-[2]">
                  DNA REPORTS: 5:5K
                </div>
              </div>
              <div className="h-[2.444rem] w-[2.444rem] relative shrink-0">
                <div className="absolute top-[0rem] left-[0rem] rounded-num-50 bg-darkslateblue-100 w-full h-full z-[2]" />
                <img
                  className="absolute top-[0.563rem] left-[0.556rem] w-[1.325rem] h-[1.325rem] z-[3]"
                  loading="lazy"
                  alt=""
                  src="/oui-app-reporting1.svg"
                />
              </div>
            </div>
          </div>
          <div className="rounded-[1.3251rem] bg-white flex items-start pt-[0.356rem] pb-[0.3rem] pl-[0.875rem] pr-[0.312rem] gap-[0.706rem] z-[1] cursor-pointer interactive-button-pop">
            <div className="h-[2.9rem] w-[10.031rem] relative rounded-[1.3251rem] bg-white hidden shrink-0" />
            <div className="flex flex-col items-start pt-[0.406rem] px-[0rem] pb-[0rem] shrink-0">
              <div className="relative z-[2]">
                Get Started
                <br />
              </div>
            </div>
            <div className="h-[2.244rem] w-[2.244rem] relative shrink-0">
              <div className="absolute top-[0rem] left-[0rem] rounded-num-50 bg-orange w-full h-full z-[2]" />
              <img
                className="absolute top-[0.306rem] left-[0.156rem] w-[1.756rem] h-[1.756rem] object-contain z-[3]"
                loading="lazy"
                alt=""
                src="/line-md-arrow-left7@2x.png"
              />
            </div>
          </div>
        </div>
        <div className="w-[37.731rem] flex items-start justify-end py-[0rem] px-[2.625rem] box-border max-w-full text-[1.956rem] mq625:pl-[1.313rem] mq625:pr-[1.313rem] mq625:box-border">
          <div className="flex-1 flex items-start relative isolate max-w-full">
            <img
              className="w-[23.756rem] absolute !!m-[0 important] top-[-1rem] right-[-1.2rem] max-h-full object-cover z-[1] shrink-0"
              loading="lazy"
              alt=""
              src="/a956b102778d9078e5b2c1201c5c90ec-11@2x.png"
            />
            <div className="flex-1 rounded-num-39_7 [background:linear-gradient(108.68deg,_#dae4f0,_#85aad4)] flex items-start pt-[10.637rem] px-[1.937rem] pb-[2.481rem] box-border max-w-full shrink-0">
              <div className="h-[18.994rem] w-[32.438rem] relative rounded-num-39_7 [background:linear-gradient(108.68deg,_#dae4f0,_#85aad4)] hidden max-w-full shrink-0" />
              <div className="relative leading-[1.956rem] font-semibold z-[2] shrink-0">
                <span>
                  {`Trusted`}
                  <br />
                  {`& Secure`}
                  <br />
                  {``}
                </span>
                <span className="text-darkslateblue-100">Testing</span>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="w-[32.438rem] !!m-[0 important] absolute right-[4.294rem] bottom-[-15.887rem] rounded-num-39_7 bg-gainsboro-200 flex items-start max-w-full shrink-0">
        <div className="self-stretch w-[32.438rem] relative rounded-num-39_7 bg-gainsboro-200 hidden max-w-full" />
        <img
          className="flex-1 relative rounded-[1.3136rem] max-w-full overflow-hidden max-h-full object-cover z-[1]"
          loading="lazy"
          alt=""
          src="/aae15a803ab3a93cca6fa52263936860-11@2x.png"
        />
      </div>
    </section>
  );
};

DnaContainer.propTypes = {
  className: PropTypes.string,
};

export default DnaContainer;
