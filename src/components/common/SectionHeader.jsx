import { useEffect, useRef, useState } from 'react';
import Reveal from './Reveal';
import './SectionHeader.css';

/** Section header: serif title with an accent line that grows while the title is in view. */
export default function SectionHeader({ title, intro, id }) {
  const titleRef = useRef(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const node = titleRef.current;
    if (!node || !('IntersectionObserver' in window)) {
      setInView(true);
      return undefined;
    }
    // Not disconnected on purpose: the line replays every time the section is revisited.
    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), {
      rootMargin: '0px 0px -20% 0px',
      threshold: 0.6,
    });
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  // Measure the widest rendered line of the title so the accent line matches the text,
  // even when the title wraps onto two lines on small screens.
  useEffect(() => {
    const node = titleRef.current;
    if (!node) return undefined;
    const measure = () => {
      const range = document.createRange();
      range.selectNodeContents(node);
      const widest = Math.max(0, ...Array.from(range.getClientRects(), (r) => r.width));
      if (widest) node.style.setProperty('--line-w', `${Math.ceil(widest)}px`);
    };
    measure();
    document.fonts?.ready.then(measure);
    const resize = new ResizeObserver(measure);
    resize.observe(node);
    return () => resize.disconnect();
  }, [title]);

  return (
    <Reveal className="section-header">
      <h2 id={id} ref={titleRef} className={inView ? 'is-in-view' : undefined}>
        {title}
      </h2>
      {intro && <p className="lead">{intro}</p>}
    </Reveal>
  );
}
