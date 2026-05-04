import { useEffect } from "react";
import DepartmentsSecurity from "./departments-security";
import DepartmentsSecurity1 from "./departments-security1";
import PropTypes from "prop-types";

/* Inject card animation CSS once */
const CARD_CSS = `
  .dept-card {
    transition: transform 0.35s cubic-bezier(0.22,1,0.36,1),
                box-shadow 0.35s cubic-bezier(0.22,1,0.36,1),
                background 0.35s ease;
    transform-style: preserve-3d;
    will-change: transform;
    cursor: pointer;
  }

  /* Each card gets its own personality */
  .dept-card-1:hover { transform: translateY(-10px) rotate(-2deg); box-shadow: 0 20px 40px rgba(5,82,170,0.18); }
  .dept-card-2:hover { transform: translateY(-12px) scale(1.04); box-shadow: 0 24px 48px rgba(5,82,170,0.20); }
  .dept-card-3:hover { transform: translateY(-10px) rotate(2deg); box-shadow: 0 20px 40px rgba(5,82,170,0.18); }
  .dept-card-4:hover { transform: translateY(-14px); box-shadow: 0 28px 50px rgba(5,82,170,0.22); }
  .dept-card-5:hover { transform: translateY(-10px) skewY(-1deg); box-shadow: 0 22px 44px rgba(5,82,170,0.20); }
  .dept-card-6:hover { transform: translateY(-12px) rotate(-1.5deg) scale(1.03); box-shadow: 0 24px 48px rgba(5,82,170,0.22); }
  .dept-card-7:hover { transform: translateY(-10px) skewX(1deg); box-shadow: 0 20px 42px rgba(5,82,170,0.18); }
  .dept-card-8:hover { transform: translateY(-13px) scale(1.04); box-shadow: 0 26px 50px rgba(5,82,170,0.20); }

  /* Icon bounce on card hover */
  .dept-card:hover .dept-icon {
    transform: scale(1.18) rotate(-6deg);
    transition: transform 0.35s cubic-bezier(0.34,1.56,0.64,1);
  }
  .dept-icon {
    transition: transform 0.3s ease;
  }

  /* Number pulse */
  .dept-card:hover .dept-num {
    color: #0552aa;
    transition: color 0.3s ease;
  }
  .dept-num { transition: color 0.3s ease; }
`;

let cssInjected = false;
function injectCardCSS() {
  if (cssInjected) return;
  const s = document.createElement("style");
  s.id = "dept-card-css";
  s.textContent = CARD_CSS;
  document.head.appendChild(s);
  cssInjected = true;
}

