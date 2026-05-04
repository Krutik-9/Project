import { useState } from "react";
import PropTypes from "prop-types";

const DiagnosticElios = ({ className = "" }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navItems = [
    { label: "Home", id: "section-home" },
    { label: "About", id: "section-about" },
    { label: "Tests", id: "section-dna" },
    { label: "Departments", id: "section-departments" },
    { label: "Packages", id: "section-packages" },
    { label: "Doctors", id: "section-doctors" },
  ];

  const handleNavClick = (id) => {
    const el = document.getElementById(id);
    if (el) {
      const rect = el.getBoundingClientRect();
      const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
      window.scrollTo({ top: rect.top + scrollTop, behavior: "smooth" });
    }
    setIsMenuOpen(false);
  };

  return (
    <div
      className={`self-stretch flex items-start relative isolate max-w-full text-left text-[6.094rem] text-darkslateblue-100 font-poppins ${className}`}
    >
      {isMenuOpen ? (
        <div
          className="absolute inset-0 z-[50] bg-black/25"
          onClick={() => setIsMenuOpen(false)}
        />
      ) : null}
      <aside
        className={`absolute top-[1rem] right-[1rem] h-[52rem] w-[19.5rem] rounded-[1.0281rem] bg-white [box-shadow:0_18px_48px_rgba(0,0,0,0.2)] z-[60] px-[1.5rem] pt-[1.25rem] pb-[1.5rem] box-border transition-transform duration-300 ${isMenuOpen ? "translate-x-0" : "translate-x-[120%]"}`}
      >
        <div className="w-full flex items-center justify-between border-b border-gainsboro-100 pb-[0.8rem]">
          <h3 className="m-0 text-[1.4rem] font-semibold text-darkslateblue-100">Menu</h3>
          <button
            type="button"
            aria-label="Close navigation menu"
            className="border-none bg-transparent p-0 text-[2rem] leading-[1] text-darkslateblue-100 cursor-pointer"
            onClick={() => setIsMenuOpen(false)}
          >
            x
          </button>
        </div>
        <div className="mt-[1.2rem] flex flex-col items-stretch gap-[0.6rem] text-[1.25rem]">
          {navItems.map((item) => (
            <button
              key={item.id}
              type="button"
              className="border-none rounded-[0.6854rem] bg-[#f4f7ff] py-[0.65rem] px-[0.85rem] text-left text-darkslateblue-100 font-poppins text-[1.14rem] font-medium cursor-pointer interactive-button-pop"
              onClick={() => handleNavClick(item.id)}
            >
              {item.label}
            </button>
          ))}
        </div>
      </aside>
      <h2 className="!!m-[0 important] absolute top-[16.406rem] left-[1.669rem] text-[length:inherit] leading-[7.681rem] font-semibold font-[inherit] z-[3]">
        DIAGNOSTIC
      </h2>
      <h2 className="!!m-[0 important] w-[21.019rem] absolute top-[10.875rem] left-[1.669rem] text-[length:inherit] leading-[7.681rem] font-semibold font-[inherit] inline-block">
        ELIOS
      </h2>
      <h2 className="!!m-[0 important] w-[27.138rem] absolute top-[21.938rem] left-[1.669rem] text-[length:inherit] leading-[7.225rem] font-semibold font-[inherit] inline-block z-[3]">
        CENTRE
      </h2>
      <div className="w-[8.938rem] !!m-[0 important] absolute top-[10.375rem] left-[1.688rem] rounded-[0.1257rem] bg-gray-300 flex items-start pt-[0.25rem] px-[0.187rem] pb-[0.306rem] box-border gap-[0.437rem] text-[0.938rem] text-black">
        <div className="h-[1.931rem] w-[8.938rem] relative rounded-[0.1257rem] bg-gray-300 hidden shrink-0" />
        <div className="flex flex-col items-start pt-[0.125rem] px-[0rem] pb-[0rem] shrink-0">
          <img
            className="w-[0.938rem] h-[1.113rem] relative z-[1]"
            loading="lazy"
            alt=""
            src="/Vector.svg"
          />
        </div>
        <div className="relative z-[1] shrink-0">Fast treatment</div>
      </div>
      <div className="w-[37.313rem] absolute !!m-[0 important] top-[30.019rem] left-[1.875rem] text-[2.369rem] inline-block z-[3]">
        <span>
          {`A MULTI-SPECIALTY DIAGNOSTIC `}
          <br />
          {`CENTER `}
        </span>
        <span className="font-semibold">NAGPUR.</span>
      </div>
      <div className="w-[18.719rem] !!m-[0 important] absolute bottom-[77.563rem] left-[1.775rem] rounded-[3.0499rem] bg-darkslateblue-100 flex items-start pt-[1.718rem] px-[2.437rem] pb-[1.7rem] box-border whitespace-nowrap z-[2] text-[2.15rem] text-white cursor-pointer interactive-button-pop">
        <div className="h-[6.669rem] w-[18.719rem] relative rounded-[3.0499rem] bg-darkslateblue-100 hidden shrink-0" />
        <h2 className="m-0 relative text-[length:inherit] font-normal font-[inherit] z-[3] shrink-0">
          Book a Test
        </h2>
      </div>
      <div className="h-[26.625rem] w-[39.494rem] absolute !!m-[0 important] right-[2.094rem] bottom-[27.944rem] rounded-[2.3417rem] [background:linear-gradient(116.14deg,_#dde6f0,_#81a7d3)] z-[2]" />
      <img
        className="w-[43.244rem] absolute !!m-[0 important] right-[0.131rem] bottom-[27.981rem] max-h-full object-cover z-[3]"
        alt=""
        src="/2-41@2x.png"
      />
      <div className="!!m-[0 important] absolute right-[4.538rem] bottom-[29.488rem] [backdrop-filter:blur(19.1px)] rounded-[1.0338rem] bg-gray-200 flex flex-col items-start pt-[1.075rem] px-[0.625rem] pb-[2.55rem] gap-[3.425rem] z-[4] text-[1.488rem] text-black">
        <div className="w-[13.938rem] h-[22.638rem] relative [backdrop-filter:blur(19.1px)] rounded-[1.0338rem] bg-gray-200 hidden shrink-0" />
        <div className="flex items-end pt-[0rem] px-[0rem] pb-[1.281rem] gap-[1.131rem] shrink-0">
          <div className="h-[3.275rem] w-[3.275rem] relative">
            <div className="absolute top-[0rem] left-[0rem] rounded-num-50 bg-darkslateblue-100 w-full h-full z-[5]" />
            <img
              className="absolute top-[0.294rem] left-[0.3rem] w-[2.738rem] h-[2.738rem] z-[6]"
              loading="lazy"
              alt=""
              src="/ic-baseline-plus.svg"
            />
          </div>
          <div className="flex flex-col items-start justify-end pt-[0rem] px-[0rem] pb-[0.093rem]">
            <div className="rounded-3xl bg-white flex items-start pt-[0.356rem] px-[1.687rem] pb-[0.4rem] z-[5]">
              <div className="h-[3.006rem] w-[7.325rem] relative rounded-3xl bg-white hidden shrink-0" />
              <h3 className="m-0 relative text-[length:inherit] font-normal font-[inherit] z-[6] shrink-0 mq450:text-[1.188rem]">
                ELIOS
              </h3>
            </div>
          </div>
        </div>
        <div className="flex flex-col items-start shrink-0 text-darkslateblue-100">
          <h3 className="m-0 relative text-[length:inherit] font-medium font-[inherit] z-[5] mq450:text-[1.188rem]">
            FROM
          </h3>
          <div className="relative text-[1.194rem] font-light text-black z-[6] mt-[-0.582rem]">
            5|05|2025
          </div>
        </div>
        <div className="flex items-start py-[0rem] pl-[0.25rem] pr-[0.062rem] shrink-0 text-[1.075rem]">
          <div className="relative leading-[125.91%] font-medium z-[5]">
            Caring for Life, Every <br />
            Day With Compassion <br />
            and Excellence.
          </div>
        </div>
      </div>
      <div className="!!m-[0 important] absolute bottom-[20.081rem] left-[1.881rem] rounded-num-29_6 bg-orange flex items-start pt-[1.012rem] px-[3.062rem] pb-[1.056rem] whitespace-nowrap z-[2] text-[1.306rem] text-black cursor-pointer interactive-button-pop">
        <div className="h-[3.694rem] w-[12.756rem] relative rounded-num-29_6 bg-orange hidden shrink-0" />
        <h3 className="m-0 relative text-[length:inherit] leading-[125.91%] font-medium font-[inherit] z-[3] shrink-0">
          ABOUT US
        </h3>
      </div>
      <h3 className="!!m-[0 important] absolute right-[5.844rem] bottom-[3.163rem] text-[1.306rem] leading-[125.91%] font-medium font-[inherit] text-black z-[2] mq450:text-[1.063rem] mq450:leading-[1.313rem]">
        For Any Questions
      </h3>
      <h2 className="!!m-[0 important] w-[41.894rem] absolute right-[-0.025rem] bottom-[13.338rem] text-[3.625rem] leading-[4.931rem] font-semibold font-[inherit] inline-block z-[2]">
        YOUR ELIOS HOPSITAL
      </h2>
      <div className="absolute !!m-[0 important] bottom-[6.775rem] left-[1.881rem] text-[1.45rem] z-[3] mq450:text-[1.188rem]">
        We provide trusted, compassionate healthcare with <br />
        modern facilities and a patient-focused approach, <br />
        ensuring quality care and comfort at every step.
      </div>
      <h3 className="!!m-[0 important] absolute right-[8.094rem] bottom-[1.15rem] text-[1.45rem] font-normal font-[inherit] text-black whitespace-nowrap z-[3] mq450:text-[1.188rem]">
        +9960513453
      </h3>
      <div className="w-[16.963rem] !!m-[0 important] absolute bottom-[0.8rem] left-[1.881rem] rounded-[2.0561rem] bg-darkslateblue-100 flex items-start pt-[1.162rem] px-[2rem] pb-[1.143rem] box-border isolate whitespace-nowrap z-[2] text-[1.45rem] text-white cursor-pointer interactive-button-pop">
        <div className="h-[4.494rem] w-[16.963rem] relative rounded-[2.0561rem] bg-darkslateblue-100 hidden z-[0] shrink-0" />
        <h3 className="m-0 relative text-[length:inherit] font-normal font-[inherit] z-[3] shrink-0">
          Learn More
        </h3>
        <img
          className="w-[2.5rem] absolute !!m-[0 important] right-[1.7rem] bottom-[0.906rem] max-h-full object-contain z-[3] shrink-0"
          loading="lazy"
          alt=""
          src="/line-md-arrow-left9@2x.png"
        />
      </div>
      <div className="h-[171.375rem] flex-1 relative max-w-full text-[2.594rem] text-black">
        <img
          className="absolute top-[31.131rem] left-[-34.281rem] [filter:blur(351.6px)] w-[65.525rem] h-[137.519rem] object-contain z-[1] shrink-0"
          alt=""
          src="/Vector1.svg"
        />
        <img
          className="absolute top-[-28.081rem] left-[18.394rem] [filter:blur(375px)] w-[43.988rem] h-[109.906rem] z-[2] shrink-0"
          alt=""
          src="/Vector2.svg"
        />
        <img
          className="absolute top-[0.313rem] left-[2.313rem] w-[20.35rem] h-[7.294rem] object-cover z-[3] shrink-0"
          alt=""
          src="/2-12@2x.png"
        />
        <div className="absolute top-[15.438rem] left-[0rem] bg-gainsboro-200 w-[1.613rem] h-[1.294rem] shrink-0" />
        <div className="absolute top-[12.188rem] left-[42.813rem] bg-gainsboro-200 w-[0.938rem] h-[0.75rem] z-[3] shrink-0" />
        {/* ─── STETHOSCOPE CAPSULE BACKGROUND ───────────────────────────────
             To move capsule:  change top / left values below
             To resize capsule: change w-[...] h-[...] below           */}
        <div className="absolute top-[11.8rem] left-[18.563rem] rounded-[2.1647rem] bg-gainsboro-100 w-[10.1rem] h-[4.5rem] z-[4] shrink-0" />

        {/* ─── STETHOSCOPE IMAGE ────────────────────────────────────────────
             To move image:    change top / left values below
             To resize image:  change w-[...] h-[...] below             */}
        <img
          className="absolute top-[10.188rem] left-[20.394rem] w-[6.5rem] h-[7.5rem] object-cover z-[5] shrink-0"
          loading="lazy"
          alt=""
          src="/Medical-stethoscope-icon-illustration-on-transparent-background-PNG-11@2x.png"
        />
        <div className="absolute top-[37.763rem] left-[1.775rem] w-[41.975rem] h-[46.256rem] shrink-0">
          <section className="absolute top-[0rem] left-[0.106rem] rounded-num-235 [background:linear-gradient(180deg,_#e7f0f9,_#98b1d7)] w-[26.831rem] h-[46.263rem] z-[3] shrink-0 text-left text-[7.225rem] text-darkslateblue-300 font-poppins">
            <div className="absolute top-[0rem] left-[0rem] rounded-num-235 [background:linear-gradient(180deg,_#e7f0f9,_#98b1d7)] w-full h-full hidden" />
            <div className="absolute top-[0rem] left-[0rem] w-full h-full">
              <img
                className="absolute top-[12.338rem] left-[0rem] rounded-[12.2569rem] w-[26.831rem] h-[33.925rem] object-cover z-[5]"
                alt=""
                src="/2-3@2x.png"
              />
              <div className="absolute top-[0rem] left-[0rem] rounded-num-235 [background:linear-gradient(180deg,_rgba(231,_240,_249,_0),_rgba(152,_177,_215,_0.5))] w-full h-full z-[6]" />
              <h1 className="m-0 absolute top-[7.713rem] left-[3.55rem] text-[length:inherit] leading-[8.556rem] font-semibold font-[inherit] z-[7]">
                ELIOS
              </h1>
              <h2 className="m-0 absolute top-[15.65rem] left-[4.088rem] text-[1.85rem] font-semibold font-[inherit] z-[8] mq450:text-[1.5rem]">
                HOSPITAL
              </h2>
            </div>
          </section>

          <div className="absolute top-[1.938rem] left-[24.206rem] [backdrop-filter:blur(21.7px)] rounded-num-15_5 bg-gray-100 w-[15.919rem] h-[6.669rem] z-[8] shrink-0">
            <div className="absolute top-[0rem] left-[0rem] [backdrop-filter:blur(21.7px)] rounded-num-15_5 bg-gray-100 w-full h-full hidden" />
            <div className="absolute h-[calc(100%_-_27.5px)] top-[0.863rem] bottom-[0.856rem] left-[0.431rem] w-[4.95rem]">
              <div className="absolute top-[0rem] left-[0rem] rounded-num-50 bg-white w-full h-full z-[9]" />
              <img
                className="absolute top-[1.181rem] left-[1.181rem] w-[2.581rem] h-[2.581rem] z-[10]"
                loading="lazy"
                alt=""
                src="/covid-quarantine-place-hospital.svg"
              />
            </div>
            <h2 className="m-0 absolute top-[0.65rem] left-[6.238rem] text-[length:inherit] font-medium font-[inherit] inline-block min-w-[5.938rem] z-[9]">
              1000
            </h2>
            <div className="absolute top-[3.656rem] left-[6.238rem] text-[1.244rem] text-darkslategray z-[10]">
              Healed Lungs
            </div>
          </div>
          <div className="absolute top-[39.588rem] left-[0rem] [backdrop-filter:blur(21.7px)] rounded-num-15_5 bg-gray-100 w-[20.869rem] h-[6.669rem] z-[7] shrink-0 text-[2.688rem]">
            <div className="absolute top-[0rem] left-[0rem] [backdrop-filter:blur(21.7px)] rounded-num-15_5 bg-gray-100 w-full h-full hidden" />
            <div className="absolute h-[calc(100%_-_27.5px)] top-[0.863rem] bottom-[0.856rem] left-[1.075rem] w-[4.95rem]">
              <div className="absolute top-[0rem] left-[0rem] rounded-num-50 bg-white w-full h-full z-[8]" />
              <img
                className="absolute top-[1.181rem] left-[1.188rem] w-[2.581rem] h-[2.581rem] z-[9]"
                loading="lazy"
                alt=""
                src="/covid-quarantine-place-hospital.svg"
              />
            </div>
            <h2 className="m-0 absolute top-[0.431rem] left-[6.669rem] text-[length:inherit] font-medium font-[inherit] z-[8]">
              10 Years
            </h2>
            <h3 className="m-0 absolute top-[3.55rem] left-[6.669rem] text-[1.294rem] font-normal font-[inherit] text-darkslategray z-[9] mq450:text-[1.063rem]">
              Medical Excellence
            </h3>
          </div>
        </div>
        <div className="absolute top-[87.038rem] left-[21.356rem] w-[6.775rem] h-[6.775rem] shrink-0">
          <div className="absolute top-[0rem] left-[0rem] rounded-num-50 bg-white w-full h-full z-[2]" />
          <img
            className="absolute top-[1.613rem] left-[1.4rem] w-[3.713rem] h-[3.713rem] object-contain z-[3]"
            loading="lazy"
            alt=""
            src="/line-md-arrow-left8@2x.png"
          />
        </div>
        <div
          className="absolute z-[3] shrink-0"
          style={{
            top: "8.563rem",
            left: "0",
            width: "100%",
            height: "0.188rem",
            background: "#FFB400",
          }}
        />
        <button
          type="button"
          aria-label="Open navigation menu"
          className="absolute top-[2.4rem] left-[36.9rem] w-[5.1rem] h-[4rem] p-0 bg-transparent border-none z-[40] cursor-pointer"
          onClick={() => setIsMenuOpen((prev) => !prev)}
        >
          <div className="absolute top-[0.35rem] left-[0.35rem] bg-darkslateblue-100 w-[4.694rem] h-[0.6rem] z-[3] shrink-0" />
          <div className="absolute top-[1.675rem] left-[0.35rem] bg-darkslateblue-100 w-[4.694rem] h-[0.6rem] z-[3] shrink-0" />
          <div className="absolute top-[3rem] left-[0.35rem] bg-darkslateblue-100 w-[4.694rem] h-[0.6rem] z-[3] shrink-0" />
        </button>
        <div className="absolute top-[167.841rem] left-[19.931rem] rounded-t-[0.5963rem] rounded-b-[1.8876rem] bg-lavender-100 w-[4.131rem] h-[4.419rem] [transform:_rotate(-37deg)] [transform-origin:0_0] z-[2] shrink-0" />
        <img
          className="absolute top-[167.169rem] left-[21.669rem] w-[2.319rem] h-[2.319rem] z-[3] shrink-0"
          loading="lazy"
          alt=""
          src="/carbon-phone-voice5.svg"
        />
      </div>
    </div>
  );
};

DiagnosticElios.propTypes = {
  className: PropTypes.string,
};

export default DiagnosticElios;
