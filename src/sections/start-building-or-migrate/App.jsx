import { useEffect, useRef, useState } from 'react';

export default function App() {
  const section = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setVisible(true);
        observer.disconnect();
      }
    }, { threshold: 0.1 });
    observer.observe(section.current);
    return () => observer.disconnect();
  }, []);

  return (
    <main>
      <section ref={section} className={`build-section${visible ? ' is-visible' : ''}`} aria-labelledby="build-title">
        <div className="heading-wrap">
          <h2 id="build-title">Start building or migrate today</h2>
        </div>
        <div className="actions">
          <a className="button trial" href="https://www.tigerdata.com/go/trial">
            <span>Start a free trial</span>
            <span className="arrow" aria-hidden="true">
              <svg viewBox="0 0 256 256"><path d="M200,64V168a8,8,0,0,1-16,0V83.31L69.66,197.66a8,8,0,0,1-11.32-11.32L172.69,72H88a8,8,0,0,1,0-16H192A8,8,0,0,1,200,64Z" /></svg>
            </span>
          </a>
          <a className="button sales" href="https://www.tigerdata.com/contact"><span>Contact sales</span></a>
        </div>
      </section>
    </main>
  );
}
