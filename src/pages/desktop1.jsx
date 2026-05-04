import HeroSection from "../components/hero-section";
import HealthPackages from "../components/health-packages";
import StatsBar from "../components/stats-bar";
import DnaTestingSection from "../components/dna-testing-section";
import DoctorsPanel from "../components/doctors-panel";
import ProfileNameSocials from "../components/profile-name-socials";
import TestimonialCard from "../components/testimonial-card";
import DesktopView from "../components/desktop-view";
import SectionHeading from "../components/section-heading";
import ChooseReasons from "../components/choose-reasons";
import PatientFeedbackContainer from "../components/patient-feedback-container";
import TestimonialsGrid from "../components/testimonials-grid";
import FaqContactSection from "../components/faq-contact-section";
import Footer from "../components/footer";
import HealedIcons from "../components/healed-icons";

const Desktop1 = () => {
 return (
 <div className="w-[1440px] relative bg-white flex flex-col items-end pt-[1755px] px-num-0 pb-num-0 box-border isolate gap-[13px] leading-[normal] tracking-[normal] text-left text-[20px] text-black font-poppins">
 <section id="section-home" className="mt-[-1834.1px] self-stretch h-[1821.1px] relative max-w-full block w-full gap-0 items-start pt-num-0 px-num-0 pb-[68px] box-border shrink-0 mq1350:h-auto mq1350:min-h-[1821.1px]">
 <HeroSection />
 <HealthPackages />
 </section>
 <StatsBar />
 <main id="section-about" className="w-[1651px] h-[1591px] relative max-w-[115%] block gap-0 items-start pt-num-0 px-num-0 pb-num-37 box-border shrink-0 mq1350:h-auto mq1350:min-h-[1591px]">
        <span id="section-doctors" style={{position:"absolute",top:"820px",left:"0px",width:"1px",height:"1px"}} />
 <div className="absolute top-[0px] left-[211px] bg-ghostwhite w-[1440px] flex flex-col items-start pt-num-94 px-num-67 pb-[65px] box-border isolate gap-[78px] max-w-full h-auto">
 <DnaTestingSection />
 <img
 className="w-[364px] absolute !m-0 top-[68px] right-[36px] max-h-full object-cover block h-[317px] z-[2] shrink-0"
 loading="lazy"
 alt= ""
 src="/a956b102778d9078e5b2c1201c5c90ec-1@2x.png"
 />
 <DoctorsPanel />
 </div>
 </main>
 <section className="w-num-271 !m-0 absolute top-[4603px] left-[-344px] flex items-start isolate h-auto gap-0 shrink-0">
 <img
 className="flex-1 relative max-w-full overflow-hidden max-h-full object-cover block h-num-387 z-[3] shrink-0"
 alt= ""
 src="/86f92569efb46d1f956493a9edfbb8cb-4@2x.png"
 />
 <TestimonialCard />
 </section>
 <DesktopView />
<section id="section-departments" className="w-[1505px] h-[753px] relative max-w-[105%] block gap-0 items-start mt-[70px] pt-num-0 px-num-0 pb-[93px] ...">
 <div className="absolute top-[0px] left-[132px] rounded-num-25_5 bg-orange flex items-start py-num-14 px-num-27 box-border w-auto [align-self:unset] h-auto gap-0">
 <div className="relative leading-[125.91%] font-medium block w-auto [align-self:unset] h-auto z-[1] shrink-0">
 DEPARTMENTS
 </div>
 </div>
 <SectionHeading />
 <ChooseReasons />
 </section>
 <section className="self-stretch flex flex-col items-start mt-0 pt-num-0 px-num-0 pb-[10px] box-border max-w-full w-full h-auto gap-[0px] shrink-0">
 <div className="self-stretch bg-ghostwhite flex flex-col items-start pt-num-46 px-num-66 pb-[0px] box-border relative gap-[12px] max-w-full w-full h-auto z-[1]">
 <div className="flex items-start py-0 px-0 box-border w-auto h-auto gap-0 mb-2">
              <div className="rounded-[25.5px] bg-orange flex items-start py-[14px] px-[27px] box-border w-auto h-auto gap-0">
                <div className="relative leading-[125.91%] font-medium block w-auto h-auto z-[1] shrink-0 text-black text-[18px] font-poppins">
                  PATIENTS
                </div>
              </div>
            </div>
            <PatientFeedbackContainer />
 <TestimonialsGrid />
 </div>
 <FaqContactSection />
 </section>
 <div id="section-contact" className="self-stretch w-full"><Footer /></div>
 <HealedIcons />
 </div>
 );
};

export default Desktop1;
