import PropTypes from "prop-types";

const Footer = ({ className = "" }) => {
  return (
    <section
      data-anim="up"
      className={`self-stretch bg-ghostwhite flex items-start py-num-38 px-num-67 box-border min-h-[688px] max-w-full w-full h-auto gap-0 shrink-0 text-left text-num-28_5 text-black font-poppins mq800:py-num-25 mq800:px-num-33 mq800:box-border ${className}`}
    >
      <div className="flex-1 rounded-[65px] [background:linear-gradient(250.67deg,_rgba(217,_217,_217,_0),_#ffb400)] flex items-end justify-between pt-num-27 pb-[137.4px] pl-num-22 pr-num-17 box-border relative isolate gap-5 max-w-full h-auto z-[1] shrink-0 mq800:gap-5 mq800:pt-num-20 mq800:pb-[89px] mq800:box-border mq1350:flex-wrap mq1350:gap-5">

        {/* Column 1 - Logo + Promise */}
        <section className="flex flex-col items-start pt-num-0 px-num-0 pb-[84px] box-border max-w-full w-auto h-auto gap-0 shrink-0 text-left text-num-28_5 text-black font-poppins mq450:pb-[55px] mq450:box-border">
          <div className="flex flex-col items-start gap-3.5 w-auto h-auto">
            <div className="flex items-start py-num-0 px-num-11 box-border w-auto h-auto gap-0">
              <img className="w-[198px] relative max-h-full object-cover block h-[69px] z-[2]" loading="lazy" alt="" src="/2-1@2x.png" />
            </div>
            <div className="flex flex-col items-start gap-[4.6px] w-auto h-auto">
              <div className="relative font-semibold block w-auto h-auto z-[2] mq450:text-num-23">
                <span className="leading-num-59_4">Elios </span>
                <span className="leading-[37.96px]">Promise</span>
              </div>
              <div className="relative text-num-19 font-medium text-darkslategray-200 block w-auto h-auto z-[2]">
                We deliver trusted and compassionate <br />
                healthcare with modern facilities and a <br />
                patient-first approach — ensuring quality <br />
                treatment, safety, and comfort at every <br />
                step of your healing journey.
              </div>
            </div>
          </div>
        </section>

        {/* Column 2 - Quick Links */}
        <div className="flex flex-col items-start py-num-0 pl-num-0 pr-num-20 box-border gap-[4.6px] w-auto h-auto shrink-0">
          <div className="relative leading-num-59_4 font-semibold block w-auto h-auto z-[2] mq450:text-num-23 mq450:leading-num-48">
            Quick Links
          </div>
          <div className="relative text-num-19 font-medium text-darkslategray-200 block w-auto h-auto z-[2]">
            About US<br />Tests<br />Packages<br />Reports<br />Departments<br />Doctors<br />For Doctors<br />Contact us
          </div>
        </div>

        {/* Column 3 - Contact + Social + Payments */}
        <section className="w-[505px] flex flex-col items-start pt-num-0 px-num-0 pb-[20px] box-border max-w-full h-auto gap-0 shrink-0 text-left text-num-28_5 text-black font-poppins">
          <div className="self-stretch flex items-start gap-[45.5px] w-full h-auto mq800:gap-[23px] mq800:flex-wrap" style={{alignItems:"flex-start"}}>

            {/* Contact Us sub-column */}
            <div className="flex-1 flex flex-col items-start min-w-[148px] h-auto gap-[8px]">
              <div className="flex items-start py-num-0 px-num-1 box-border w-auto h-auto gap-0">
                <div className="relative leading-num-59_4 font-semibold block w-auto h-auto z-[2] mq450:text-num-23 mq450:leading-num-48">
                  Contact Us
                </div>
              </div>
              <div className="self-stretch flex flex-col items-start gap-3 w-full h-auto relative text-num-19 text-darkslategray-200">
                <div className="flex items-start py-num-0 px-num-1 box-border w-auto h-auto gap-0">
                  <div className="flex items-start w-auto h-auto gap-0">
                    <div className="flex flex-col items-start pt-[33.2px] px-num-0 pb-num-0 box-border w-auto h-auto gap-0">
                      <img className="cursor-pointer [border:none] p-num-0 bg-[transparent] w-[22.8px] relative max-h-full shrink-0 block h-[22.8px] gap-0 z-[4]" alt="" src="/ic-round-phone.svg" />
                    </div>
                    <div className="relative font-medium block shrink-0 w-auto h-auto z-[3]">
                      {``}<br />{`+919684019396 `}
                    </div>
                  </div>
                </div>
                <div className="self-stretch flex items-start w-full h-auto gap-0">
                  <img className="cursor-pointer [border:none] p-num-0 bg-[transparent] w-6 relative max-h-full block h-6 gap-0 z-[3]" alt="" src="/mdi-location.svg" />
                  <div className="flex-1 flex flex-col items-start pt-num-2 px-num-0 pb-num-0 box-border h-auto gap-0">
                    <div className="relative leading-[116%] font-medium block w-auto h-auto z-[2]">
                      RTPS Road, Besides <br />Asli Coffee, Nr. Police <br />Training Center,<br />Surendra Nagar, <br />Nagpur - 440015
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Follow Us + We Are Accept sub-column */}
            <div className="flex-1 min-w-[151px] flex flex-col gap-[10px]">
              {/* Follow Us */}
              <div className="leading-num-59_4 font-semibold mq450:text-num-23 mq450:leading-num-48">
                Follow Us
              </div>
              <div className="flex items-center gap-[7.57px]">
                <img className="cursor-pointer [border:none] p-num-0 bg-[transparent] w-[36.1px] h-num-36_1 block" alt="" src="/ic-baseline-facebook.svg" />
                <img className="cursor-pointer [border:none] p-num-0 bg-[transparent] w-[36.1px] h-num-36_1 block" alt="" src="/ri-instagram-fill.svg" />
                <img className="w-[28.5px] h-[28.5px] object-cover block" alt="" src="/prime-twitter@2x.png" />
                <img className="cursor-pointer [border:none] p-num-0 bg-[transparent] w-[36.1px] h-num-36_1 block" alt="" src="/iconoir-youtube-solid.svg" />
              </div>
              {/* We Are Accept */}
              <div className="leading-num-59_4 font-semibold mt-[4px] mq450:text-num-23 mq450:leading-num-48">
                We Are Accept
              </div>
              {/* Payment icons — 2 rows × 3 cols with real logo images */}
              <div style={{display:"grid",gridTemplateColumns:"repeat(3,72px)",gap:"6px"}}>
                {/* 1. American Express */}
                <div style={{height:"38px",background:"white",borderRadius:"6px",display:"flex",alignItems:"center",justifyContent:"center",padding:"5px 6px",boxSizing:"border-box"}}>
                  <img style={{width:"100%",height:"100%",objectFit:"contain",display:"block"}} loading="lazy" alt="American Express" src="/download-1@2x.png" />
                </div>
                {/* 2. UPI */}
                <div style={{height:"38px",background:"white",borderRadius:"6px",display:"flex",alignItems:"center",justifyContent:"center",padding:"5px 6px",boxSizing:"border-box"}}>
                  <img style={{width:"100%",height:"100%",objectFit:"contain",display:"block"}} loading="lazy" alt="UPI" src="/download-4@2x.png" />
                </div>
                {/* 3. Mastercard */}
                <div style={{height:"38px",background:"white",borderRadius:"6px",display:"flex",alignItems:"center",justifyContent:"center",padding:"4px",boxSizing:"border-box"}}>
                  <img style={{width:"100%",height:"100%",objectFit:"contain",display:"block"}} loading="lazy" alt="Mastercard" src="/download-5@2x.png" />
                </div>
                {/* 4. Visa */}
                <div style={{height:"38px",background:"white",borderRadius:"6px",display:"flex",alignItems:"center",justifyContent:"center",padding:"5px 8px",boxSizing:"border-box"}}>
                  <img style={{width:"100%",height:"100%",objectFit:"contain",display:"block"}} loading="lazy" alt="Visa" src="/download-6@2x.png" />
                </div>
                {/* 5. Paytm */}
                <div style={{height:"38px",background:"white",borderRadius:"6px",display:"flex",alignItems:"center",justifyContent:"center",padding:"4px 6px",boxSizing:"border-box"}}>
                  <img style={{width:"100%",height:"100%",objectFit:"contain",display:"block"}} loading="lazy" alt="Paytm" src="/paytm-logo-paytm-icon-free-free-vector-1@2x.png" />
                </div>
                {/* 6. NEFT */}
                <div style={{height:"38px",background:"white",borderRadius:"6px",display:"flex",alignItems:"center",justifyContent:"center",padding:"4px 5px",boxSizing:"border-box"}}>
                  <img style={{width:"100%",height:"100%",objectFit:"contain",display:"block"}} loading="lazy" alt="NEFT" src="/download-7@2x.png" />
                </div>
              </div>
            </div>

          </div>
        </section>

      </div>
    </section>
  );
};

Footer.propTypes = {
  className: PropTypes.string,
};

export default Footer;
