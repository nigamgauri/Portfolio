import { useEffect } from "react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { gsap } from "gsap";
import { getLenis } from "../lib/lenisInstance";
import HoverLinks from "./HoverLinks";
import "./styles/Navbar.css";

gsap.registerPlugin(ScrollTrigger);

const Navbar = () => {
  useEffect(() => {
    const links = document.querySelectorAll(".header ul a");
    const handleClick = (e: Event) => {
      if (window.innerWidth <= 1024) return;
      e.preventDefault();
      const target = (e.currentTarget as HTMLAnchorElement).getAttribute("data-href");
      if (!target) return;
      const targetEl = document.querySelector(target);
      if (!targetEl) return;
      const lenis = getLenis();
      if (lenis) {
        lenis.scrollTo(targetEl as HTMLElement, { offset: 0, duration: 1.2, easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)) });
      } else {
        targetEl.scrollIntoView({ behavior: "smooth" });
      }
    };
    links.forEach((link) => link.addEventListener("click", handleClick));
    return () => { links.forEach((link) => link.removeEventListener("click", handleClick)); };
  }, []);

  return (
    <>
      <div className="header">
        <a href="/#" className="navbar-title" data-cursor="disable">GN</a>
        <a href="mailto:nigamgauri24@gmail.com" className="navbar-connect" data-cursor="disable">nigamgauri24@gmail.com</a>
        <ul>
          <li><a data-href="#about" href="#about"><HoverLinks text="ABOUT" /></a></li>
          <li><a data-href="#work" href="#work"><HoverLinks text="WORK" /></a></li>
          <li><a data-href="#contact" href="#contact"><HoverLinks text="CONTACT" /></a></li>
        </ul>
      </div>
      <div className="landing-circle1"></div>
      <div className="landing-circle2"></div>
      <div className="nav-fade"></div>
    </>
  );
};
export default Navbar;
