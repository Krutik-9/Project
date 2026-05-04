import { useState } from "react";
import PropTypes from "prop-types";

const faqs = [
  {
    q: "How can I book an appointment?",
    a: "You can book an appointment by calling our helpline, visiting our reception desk, or using the online booking form on our website. We're available Monday to Saturday, 8am to 8pm.",
  },
  {
    q: "Do I need an appointment to visit?",
    a: "Walk-in patients are welcome for basic consultations, but we strongly recommend booking an appointment in advance to avoid waiting times and ensure a doctor is available for your specific needs.",
  },
  {
    q: "Do you accept health insurance?",
    a: "Yes, we accept most major health insurance providers. Please carry your insurance card and a valid photo ID. Contact our billing department in advance to confirm your coverage.",
  },
  {
    q: "What are the hospital visiting hours?",
    a: "General visiting hours are 9am to 1pm and 5pm to 8pm daily. ICU and special ward visiting times may differ. Please check with the nursing station for specific ward timings.",
  },
];

const FaqContactSection = ({ className = "" }) => {
  const [openIndex, setOpenIndex] = useState(null);

  const toggle = (i) => {
    // Close current then open new in next tick so both transitions run cleanly
    if (openIndex !== null && openIndex !== i) {
      setOpenIndex(null);
      setTimeout(() => setOpenIndex(i), 10);
    } else {
      setOpenIndex(openIndex === i ? null : i);
    }
  };

  return (
    <div
      className={`self-stretch bg-ghostwhite flex items-start pt-[8px] pb-[40px] pl-[58px] pr-[40px] box-border max-w-full w-full h-auto gap-[60px] relative mq800:pl-[29px] mq800:pb-[30px] mq800:box-border mq800:flex-col mq800:gap-8 mq1350:pb-[40px] mq1350:box-border ${className}`}
    >
      {/* ── LEFT: FAQ accordion ── */}
      <section data-anim="left" className="flex-1 flex flex-col items-start gap-[24px] max-w-full h-auto shrink-0 text-left font-poppins">
        {/* Heading */}
        <h2 data-anim="up" className="m-0 text-[50px] font-semibold text-darkslateblue-100 mq450:text-[30px] mq800:text-[40px]">
          FAQ
        </h2>

        {/* Accordion items */}
        <div className="w-full flex flex-col gap-0">
          {faqs.map((faq, i) => (
            <div key={i} className="w-full border-b border-darkslateblue-100">
              {/* Question row */}
              <button
                onClick={() => toggle(i)}
                className="cursor-pointer bg-transparent border-none w-full flex items-center justify-between py-[16px] pr-2 gap-4 text-left"
              >
                <span className="text-[22px] font-semibold text-darkslateblue-100 font-poppins mq450:text-[16px] mq800:text-[18px]">
                  {faq.q}
                </span>
                {/* + / – toggle */}
                <span
                  className="flex-shrink-0 w-[37px] h-[37px] rounded-full bg-orange flex items-center justify-center text-[24px] font-bold text-darkslateblue-100 font-poppins transition-transform duration-300"
                  style={{ transform: openIndex === i ? "rotate(45deg)" : "rotate(0deg)" }}
                >
                  +
                </span>
              </button>

              {/* Answer — smooth grid-row transition (works with unknown height) */}
              <div
                style={{
                  display: "grid",
                  gridTemplateRows: openIndex === i ? "1fr" : "0fr",
                  transition: "grid-template-rows 0.35s cubic-bezier(0.4,0,0.2,1)",
                }}
              >
                <div style={{ overflow: "hidden" }}>
                  <p className="m-0 pb-[16px] px-1 text-[16px] text-darkslateblue-100 font-poppins leading-[1.6]">
                    {faq.a}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── RIGHT: Get In Touch form ── */}
      <section data-anim="right" className="flex-1 flex flex-col items-start max-w-full h-auto shrink-0 text-left font-poppins [background:linear-gradient(90.47deg,_rgba(244,_247,_255,_0),_#f4f7ff)] pt-[0px] pb-[40px] pl-[40px] pr-[40px] rounded-[20px]">
        <h1 data-anim="up" className="m-0 text-[50px] font-semibold text-darkslateblue-100 mb-[28px] mq450:text-[30px] mq800:text-[40px]">
          GET IN TOUCH
        </h1>

        <div className="w-full flex flex-col gap-[20px] text-[15px] text-darkslateblue-500">
          <input
            className="w-full border-none outline-none bg-white h-[51px] rounded-[25.5px] pt-[17px] px-[19px] pb-[16px] font-poppins text-[15px] text-darkslateblue-500 box-border"
            placeholder="Name"
            type="text"
          />
          <input
            className="w-full border-none outline-none bg-white h-[51px] rounded-[25.5px] pt-[18px] px-[20px] pb-[15px] font-poppins text-[15px] text-darkslateblue-500 box-border"
            placeholder="Email"
            type="text"
          />
          {/* Textarea — was a non-interactive div before, now a real textarea */}
          <textarea
            className="w-full border-none outline-none bg-white rounded-[25.5px] pt-[15px] px-[20px] pb-[15px] font-poppins text-[15px] text-darkslateblue-500 box-border resize-none"
            placeholder="Send Us Message"
            rows={4}
            style={{ fontFamily: "inherit" }}
          />
        </div>

        <button className="cursor-pointer border-none mt-[20px] py-[16px] px-[27px] bg-cornflowerblue rounded-[31px] text-[20px] font-normal font-poppins text-white active:bg-cornflowerblue" style={{position:"relative",top:"0px",transition:"top 0.28s cubic-bezier(0.22,1,0.36,1),background 0.25s,box-shadow 0.28s"}} onMouseEnter={e=>{e.currentTarget.style.top="-6px";e.currentTarget.style.background="#0552aa";e.currentTarget.style.boxShadow="0 12px 32px rgba(5,82,170,0.28)"}} onMouseLeave={e=>{e.currentTarget.style.top="0px";e.currentTarget.style.background="";e.currentTarget.style.boxShadow="none"}}>
          Send Us Message
        </button>
      </section>
    </div>
  );
};

FaqContactSection.propTypes = {
  className: PropTypes.string,
};

export default FaqContactSection;
