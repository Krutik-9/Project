import PropTypes from "prop-types";

const ProfileNameSocials = ({ className = "" }) => {
 return (
 <div
 className={`w-num-338 h-num-459 absolute !m-0 top-[0px] right-[-213px] bottom-[0px] block gap-0 items-start shrink-0 ${className}`}
 >
 <div className="absolute top-[0px] left-[0px] rounded-num-20 bg-white w-full h-full block z-[1]" />
 <div className="absolute w-[318px] top-[9px] right-[10px] left-[10px] rounded-num-10 [background:linear-gradient(135.19deg,_#e2e9fb,_#aec2db)] h-[309px] block gap-0 items-start z-[2]">
 <img
 className="absolute top-[8px] left-[41px] w-[235px] h-num-301 object-cover block z-[3]"
 alt= ""
 src="/ea6fe185f5a1f0aedae12d4a4a8dc05d-1@2x.png"
 />
 </div>
 <div className="absolute top-[392px] left-[22px] w-[46px] h-num-46 block gap-0 items-start">
 <div className="absolute top-[0px] left-[0px] rounded-num-50 bg-darkslateblue-100 w-full h-full block z-[2]" />
 <img
 className="absolute top-[11px] left-[11px] w-6 h-6 block gap-0 z-[3]"
 alt= ""
 src="/lets-icons-insta-light1.svg"
 />
 </div>
 <div className="absolute top-[392px] left-[104px] w-[46px] h-num-46 block gap-0 items-start">
 <div className="absolute top-[0px] left-[0px] rounded-num-50 bg-white border-darkslateblue-100 border-solid border-[1px] box-border w-full h-full block z-[2]" />
 <img
 className="absolute top-[7px] left-[7px] w-8 h-8 block gap-0 z-[3]"
 alt= ""
 src="/proicons-facebook.svg"
 />
 </div>
 <div className="absolute top-[392px] left-[186px] w-[46px] h-num-46 block gap-0 items-start">
 <div className="absolute top-[0px] left-[0px] rounded-num-50 bg-white border-darkslateblue-100 border-solid border-[1px] box-border w-full h-full block z-[2]" />
 <img
 className="absolute top-[8px] left-[8px] w-[30px] h-num-30 block gap-0 z-[3]"
 alt= ""
 src="/ic-round-whatsapp.svg"
 />
 </div>
 <div className="absolute top-[392px] left-[268px] w-[46px] h-num-46 block gap-0 items-start">
 <div className="absolute top-[0px] left-[0px] rounded-num-50 bg-white border-darkslateblue-100 border-solid border-[1px] box-border w-full h-full block z-[2]" />
 <img
 className="absolute top-[10px] left-[10px] w-[26px] h-num-26 block gap-0 z-[3]"
 alt= ""
 src="/carbon-phone-voice.svg"
 />
 </div>
 </div>
 );
};

ProfileNameSocials.propTypes = {
 className: PropTypes.string,
};

export default ProfileNameSocials;
