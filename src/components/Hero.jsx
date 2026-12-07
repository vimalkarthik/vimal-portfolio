
import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ScrollToPlugin } from "gsap/ScrollToPlugin";
import { useGSAP } from "@gsap/react";
import { Row } from "react-bootstrap";
import {Col} from "react-bootstrap";
import {Button} from "react-bootstrap";


gsap.registerPlugin(ScrollTrigger, ScrollToPlugin, useGSAP);

function Hero() {

  // Create refs
  const heroRef = useRef(null);
  const imageRef = useRef(null);
  const contentRef = useRef(null);

  useGSAP(() => {
    const mm = gsap.matchMedia();

    mm.add("(min-width: 992px) and (prefers-reduced-motion: no-preference)", () => {
      gsap.set(imageRef.current, { width: "100%", left: "0%" });
      gsap.set(contentRef.current, { opacity: 0, x: -100 });

      const timeline = gsap.timeline({
        scrollTrigger: {
          trigger: heroRef.current,
          start: "top top",
          end: () => `+=${window.innerHeight}`,
          scrub: 0.5,
          pin: true,
          pinSpacing: true,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      });

      timeline.to(imageRef.current, {
        width: "50%", left: "50%", duration: 1, ease: "none", scale: 0.7, borderRadius: "12px"
      }, 0);
      timeline.to(contentRef.current, {
        opacity: 1, x: 0, duration: 1, ease: "none",
      }, 0);
    });

    mm.add("(max-width: 991px)", () => {
      gsap.set(contentRef.current, { opacity: 1, x: 0, clearProps: "transform" });
      gsap.set(imageRef.current, { clearProps: "all" });
    });

    mm.add("(min-width: 992px) and (prefers-reduced-motion: reduce)", () => {
      gsap.set(contentRef.current, { opacity: 1, x: 0, clearProps: "transform" });
      gsap.set(imageRef.current, { width: "50%", left: "50%", scale: 0.7 });
    });

    return () => mm.revert();
  }, { scope: heroRef });

  return (
    <section className="HeroFlex" id="home" ref={heroRef}>

      <div className="HeroContent" ref={contentRef}>
        <span className="TagName">HELLO, I'M VIMAL K — UI & FRONTEND DEVELOPER</span>
        <h1>
          Turning Ideas Into Exceptional Digital Experiences.
        </h1>

        <p>
Building modern, responsive and interactive web experiences with creativity and technology. Transforming ideas into elegant digital interfaces through clean code, thoughtful design and seamless user experiences. Passionate about crafting websites that look beautiful, work flawlessly and make a lasting impression.
        </p>
        <Row>
            <Col className="HeroBtns"><Button variant="dark" href="#projects">Explore My Work</Button></Col> 
            <Col className="HeroBtns"><Button variant="outline-dark" href="tel:+91 9659751363">Let's Connect</Button></Col> 
        </Row>
      </div>

      <div className="HeroImg" ref={imageRef}>
        <img
          src="/images/developer.webp"
          alt="Developer"
        />
      </div>

    </section>
  );
}

export default Hero;
