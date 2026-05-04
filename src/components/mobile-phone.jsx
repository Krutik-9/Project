import { useEffect, useRef, useState } from "react";
import MobileUnused from "./mobile-unused";
import MobileDiagnosticElios from "./mobile-diagnostic-elios";
import MobileDnaContainer from "./mobile-dna-container";
import MobileFrameComponent6 from "./mobile-frame-component6";
import MobileFrameComponent4 from "./mobile-frame-component4";
import MobileFrameComponent5 from "./mobile-frame-component5";
import MobileFooter from "./mobile-footer";
import PropTypes from "prop-types";

function useCountUp(target, duration = 1400) {
  const [value, setValue] = useState(0);
  const [visible, setVisible] = useState(false);
  const ref = useRef(null);
  const hasRun = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          io.disconnect();
        }
      },
      { threshold: 0.2 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!visible || hasRun.current) return;
    hasRun.current = true;
    let startTs = null;
    let rafId = null;
    const step = (ts) => {
      if (!startTs) startTs = ts;
      const progress = Math.min((ts - startTs) / duration, 1);
      setValue(Math.round(target * progress));
      if (progress < 1) rafId = window.requestAnimationFrame(step);
    };
    rafId = window.requestAnimationFrame(step);
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [visible, target, duration]);

  return { value, ref };
}

