import { useEffect, useRef } from "react";
import "./styles/WhatIDo.css";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const WhatIDo = () => {
  const containerRef = useRef<(HTMLDivElement | null)[]>([]);
  const setRef = (el: HTMLDivElement | null, index: number) => { containerRef.current[index] = el; };

  useEffect(() => {
    if (!ScrollTrigger.isTouch) return;
    const handlers = new Map<HTMLDivElement, () => void>();
    containerRef.current.forEach((container) => {
      if (!container) return;
      container.classList.remove("what-noTouch");
      const handler = () => handleClick(container);
      handlers.set(container, handler);
      container.addEventListener("click", handler);
    });
    return () => { handlers.forEach((handler, container) => container.removeEventListener("click", handler)); handlers.clear(); };
  }, []);

  return (
    <div className="whatIDO">
      <div className="what-box">
        <h2 className="title">W<span className="hat-h2">HAT</span><div>I<span className="do-h2"> DO</span></div></h2>
      </div>
      <div className="what-box">
        <div className="what-box-in">
          <div className="what-border2">
            <svg width="100%">
              <line x1="0" y1="0" x2="0" y2="100%" stroke="white" strokeWidth="2" strokeDasharray="7,7" />
              <line x1="100%" y1="0" x2="100%" y2="100%" stroke="white" strokeWidth="2" strokeDasharray="7,7" />
            </svg>
          </div>
          <div className="what-content what-noTouch" ref={(el) => setRef(el, 0)}>
            <div className="what-border1">
              <svg height="100%">
                <line x1="0" y1="0" x2="100%" y2="0" stroke="white" strokeWidth="2" strokeDasharray="6,6" />
                <line x1="0" y1="100%" x2="100%" y2="100%" stroke="white" strokeWidth="2" strokeDasharray="6,6" />
              </svg>
            </div>
            <div className="what-corner"></div>
            <div className="what-content-in">
              <h3>DEVELOP</h3><h4>Data Science & AI Systems</h4>
              <p>I build scalable data pipelines, AI models, and production-ready machine learning systems — from RAG pipelines to real-time analytics.</p>
              <h5>Skillset & tools</h5>
              <div className="what-content-flex">
                {["Python","C++","Java","Django","REST APIs","LangChain","RAG","TensorFlow","PyTorch","AWS Lambda"].map(t => <div className="what-tags" key={t}>{t}</div>)}
              </div>
              <div className="what-arrow"></div>
            </div>
          </div>
          <div className="what-content what-noTouch" ref={(el) => setRef(el, 1)}>
            <div className="what-border1">
              <svg height="100%">
                <line x1="0" y1="100%" x2="100%" y2="100%" stroke="white" strokeWidth="2" strokeDasharray="6,6" />
              </svg>
            </div>
            <div className="what-corner"></div>
            <div className="what-content-in">
              <h3>SOLVE</h3><h4>Algorithms & Competitions</h4>
              <p>Expert competitive programmer (Codeforces 1616, CodeChef 1604) with strong problem-solving in data structures, algorithms, and system design.</p>
              <h5>Skillset & tools</h5>
              <div className="what-content-flex">
                {["Data Structures","Algorithms","SQL","Git/GitHub","OpenCV","YOLOv8","Hugging Face","Pandas","NumPy","Matplotlib"].map(t => <div className="what-tags" key={t}>{t}</div>)}
              </div>
              <div className="what-arrow"></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
export default WhatIDo;

function handleClick(container: HTMLDivElement) {
  container.classList.toggle("what-content-active");
  container.classList.remove("what-sibling");
  if (container.parentElement) {
    Array.from(container.parentElement.children).forEach((sibling) => {
      if (sibling !== container) { sibling.classList.remove("what-content-active"); sibling.classList.toggle("what-sibling"); }
    });
  }
}
