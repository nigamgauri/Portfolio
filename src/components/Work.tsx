import "./styles/Work.css";
import WorkImage from "./WorkImage";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useEffect } from "react";

const projects = [
  {
    title: "GreenLight Go",
    category: "Computer Vision & Optimization",
    tools: "Python, YOLOv8, OpenCV, Traffic Simulation",
    description: "Real-time ambulance detection and traffic signal control system reducing emergency response delay by up to 80%.",
    image: "/images/greenlight-go.png",
    link: "https://github.com/nigamgauri/GreenLightGo",
  },
  {
    title: "Crypto Monkey",
    category: "Market Intelligence Pipeline",
    tools: "Python, NLP, AWS Lambda, Sentiment Analysis",
    description: "Automated crypto market intelligence pipeline integrating price feeds and NLP-based sentiment analysis with serverless reports.",
    image: "/images/crypto-monkey.png",
    link: "https://github.com/nigamgauri/CryptoMonkey",
  },
  {
    title: "Confusion",
    category: "AI Career Mentorship",
    tools: "Python, FastAPI, SQLite, Tailwind, GSAP",
    description: "AI-powered mentorship platform with an adaptive decision engine that tracks user behavior to provide personalized career tasks.",
    image: "/images/confusion.png",
  },
];

const Work = () => {
  useEffect(() => {
    let translateX: number = 0;

    function setTranslateX() {
      const box = document.getElementsByClassName("work-box");
      const rectLeft = document
        .querySelector(".work-container")!
        .getBoundingClientRect().left;
      const rect = box[0].getBoundingClientRect();
      const parentWidth = box[0].parentElement!.getBoundingClientRect().width;
      let padding: number =
        parseInt(window.getComputedStyle(box[0]).padding) / 2;
      translateX = rect.width * box.length - (rectLeft + parentWidth) + padding;
    }

    setTranslateX();

    let timeline = gsap.timeline({
      scrollTrigger: {
        trigger: ".work-section",
        start: "top top",
        end: `+=${translateX}`,
        scrub: true,
        pin: true,
        id: "work",
      },
    });

    timeline.to(".work-flex", {
      x: -translateX,
      ease: "none",
    });

    return () => {
      timeline.kill();
      ScrollTrigger.getById("work")?.kill();
    };
  }, []);

  return (
    <div className="work-section" id="work">
      <div className="work-container section-container">
        <h2>
          My <span>Work</span>
        </h2>
        <div className="work-flex">
          {projects.map((project, index) => (
            <div className="work-box" key={index}>
              <div className="work-info">
                <div className="work-title">
                  <h3>0{index + 1}</h3>
                  <div>
                    <h4>{project.title}</h4>
                    <p>{project.category}</p>
                  </div>
                </div>
                <h4>Tools and features</h4>
                <p>{project.tools}</p>
              </div>
              <WorkImage
                image={project.image}
                alt={project.title}
                link={project.link}
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Work;