const MobilePhone = ({ className = "" }) => {
  const { value: reviews, ref: reviewsRef } = useCountUp(95);
  const { value: satisfaction, ref: satisfactionRef } = useCountUp(98);
  const { value: professionals, ref: professionalsRef } = useCountUp(30);
  const { value: tenK, ref: tenKRef } = useCountUp(10);

  return (
    <div
      className={`w-full bg-white max-w-full overflow-hidden flex flex-col items-start pt-[0rem] px-[0rem] pb-[0rem] box-border relative isolate gap-[3.031rem] leading-[normal] tracking-[normal] text-left text-[5.381rem] text-black font-poppins mq450:gap-[1.5rem] ${className}`}
    >
      <main id="section-home" className="self-stretch h-[174.8rem] flex flex-col items-start relative isolate max-w-full shrink-0 mq625:h-auto">
        <MobileUnused />
        <MobileDiagnosticElios />
      </main>
      <section id="section-about" className="w-[64.2rem] h-[30.35rem] absolute !!m-[0 important] top-[174.088rem] left-[-10.287rem] bg-lavender-200 shrink-0" />
      <section className="self-stretch flex items-start justify-end pt-[0rem] px-[1.187rem] pb-[1.587rem] box-border max-w-full shrink-0 text-left text-[5.381rem] text-black font-poppins">
        <div className="w-[39.481rem] flex flex-col items-start gap-[1.062rem] max-w-full">
          <div className="w-[35.725rem] flex items-start py-[0rem] px-[0.062rem] box-border max-w-full">
            <div className="flex-1 flex flex-col items-start max-w-full">
              <div className="w-[22.05rem] flex items-start py-[0rem] px-[3.437rem] box-border max-w-full mq450:pl-[1.25rem] mq450:pr-[1.25rem] mq450:box-border">
                <h2 ref={reviewsRef} className="m-0 flex-1 relative text-[length:inherit] leading-[7.313rem] font-bold font-[inherit] z-[1]">
                  {reviews}%
                </h2>
              </div>
              <div className="self-stretch flex items-start justify-between gap-[1.25rem] mt-[-0.319rem] relative text-center text-[1.613rem] mq625:flex-wrap mq625:gap-[1.25rem]">
                <div className="relative leading-[2.15rem] font-light z-[2] mq450:text-[1.313rem] mq450:leading-[1.75rem]">
                  Positive Reviews by <br />
                  Patients
                </div>
                <div className="w-[12.75rem] relative leading-[2.15rem] font-light inline-block z-[2] mq450:text-[1.313rem] mq450:leading-[1.75rem]">
                  Patients Served <br />
                  Globally
                </div>
              </div>
            </div>
          </div>
          <div className="self-stretch flex flex-col items-start gap-[0.218rem] max-w-full">
            <div className="self-stretch flex items-start justify-end max-w-full">
              <div className="w-[35.931rem] flex items-start justify-between gap-[1.25rem] max-w-full mq625:flex-wrap mq625:gap-[1.25rem]">
                <h2 ref={satisfactionRef} className="m-0 w-[15.169rem] relative text-[length:inherit] leading-[7.313rem] font-bold font-[inherit] inline-block shrink-0 z-[1]">
                  {satisfaction}%
                </h2>
                <h2 ref={professionalsRef} className="m-0 w-[15.169rem] relative text-[length:inherit] leading-[7.313rem] font-bold font-[inherit] inline-block shrink-0 z-[1]">
                  {professionals}+
                </h2>
              </div>
            </div>
            <div className="w-[33.456rem] flex items-start justify-between gap-[1.25rem] max-w-full text-center text-[1.613rem] mq625:flex-wrap mq625:gap-[1.25rem]">
              <div className="relative leading-[2.15rem] font-light z-[1] mq450:text-[1.313rem] mq450:leading-[1.75rem]">
                Patient Satisfaction
                <br /> Rate
              </div>
              <div className="relative leading-[2.15rem] font-light z-[1] mq450:text-[1.313rem] mq450:leading-[1.75rem]">
                Medical <br />
                Professionals
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="w-[32.956rem] flex items-start pt-[0rem] px-[1.75rem] pb-[15.712rem] box-border max-w-full shrink-0 text-left text-[2.544rem] text-darkslateblue-100 font-poppins mq450:pb-[10.188rem] mq450:box-border">
        <div className="flex-1 flex items-start relative isolate max-w-full">
          {/* ─── DNA BACKGROUND IMAGE ─────────────────────────────────────────
               To move LEFT/RIGHT: change right-[...] — more negative = further right, less negative / positive = further left
               To move UP/DOWN:    change bottom-[...] — more negative = further down
               To resize:          change h-[...] w-[...]                              */}
          <img
            className="h-[29.663rem] w-[55rem] absolute !m-[0] left-[10rem] bottom-[-23.025rem] object-cover object-left shrink-0 z-[1]"
            alt=""
            src="/Mask-group1@2x.png"
          />
          <div className="h-[7.638rem] flex-1 relative font-semibold inline-block max-w-full z-[1] shrink-0">
            WE OFFER PRO DNA
            <br />
            <span className="leading-[100%]">TESTING</span>
          </div>
        </div>
      </section>
      <div id="section-dna" className="self-stretch">
        <MobileDnaContainer />
      </div>
      <section className="self-stretch flex items-start justify-center py-[0rem] pl-[17.625rem] pr-[1.25rem] shrink-0 text-left text-[3.263rem] text-white font-poppins mq625:pl-[8.813rem] mq625:box-border mq450:pl-[1.25rem] mq450:box-border">
        <div className="w-[13.969rem] flex flex-col items-start gap-[1.568rem]">
          <div className="self-stretch flex flex-col items-start shrink-0">
            <h2 className="m-0 self-stretch relative text-[length:inherit] leading-[4.569rem] font-semibold font-[inherit] z-[2]">
              99.9%
            </h2>
            <h2 className="m-0 w-[13.25rem] relative text-[2.281rem] font-normal font-[inherit] inline-block z-[3] mt-[-1.438rem]">
              Accurancy
            </h2>
          </div>
          <div className="w-[13.275rem] h-[3.919rem] flex items-start py-[0rem] px-[0.937rem] box-border text-right text-[1.306rem]">
            <div className="self-stretch flex-1 relative shrink-0 z-[2] mq450:text-[1.063rem]">
              DNA matching
              <br />
              <span className="leading-[1.249rem]">Rate</span>
            </div>
          </div>
        </div>
      </section>
      <h2 ref={tenKRef} className="!!m-[0 important] w-[17.644rem] absolute top-[178.15rem] right-[-0.519rem] text-[length:inherit] leading-[7.313rem] font-bold font-[inherit] inline-block z-[1] shrink-0">{`${tenK}K+ `}</h2>
      <div id="section-doctors" className="self-stretch">
        <MobileFrameComponent6 />
      </div>
      <section id="section-departments" className="self-stretch flex flex-col items-start gap-[1.537rem] max-w-full shrink-0 text-left text-[1.538rem] text-black font-poppins">
        <div className="flex items-start py-[0rem] px-[0.937rem]">
          <div className="rounded-[1.9876rem] bg-orange flex items-start pt-[1.193rem] px-[2.25rem] pb-[1.218rem]">
            <div className="h-[4.35rem] w-[15.025rem] relative rounded-[1.9876rem] bg-orange hidden shrink-0" />
            <h2 className="m-0 relative text-[length:inherit] leading-[125.91%] font-medium font-[inherit] z-[1] shrink-0 mq450:text-[1.25rem] mq450:leading-[1.563rem]">
              DEPARTMENTS
            </h2>
          </div>
        </div>
        <div id="section-packages" className="self-stretch">
          <MobileFrameComponent4 />
        </div>
        <div id="section-faq" className="self-stretch">
          <MobileFrameComponent5 />
        </div>
      </section>
      <section className="self-stretch bg-white flex flex-col items-stretch shrink-0 pt-[1.5rem] pb-[3rem]">
        <div style={{ borderRadius: "0", overflow: "hidden", background: "#f8f9ff" }}>
          <MobileFooter />
        </div>
      </section>
    </div>
  );
};

MobilePhone.propTypes = {
  className: PropTypes.string,
};

export default MobilePhone;
