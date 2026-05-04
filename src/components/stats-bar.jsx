import PropTypes from "prop-types";
import { useEffect, useRef, useState } from "react";

function useCountUp(target, duration = 1800, isVisible) {
  const [count, setCount] = useState(0);
  const hasRun = useRef(false);

  useEffect(() => {
    if (!isVisible || hasRun.current) return;
    hasRun.current = true;

    // Parse numeric part
    const numMatch = String(target).match(/[\d.]+/);
    if (!numMatch) { setCount(target); return; }
    const end = parseFloat(numMatch[0]);
    const suffix = String(target).replace(numMatch[0], "");
    const start = performance.now();

    const tick = (now) => {
      const elapsed = now - start;
      const progress = Math.min(elapsed / duration, 1);
      // ease out cubic
      const ease = 1 - Math.pow(1 - progress, 3);
      const current = Math.round(ease * end);
      setCount(current + suffix);
      if (progress < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }, [isVisible, target, duration]);

  return isVisible && hasRun.current ? count : 0;
}

const StatItem = ({ value, label, delay, suffix = "" }) => {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setVisible(true); io.disconnect(); } },
      { threshold: 0.2 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const display = useCountUp(value, 1800, visible);

  return (
    <div
      ref={ref}
      data-anim="scale"
      className={`anim-d${delay} flex flex-col items-center h-auto gap-0 shrink-0`}
    >
      <h2
        className="m-0 relative text-num-50 leading-num-68 font-bold font-poppins block shrink-0 h-auto z-[1]"
        style={{ minWidth: "100px", textAlign: "center" }}
      >
        {visible ? display : "0" + suffix}
      </h2>
      <div className="relative text-num-15 leading-num-20 font-light text-center block shrink-0 h-auto z-[2]">
        {label}
      </div>
    </div>
  );
};

const StatsBar = ({ className = "" }) => {
  return (
    <header
      data-anim="up"
      className={`self-stretch bg-lavender-200 flex items-end justify-between pt-num-33 pb-num-32 pl-[141px] pr-[170px] box-border gap-5 max-w-full w-full h-auto shrink-0 text-left text-num-50 text-black font-poppins mq450:gap-5 mq450:pl-num-20 mq450:pr-num-20 mq450:box-border mq800:gap-5 mq800:pl-num-70 mq800:pr-[85px] mq800:box-border ${className}`}
    >
      <StatItem value="95%" label={<>Positive Reviews by <br /> Patients</>} delay={1} />
      <StatItem value="10K+" label={<>Patients Served <br /> Globally</>} delay={2} />
      <StatItem value="98%" label={<>Patient Satisfaction<br /> Rate</>} delay={3} />
      <StatItem value="30+" label={<>Medical <br /> Professionals</>} delay={4} />
    </header>
  );
};

StatsBar.propTypes = {
  className: PropTypes.string,
};

export default StatsBar;
