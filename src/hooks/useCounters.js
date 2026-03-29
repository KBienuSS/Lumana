import { useEffect } from 'react';

export function useCounters() {
  useEffect(() => {
    const counters = document.querySelectorAll('.stat-num');
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            const target = e.target;
            const text = target.textContent;
            const num = parseFloat(text);
            const suffix = text.replace(/[\d.]/g, '');
            if (!isNaN(num)) {
              let start = 0;
              const duration = 1800;
              const step = (timestamp) => {
                if (!start) start = timestamp;
                const progress = Math.min((timestamp - start) / duration, 1);
                const eased = 1 - Math.pow(1 - progress, 3);
                target.textContent = Math.round(eased * num) + suffix;
                if (progress < 1) requestAnimationFrame(step);
              };
              requestAnimationFrame(step);
            }
            observer.unobserve(target);
          }
        });
      },
      { threshold: 0.5 }
    );
    counters.forEach((c) => observer.observe(c));
    return () => observer.disconnect();
  }, []);
}
