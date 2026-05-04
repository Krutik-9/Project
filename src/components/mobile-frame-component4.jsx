import { useEffect, useRef, useState } from "react";
import PropTypes from "prop-types";

const FrameComponent4 = ({ className = "" }) => {
  const rootRef = useRef(null);
  const [activeCard, setActiveCard] = useState(null);
  const getCardStyle = (id) =>
    activeCard === id
      ? { background: "linear-gradient(116.77deg, #f0f4ff, #b1c5dd)" }
      : undefined;

  useEffect(() => {
    const handleOutside = (event) => {
      if (!rootRef.current) return;
      if (!rootRef.current.contains(event.target)) setActiveCard(null);
    };
    document.addEventListener("mousedown", handleOutside);
    return () => document.removeEventListener("mousedown", handleOutside);
  }, []);

  return (
    <div
      ref={rootRef}
      className={`self-stretch flex items-start pt-[0rem] pb-[1.9rem] pl-[0.937rem] pr-[0rem] box-border max-w-full text-left text-[4.269rem] text-darkslateblue-100 font-poppins ${className}`}
    >
      <div className="flex flex-col items-start gap-[1.537rem] max-w-[116%]">
        <h2 className="m-0 w-[49.331rem] relative text-[length:inherit] font-semibold font-[inherit] inline-block">
          WHY CHOOSE ELIOS
        </h2>
        <section className="w-[41.238rem] flex items-start py-[0rem] px-[0.625rem] box-border max-w-full text-left text-[1.244rem] text-darkslateblue-100 font-poppins">
          <div className="flex-1 flex items-start py-[0rem] pl-[0rem] pr-[0.062rem] box-border gap-[1.181rem] max-w-full mq625:flex-wrap">
            <div className="flex-1 rounded-num-19_9 bg-aliceblue flex flex-col items-start pt-[0.743rem] pb-[2.65rem] pl-[1.187rem] pr-[0.875rem] box-border gap-[1.243rem] min-w-[18.438rem] cursor-pointer interactive-card-lift" onClick={() => setActiveCard(1)} style={getCardStyle(1)}>
              <div className="w-[19.381rem] h-[13.794rem] relative rounded-num-19_9 [background:linear-gradient(116.77deg,_#f0f4ff,_#b1c5dd)] hidden shrink-0" />
              <div className="self-stretch flex flex-col items-start gap-[0.5rem] shrink-0">
                <div className="self-stretch flex items-start justify-between gap-[1.25rem]">
                  <div className="flex flex-col items-start pt-[0.812rem] px-[0rem] pb-[0rem]">
                    <div className="relative z-[1]">01</div>
                  </div>
                  <div className="h-[3.419rem] w-[3.419rem] relative">
                    <div className="absolute top-[0rem] left-[0rem] rounded-num-50 bg-white w-full h-full z-[1]" />
                    <img
                      className="absolute top-[0.944rem] left-[0.738rem] w-[1.719rem] h-[1.719rem] z-[2]"
                      alt=""
                      src="/ph-certificate-thin.svg"
                    />
                  </div>
                </div>
                <div className="w-[11.494rem] flex items-start py-[0rem] px-[0.125rem] box-border">
                  <div className="flex-1 relative font-semibold z-[1]">
                    Certifications
                  </div>
                </div>
              </div>
              <div className="self-stretch flex items-start py-[0rem] pl-[0.125rem] pr-[0.062rem] shrink-0 text-[0.931rem]">
                <div className="relative leading-[1.119rem] z-[1]">
                  NABL / ISO accredited as applicable. Maintaining quality and
                  compliance <br />
                  standards.
                </div>
              </div>
            </div>
            <div className="flex-1 rounded-num-19_9 bg-aliceblue flex flex-col items-start pt-[0.743rem] pb-[2.65rem] pl-[1.125rem] pr-[0.75rem] box-border gap-[1.243rem] min-w-[18.438rem] cursor-pointer interactive-card-lift" onClick={() => setActiveCard(2)} style={getCardStyle(2)}>
              <div className="w-[19.381rem] h-[13.794rem] relative rounded-num-19_9 bg-aliceblue hidden shrink-0" />
              <div className="self-stretch flex flex-col items-start gap-[0.5rem] shrink-0">
                <div className="w-[17.088rem] flex items-start justify-between gap-[1.25rem]">
                  <div className="flex flex-col items-start pt-[0.812rem] px-[0rem] pb-[0rem]">
                    <div className="relative z-[1]">02</div>
                  </div>
                  <div className="h-[3.419rem] w-[3.419rem] relative">
                    <div className="absolute top-[0rem] left-[0rem] rounded-num-50 bg-white w-full h-full z-[1]" />
                    <img
                      className="absolute top-[0.875rem] left-[0.869rem] w-[1.738rem] h-[1.738rem] z-[2]"
                      alt=""
                      src="/streamline-freehand-role-playing-games-icon-weapon-equipment-crate-chest1.svg"
                    />
                  </div>
                </div>
                <div className="self-stretch relative font-semibold z-[1]">
                  Advanced Equipment
                </div>
              </div>
              <div className="flex items-start py-[0rem] px-[0.125rem] shrink-0 text-[0.931rem]">
                <div className="relative leading-[1.119rem] z-[1]">
                  Modern, approved diagnostic <br />
                  machines. Accurate and reliable
                  <br />
                  testing.
                </div>
              </div>
            </div>
          </div>
        </section>
        <section className="w-[41.238rem] flex items-start py-[0rem] px-[0.625rem] box-border max-w-full text-left text-[1.244rem] text-darkslateblue-100 font-poppins">
          <div className="flex-1 flex items-start py-[0rem] pl-[0rem] pr-[0.062rem] box-border gap-[1.181rem] max-w-full mq625:flex-wrap">
            <div className="flex-1 rounded-num-19_9 bg-aliceblue flex flex-col items-start pt-[0.75rem] pb-[2.65rem] pl-[1.062rem] pr-[0.562rem] box-border gap-[1.243rem] min-w-[18.438rem] cursor-pointer interactive-card-lift" onClick={() => setActiveCard(3)} style={getCardStyle(3)}>
              <div className="w-[19.381rem] h-[13.794rem] relative rounded-num-19_9 bg-aliceblue hidden shrink-0" />
              <div className="self-stretch flex flex-col items-start gap-[0.493rem] shrink-0">
                <div className="w-[17.088rem] flex items-start justify-between gap-[1.25rem]">
                  <div className="flex flex-col items-start pt-[0.806rem] px-[0rem] pb-[0rem]">
                    <div className="relative z-[1]">03</div>
                  </div>
                  <div className="h-[3.419rem] w-[3.419rem] relative">
                    <div className="absolute top-[0rem] left-[0rem] rounded-num-50 bg-white w-full h-full z-[1]" />
                    <img
                      className="absolute top-[0.619rem] left-[0.619rem] w-[2.238rem] h-[2.238rem] z-[2]"
                      loading="lazy"
                      alt=""
                      src="/formkit-time1.svg"
                    />
                  </div>
                </div>
                <div className="self-stretch flex items-start py-[0rem] pl-[0.125rem] pr-[0rem]">
                  <div className="flex-1 relative font-semibold z-[1]">
                    Turnaround Time (TAT)
                  </div>
                </div>
              </div>
              <div className="self-stretch flex items-start py-[0rem] pl-[0.25rem] pr-[0.625rem] shrink-0 text-[0.931rem]">
                <div className="relative leading-[1.119rem] z-[1]">
                  Reports delivered within committed <br />
                  timelines. Urgent cases handled <br />
                  on priority.
                </div>
              </div>
            </div>
            <div className="flex-1 rounded-num-19_9 bg-aliceblue flex flex-col items-start pt-[0.75rem] pb-[2.65rem] pl-[1.187rem] pr-[0.687rem] box-border gap-[1.243rem] min-w-[18.438rem] cursor-pointer interactive-card-lift" onClick={() => setActiveCard(4)} style={getCardStyle(4)}>
              <div className="w-[19.381rem] h-[13.794rem] relative rounded-num-19_9 bg-aliceblue hidden shrink-0" />
              <div className="self-stretch flex flex-col items-start gap-[0.493rem] shrink-0">
                <div className="w-[17.088rem] flex items-start justify-between gap-[1.25rem]">
                  <div className="flex flex-col items-start pt-[0.806rem] px-[0rem] pb-[0rem]">
                    <div className="relative z-[1]">04</div>
                  </div>
                  <div className="h-[3.419rem] w-[3.419rem] relative">
                    <div className="absolute top-[0rem] left-[0rem] rounded-num-50 bg-white w-full h-full z-[1]" />
                    <img
                      className="absolute top-[0.619rem] left-[0.619rem] w-[2.113rem] h-[2.113rem] z-[2]"
                      loading="lazy"
                      alt=""
                      src="/fluent-people-team-28-regular.svg"
                    />
                  </div>
                </div>
                <div className="self-stretch relative font-semibold z-[1]">
                  Expert Team
                </div>
              </div>
              <div className="flex items-start py-[0rem] px-[0.125rem] shrink-0 text-[0.931rem]">
                <div className="relative leading-[1.119rem] z-[1]">
                  Experienced radiologists and <br />
                  pathologists. Accurate diagnosis <br />
                  and reporting.
                </div>
              </div>
            </div>
          </div>
        </section>
        <section className="w-[40.925rem] flex items-start py-[0rem] px-[0.437rem] box-border max-w-full text-left text-[1.244rem] text-darkslateblue-100 font-poppins">
          <div className="flex-1 flex flex-col items-end gap-[0.8rem] max-w-full">
            <div className="self-stretch flex items-start gap-[1.056rem] mq625:flex-wrap">
              <div className="flex-1 rounded-num-19_9 bg-aliceblue flex flex-col items-start pt-[0.743rem] px-[1.062rem] pb-[3.781rem] box-border gap-[1.243rem] min-w-[18.125rem] cursor-pointer interactive-card-lift" onClick={() => setActiveCard(5)} style={getCardStyle(5)}>
                <div className="w-[19.381rem] h-[13.794rem] relative rounded-num-19_9 bg-aliceblue hidden shrink-0" />
                <div className="self-stretch flex flex-col items-start gap-[0.493rem] shrink-0">
                  <div className="self-stretch flex items-start justify-between gap-[1.25rem]">
                    <div className="flex flex-col items-start pt-[0.806rem] px-[0rem] pb-[0rem]">
                      <div className="relative z-[1]">05</div>
                    </div>
                    <div className="h-[3.419rem] w-[3.419rem] relative">
                      <div className="absolute top-[0rem] left-[0rem] rounded-num-50 bg-white w-full h-full z-[1]" />
                      <img
                        className="absolute top-[0.744rem] left-[0.744rem] w-[1.988rem] h-[1.988rem] z-[2]"
                        loading="lazy"
                        alt=""
                        src="/hugeicons-security1.svg"
                      />
                    </div>
                  </div>
                  <div className="w-[11.494rem] flex items-start py-[0rem] px-[0.125rem] box-border">
                    <div className="flex-1 relative font-semibold z-[1]">
                      Data Security
                    </div>
                  </div>
                </div>
                <div className="self-stretch flex items-start py-[0rem] pl-[0.125rem] pr-[0.437rem] shrink-0 text-[0.931rem]">
                  <div className="relative leading-[1.119rem] z-[1]">
                    Strict patient data confidentiality.
                    <br />
                    Secure digital record management.
                  </div>
                </div>
              </div>
              <div className="flex-1 rounded-num-19_9 bg-aliceblue flex flex-col items-start pt-[0.743rem] pb-[2.656rem] pl-[1.125rem] pr-[1.062rem] box-border gap-[1.243rem] min-w-[18.125rem] cursor-pointer interactive-card-lift" onClick={() => setActiveCard(6)} style={getCardStyle(6)}>
                <div className="w-[19.381rem] h-[13.794rem] relative rounded-num-19_9 bg-aliceblue hidden shrink-0" />
                <div className="self-stretch flex flex-col items-start gap-[0.493rem] shrink-0">
                  <div className="self-stretch flex items-start justify-between gap-[1.25rem]">
                    <div className="flex flex-col items-start pt-[0.806rem] px-[0rem] pb-[0rem]">
                      <div className="relative z-[1]">06</div>
                    </div>
                    <div className="h-[3.419rem] w-[3.419rem] relative">
                      <div className="absolute top-[0rem] left-[0rem] rounded-num-50 bg-white w-full h-full z-[1]" />
                      <img
                        className="absolute top-[0.869rem] left-[0.688rem] w-[1.863rem] h-[1.863rem] z-[2]"
                        alt=""
                        src="/arcticons-emoji-department-store1.svg"
                      />
                    </div>
                  </div>
                  <div className="w-[13.669rem] relative font-semibold inline-block z-[1]">
                    Core Departments
                  </div>
                </div>
                <div className="w-[15.188rem] relative text-[0.931rem] leading-[1.119rem] inline-block z-[1] shrink-0">
                  Available diagnostic specialties. Operated under medical{" "}
                  <br />
                  supervision.
                </div>
              </div>
            </div>
            <div className="self-stretch flex items-start gap-[1.181rem] mq625:flex-wrap">
              <div className="flex-1 rounded-num-19_9 bg-aliceblue flex flex-col items-start pt-[0.743rem] px-[1.062rem] pb-[2.662rem] box-border gap-[1.237rem] min-w-[18.25rem] cursor-pointer interactive-card-lift" onClick={() => setActiveCard(7)} style={getCardStyle(7)}>
                <div className="w-[19.413rem] h-[13.813rem] relative rounded-num-19_9 bg-aliceblue hidden shrink-0" />
                <div className="self-stretch flex flex-col items-start gap-[0.5rem] shrink-0">
                  <div className="self-stretch flex items-start justify-between gap-[1.25rem] shrink-0">
                    <div className="flex flex-col items-start pt-[0.812rem] px-[0rem] pb-[0rem]">
                      <div className="relative z-[1]">07</div>
                    </div>
                    <div className="h-[3.425rem] w-[3.425rem] relative">
                      <div className="absolute top-[0rem] left-[0rem] rounded-num-50 bg-white w-full h-full z-[1]" />
                      <img
                        className="absolute top-[0.813rem] left-[0.806rem] w-[1.869rem] h-[1.869rem] z-[2]"
                        alt=""
                        src="/material-symbols-light-feature-search-outline.svg"
                      />
                    </div>
                  </div>
                  <div className="w-[14.188rem] flex items-start py-[0rem] px-[0.25rem] box-border">
                    <div className="flex-1 relative font-semibold shrink-0 z-[1]">
                      Featured Packages
                    </div>
                  </div>
                </div>
                <div className="self-stretch flex items-start py-[0rem] pl-[0.25rem] pr-[0.562rem] shrink-0 text-[0.931rem]">
                  <div className="relative leading-[1.119rem] z-[1]">
                    Health check-up packages offered. Affordable and customized{" "}
                    <br />
                    options.
                  </div>
                </div>
              </div>
              <div className="flex-1 rounded-num-19_9 bg-aliceblue flex flex-col items-start pt-[0.743rem] pb-[3.787rem] pl-[1.187rem] pr-[1.125rem] box-border gap-[1.237rem] min-w-[18.25rem] cursor-pointer interactive-card-lift" onClick={() => setActiveCard(8)} style={getCardStyle(8)}>
                <div className="w-[19.413rem] h-[13.813rem] relative rounded-num-19_9 bg-aliceblue hidden shrink-0" />
                <div className="self-stretch flex flex-col items-start gap-[0.5rem] shrink-0">
                  <div className="self-stretch flex items-start justify-between gap-[1.25rem] shrink-0">
                    <div className="flex flex-col items-start pt-[0.812rem] px-[0rem] pb-[0rem]">
                      <div className="relative z-[1]">08</div>
                    </div>
                    <div className="h-[3.425rem] w-[3.425rem] relative">
                      <div className="absolute top-[0rem] left-[0rem] rounded-num-50 bg-white w-full h-full z-[1]" />
                      <img
                        className="absolute top-[0.813rem] left-[0.681rem] w-[2.113rem] h-[2.113rem] z-[2]"
                        loading="lazy"
                        alt=""
                        src="/material-symbols-light-feedback-outline.svg"
                      />
                    </div>
                  </div>
                  <div className="w-[13.688rem] relative font-semibold inline-block shrink-0 z-[1]">
                    Testimonials
                  </div>
                </div>
                <div className="relative text-[0.931rem] leading-[1.119rem] z-[1] shrink-0">
                  Genuine patient feedback.
                  <br />
                  Trusted healthcare services.
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

FrameComponent4.propTypes = {
  className: PropTypes.string,
};

export default FrameComponent4;
