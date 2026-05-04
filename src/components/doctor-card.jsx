import PropTypes from "prop-types";

const SocialIcon = ({ bg, border, children }) => (
  <div
    className="h-[46px] w-[46px] relative block cursor-pointer"
    style={{ transition: "transform 0.2s ease" }}
    onMouseEnter={e => e.currentTarget.style.transform = "translateY(-6px)"}
    onMouseLeave={e => e.currentTarget.style.transform = "translateY(0px)"}
  >
    <div
      className="absolute top-0 left-0 rounded-full w-full h-full block"
      style={{ background: bg, border: border || "none" }}
    />
    {children}
  </div>
);

const DoctorCard = ({ className = "", doctorImageSrc }) => {
  return (
    <section
      data-anim="up"
      className={`flex flex-col items-start pt-[37px] px-0 pb-0 box-border max-w-full w-auto h-auto gap-0 text-left text-[20px] text-darkslateblue-100 font-poppins ${className}`}
    >
      <div className="self-stretch rounded-[20px] bg-white flex flex-col items-start pt-[9px] px-[10px] pb-[21px] box-border gap-[9px] max-w-full w-full h-auto z-[2]">
        {/* Doctor photo */}
        <div className="self-stretch rounded-[10px] [background:linear-gradient(135.19deg,_#e2e9fb,_#aec2db)] flex items-start pt-[8px] px-[41px] pb-0 box-border w-full h-auto gap-0 z-[3] shrink-0">
          <img
            className="flex-1 relative max-w-full overflow-hidden max-h-full object-cover block h-[301px] z-[4] shrink-0"
            loading="lazy"
            alt=""
            src={doctorImageSrc}
          />
        </div>

        {/* Name + role */}
        <div className="self-stretch flex items-start py-0 pl-[12px] pr-[14px] box-border w-full h-auto gap-0 shrink-0">
          <div className="flex-1 flex flex-col items-start gap-[15px] h-auto">
            <div className="w-[167px] flex flex-col items-start h-auto gap-[-12px]">
              <div className="relative font-semibold block min-w-[114px] w-auto h-auto z-[3] mq450:text-[16px]">
                Om Pawar
              </div>
              <div className="self-stretch relative text-[18px] block w-full h-auto z-[4] mt-[-12px]">
                Heart Surgeon
              </div>
            </div>

            {/* Social icons — each lifts on hover */}
            <div className="self-stretch flex items-start justify-between gap-5 w-full h-auto mq800:flex-wrap mq800:justify-center">
              {/* Instagram */}
              <SocialIcon bg="#1a3a6b">
                <img className="absolute top-[11px] left-[11px] w-6 h-6 block z-[4]" alt="" src="/lets-icons-insta-light1.svg" />
              </SocialIcon>

              {/* Facebook */}
              <SocialIcon bg="white" border="1px solid #1a3a6b">
                <img className="absolute top-[7px] left-[7px] w-8 h-8 block z-[4]" alt="" src="/proicons-facebook.svg" />
              </SocialIcon>

              {/* WhatsApp */}
              <SocialIcon bg="white" border="1px solid #1a3a6b">
                <img className="absolute top-[8px] left-[8px] w-[30px] h-[30px] block z-[4]" alt="" src="/ic-round-whatsapp.svg" />
              </SocialIcon>

              {/* Phone */}
              <SocialIcon bg="white" border="1px solid #1a3a6b">
                <img className="absolute top-[10px] left-[10px] w-[26px] h-[26px] block z-[4]" alt="" src="/carbon-phone-voice.svg" />
              </SocialIcon>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

DoctorCard.propTypes = {
  className: PropTypes.string,
  doctorImageSrc: PropTypes.string,
};

export default DoctorCard;