const ChooseReasons = ({ className = "" }) => {
  useEffect(() => { injectCardCSS(); }, []);

  return (
    <div
      className={`absolute top-[186px] left-[132px] w-[1305px] h-[474px] flex items-start flex-wrap content-start gap-x-[17.7px] gap-y-[30px] text-left text-[20px] text-darkslateblue-100 font-poppins ${className}`}
    >
      {/* ── 01 Certifications ── */}
      <div data-anim="scale" className="dept-card dept-card-1 anim-d1 w-num-312 rounded-num-20 bg-aliceblue flex flex-col items-start pt-num-12 pb-num-43 pl-num-20 pr-num-14 box-border gap-5 h-auto hover:[background:linear-gradient(116.77deg,_#f0f4ff,_#b1c5dd)]">
        <div className="self-stretch flex flex-col items-start py-num-0 pl-num-0 pr-num-3 box-border gap-2 w-full h-auto shrink-0">
          <div className="self-stretch flex items-start justify-between gap-5 w-full h-auto">
            <div className="flex flex-col items-start pt-num-13 px-num-0 pb-num-0 box-border w-auto [align-self:unset] h-auto gap-0">
              <h3 className="dept-num m-0 relative text-[length:inherit] font-normal font-[inherit] block w-auto [align-self:unset] h-auto z-[2] mq450:text-num-16">01</h3>
            </div>
            <div className="h-num-55 w-[55px] relative block gap-0 items-start dept-icon">
              <div className="absolute top-[0px] left-[0px] rounded-num-50 bg-white w-full h-full block z-[2]" />
              <img className="cursor-pointer [border:none] p-num-0 bg-[transparent] absolute top-[12px] left-[11px] w-8 h-8 block gap-0 z-[3]" alt="" src="/ph-certificate-thin.svg" />
            </div>
          </div>
          <div className="w-num-185 flex items-start py-num-0 px-num-2 box-border h-auto gap-0">
            <h3 className="m-0 flex-1 relative text-[length:inherit] font-semibold font-[inherit] block h-auto z-[2] mq450:text-num-16">Certifications</h3>
          </div>
        </div>
        <div className="self-stretch flex items-start py-num-0 pl-num-2 pr-num-0 box-border w-full h-auto gap-0 shrink-0 text-num-15">
          <div className="relative leading-num-18 block w-auto [align-self:unset] h-auto z-[2]">
            NABL / ISO accredited as applicable. Maintaining quality and compliance <br />standards.
          </div>
        </div>
      </div>

      {/* ── 02 Advanced Equipment ── */}
      <div data-anim="scale" className="dept-card dept-card-2 anim-d2 w-num-312 rounded-num-20 bg-aliceblue flex flex-col items-start pt-num-12 pb-num-43 pl-num-19 pr-num-11 box-border gap-5 h-auto text-left text-[20px] text-darkslateblue-100 font-poppins hover:[background:linear-gradient(116.77deg,_#f0f4ff,_#b1c5dd)]">
        <div className="self-stretch flex flex-col items-start gap-2 w-full h-auto shrink-0">
          <div className="self-stretch flex items-start justify-between py-num-0 pl-num-0 pr-num-7 box-border gap-5 w-full h-auto">
            <div className="flex flex-col items-start pt-num-13 px-num-0 pb-num-0 box-border w-auto [align-self:unset] h-auto gap-0">
              <h3 className="dept-num m-0 relative text-[length:inherit] font-normal font-[inherit] block w-auto [align-self:unset] h-auto z-[2] mq450:text-num-16">02</h3>
            </div>
            <div className="h-num-55 w-[55px] relative block gap-0 items-start dept-icon">
              <div className="absolute top-[0px] left-[0px] rounded-num-50 bg-white w-full h-full block z-[2]" />
              <img className="cursor-pointer [border:none] p-num-0 bg-[transparent] absolute top-[14px] left-[14px] w-7 h-7 block gap-0 z-[3]" alt="" src="/streamline-freehand-role-playing-games-icon-weapon-equipment-crate-chest.svg" />
            </div>
          </div>
          <h3 className="m-0 self-stretch relative text-[length:inherit] font-semibold font-[inherit] block w-full h-auto z-[2] mq450:text-num-16">Advanced Equipment</h3>
        </div>
        <div className="flex items-start py-num-0 px-num-2 box-border w-auto [align-self:unset] h-auto gap-0 shrink-0 text-num-15">
          <div className="relative leading-num-18 block w-auto [align-self:unset] h-auto z-[2]">{`Modern, approved diagnostic \nmachines. Accurate and reliable\ntesting.`}</div>
        </div>
      </div>

      {/* ── 03 Turnaround Time (TAT) ── */}
      <div data-anim="scale" className="dept-card dept-card-3 anim-d1 w-num-312 rounded-num-20 bg-aliceblue flex flex-col items-start pt-num-12 pb-num-43 pl-num-18 pr-num-10 box-border gap-5 h-auto hover:[background:linear-gradient(116.77deg,_#f0f4ff,_#b1c5dd)]">
        <div className="self-stretch flex flex-col items-start gap-2 w-full h-auto shrink-0">
          <div className="self-stretch flex items-start justify-between py-num-0 pl-num-0 pr-num-9 box-border gap-5 w-full h-auto">
            <div className="flex flex-col items-start pt-num-13 px-num-0 pb-num-0 box-border w-auto [align-self:unset] h-auto gap-0">
              <h3 className="dept-num m-0 relative text-[length:inherit] font-normal font-[inherit] block w-auto [align-self:unset] h-auto z-[1] mq450:text-num-16">03</h3>
            </div>
            <div className="h-num-55 w-[55px] relative block gap-0 items-start dept-icon">
              <div className="absolute top-[0px] left-[0px] rounded-num-50 bg-white w-full h-full block z-[1]" />
              <img className="cursor-pointer [border:none] p-num-0 bg-[transparent] absolute top-[10px] left-[10px] w-9 h-9 block gap-0 z-[2]" alt="" src="/formkit-time.svg" />
            </div>
          </div>
          <div className="self-stretch flex items-start py-num-0 pl-num-2 pr-num-0 box-border w-full h-auto gap-0">
            <h3 className="m-0 flex-1 relative text-[length:inherit] font-semibold font-[inherit] block h-auto z-[1] mq450:text-num-16">Turnaround Time (TAT)</h3>
          </div>
        </div>
        <div className="flex items-start py-num-0 pl-num-4 pr-num-9 box-border w-auto [align-self:unset] h-auto gap-0 shrink-0 text-num-15">
          <div className="relative leading-num-18 block w-auto [align-self:unset] h-auto z-[1]">
            Reports delivered within committed <br />timelines. Urgent cases handled <br />on priority.
          </div>
        </div>
      </div>

      {/* ── 04 Expert Team ── */}
      <div data-anim="scale" className="dept-card dept-card-4 anim-d2 w-num-312 rounded-num-20 bg-aliceblue flex flex-col items-start pt-num-12 pb-num-43 pl-num-20 pr-num-10 box-border gap-5 h-auto text-left text-[20px] text-darkslateblue-100 font-poppins hover:[background:linear-gradient(116.77deg,_#f0f4ff,_#b1c5dd)]">
        <div className="self-stretch flex flex-col items-start gap-2 w-full h-auto shrink-0">
          <div className="self-stretch flex items-start justify-between py-num-0 pl-num-0 pr-num-7 box-border gap-5 w-full h-auto">
            <div className="flex flex-col items-start pt-num-13 px-num-0 pb-num-0 box-border w-auto [align-self:unset] h-auto gap-0">
              <h3 className="dept-num m-0 relative text-[length:inherit] font-normal font-[inherit] block w-auto [align-self:unset] h-auto z-[2] mq450:text-num-16">04</h3>
            </div>
            <div className="h-num-55 w-[55px] relative block gap-0 items-start dept-icon">
              <div className="absolute top-[0px] left-[0px] rounded-num-50 bg-white w-full h-full block z-[2]" />
              <img className="cursor-pointer [border:none] p-num-0 bg-[transparent] absolute top-[10px] left-[10px] w-[34px] h-[34px] block gap-0 z-[3]" alt="" src="/fluent-people-team-28-regular.svg" />
            </div>
          </div>
          <h3 className="m-0 self-stretch relative text-[length:inherit] font-semibold font-[inherit] block w-full h-auto z-[2] mq450:text-num-16">Expert Team</h3>
        </div>
        <div className="flex items-start py-num-0 px-num-2 box-border w-auto [align-self:unset] h-auto gap-0 shrink-0 text-num-15">
          <div className="relative leading-num-18 block w-auto [align-self:unset] h-auto z-[2]">{`Experienced radiologists and \npathologists. Accurate diagnosis \nand reporting.`}</div>
        </div>
      </div>

      {/* ── 05 Data Security ── */}
      <div data-anim="scale" className="dept-card dept-card-5 w-num-312 rounded-num-20 bg-aliceblue flex flex-col items-start pt-num-12 px-num-18 pb-num-61 box-border gap-5 w-auto [align-self:unset] h-auto hover:[background:linear-gradient(116.77deg,_#f0f4ff,_#b1c5dd)]">
        <div className="self-stretch flex flex-col items-start py-num-0 pl-num-0 pr-num-1 box-border gap-2 w-full h-auto shrink-0">
          <div className="self-stretch flex items-start justify-between gap-5 w-full h-auto">
            <div className="flex flex-col items-start pt-num-13 px-num-0 pb-num-0 box-border w-auto [align-self:unset] h-auto gap-0">
              <h3 className="dept-num m-0 relative text-[length:inherit] font-normal font-[inherit] block w-auto [align-self:unset] h-auto z-[1] mq450:text-num-16">05</h3>
            </div>
            <div className="h-num-55 w-[55px] relative block gap-0 items-start dept-icon">
              <div className="absolute top-[0px] left-[0px] rounded-num-50 bg-white w-full h-full block z-[1]" />
              <img className="cursor-pointer [border:none] p-num-0 bg-[transparent] absolute top-[12px] left-[12px] w-8 h-8 block gap-0 z-[2]" alt="" src="/hugeicons-security.svg" />
            </div>
          </div>
          <div className="w-num-185 flex items-start py-num-0 px-num-2 box-border h-auto gap-0">
            <h3 className="m-0 flex-1 relative text-[length:inherit] font-semibold font-[inherit] block h-auto z-[1] mq450:text-num-16">Data Security</h3>
          </div>
        </div>
        <div className="flex items-start py-num-0 pl-num-2 pr-num-6 box-border w-auto [align-self:unset] h-auto gap-0 shrink-0 text-num-15">
          <div className="relative leading-num-18 block w-auto [align-self:unset] h-auto z-[1]">
            Strict patient data confidentiality.<br />Secure digital record management.
          </div>
        </div>
      </div>

      {/* ── 06 Core Departments ── */}
      <div data-anim="scale" className="dept-card dept-card-6 anim-d5 w-num-312 rounded-num-20 bg-aliceblue flex flex-col items-start pt-num-12 pb-num-43 pl-num-19 pr-num-18 box-border gap-5 h-auto text-left text-[20px] text-darkslateblue-100 font-poppins hover:[background:linear-gradient(116.77deg,_#f0f4ff,_#b1c5dd)]">
        <div className="self-stretch flex flex-col items-start gap-2 w-full h-auto shrink-0">
          <div className="self-stretch flex items-start justify-between gap-5 w-full h-auto">
            <div className="flex flex-col items-start pt-num-13 px-num-0 pb-num-0 box-border w-auto [align-self:unset] h-auto gap-0">
              <h3 className="dept-num m-0 relative text-[length:inherit] font-normal font-[inherit] block w-auto [align-self:unset] h-auto z-[1] mq450:text-num-16">06</h3>
            </div>
            <div className="h-num-55 w-[55px] relative block gap-0 items-start dept-icon">
              <div className="absolute top-[0px] left-[0px] rounded-num-50 bg-white w-full h-full block z-[1]" />
              <img className="cursor-pointer [border:none] p-num-0 bg-[transparent] absolute top-[14px] left-[11px] w-[30px] h-num-30 block gap-0 z-[2]" alt="" src="/arcticons-emoji-department-store.svg" />
            </div>
          </div>
          <h3 className="m-0 w-num-220 relative text-[length:inherit] font-semibold font-[inherit] block h-auto z-[1] mq450:text-num-16">Core Departments</h3>
        </div>
        <div className="w-[245px] relative text-num-15 leading-num-18 block h-auto z-[1] shrink-0">
          Available diagnostic specialties. Operated under medical supervision.
        </div>
      </div>

      {/* ── 07 Featured Packages ── */}
      <div data-anim="scale" className="dept-card dept-card-7 anim-d1 w-num-312 rounded-num-20 bg-aliceblue flex flex-col items-start pt-num-12 px-num-18 pb-num-43 box-border gap-5 h-auto hover:[background:linear-gradient(116.77deg,_#f0f4ff,_#b1c5dd)]">
        <div className="self-stretch flex flex-col items-start py-num-0 pl-num-0 pr-num-1 box-border gap-2 w-full h-auto shrink-0">
          <div className="self-stretch flex items-start justify-between gap-5 w-full h-auto">
            <div className="flex flex-col items-start pt-num-13 px-num-0 pb-num-0 box-border w-auto [align-self:unset] h-auto gap-0">
              <h3 className="dept-num m-0 relative text-[length:inherit] font-normal font-[inherit] block w-auto [align-self:unset] h-auto z-[1] mq450:text-num-16">07</h3>
            </div>
            <div className="h-num-55 w-[55px] relative block gap-0 items-start dept-icon">
              <div className="absolute top-[0px] left-[0px] rounded-num-50 bg-white w-full h-full block z-[1]" />
              <img className="cursor-pointer [border:none] p-num-0 bg-[transparent] absolute top-[13px] left-[13px] w-[30px] h-num-30 block gap-0 z-[2]" alt="" src="/material-symbols-light-feature-search-outline.svg" />
            </div>
          </div>
          <div className="w-[228px] flex items-start py-num-0 px-num-4 box-border h-auto gap-0">
            <h3 className="m-0 flex-1 relative text-[length:inherit] font-semibold font-[inherit] block h-auto z-[1] mq450:text-num-16">Featured Packages</h3>
          </div>
        </div>
        <div className="self-stretch flex items-start py-num-0 pl-num-4 pr-num-7 box-border w-full h-auto gap-0 shrink-0 text-num-15">
          <div className="relative leading-num-18 block w-auto [align-self:unset] h-auto z-[1]">
            Health check-up packages offered. Affordable and customized <br />options.
          </div>
        </div>
      </div>

      {/* ── 08 Testimonials ── */}
      <div data-anim="scale" className="dept-card dept-card-8 anim-d5 w-num-312 rounded-num-20 bg-aliceblue flex flex-col items-start pt-num-12 px-num-17 pb-num-61 box-border gap-5 h-auto text-left text-[20px] text-darkslateblue-100 font-poppins hover:[background:linear-gradient(116.77deg,_#f0f4ff,_#b1c5dd)]">
        <div className="self-stretch flex flex-col items-start gap-2 w-full h-auto shrink-0">
          <div className="self-stretch flex items-start justify-between gap-5 w-full h-auto">
            <div className="flex flex-col items-start pt-num-13 px-num-0 pb-num-0 box-border w-auto [align-self:unset] h-auto gap-0">
              <h3 className="dept-num m-0 relative text-[length:inherit] font-normal font-[inherit] block w-auto [align-self:unset] h-auto z-[1] mq450:text-num-16">08</h3>
            </div>
            <div className="h-num-55 w-[55px] relative block gap-0 items-start dept-icon">
              <div className="absolute top-[0px] left-[0px] rounded-num-50 bg-white w-full h-full block z-[1]" />
              <img className="cursor-pointer [border:none] p-num-0 bg-[transparent] absolute top-[14px] left-[11px] w-[34px] h-[34px] block gap-0 z-[2]" alt="" src="/material-symbols-light-feedback-outline.svg" />
            </div>
          </div>
          <h3 className="m-0 w-num-220 relative text-[length:inherit] font-semibold font-[inherit] block h-auto z-[1] mq450:text-num-16">Testimonials</h3>
        </div>
        <div className="w-auto relative text-num-15 leading-num-18 block h-auto z-[1] shrink-0">
          Genuine patient feedback. Trusted healthcare services.
        </div>
      </div>
    </div>
  );
};

ChooseReasons.propTypes = {
  className: PropTypes.string,
};

export default ChooseReasons;
