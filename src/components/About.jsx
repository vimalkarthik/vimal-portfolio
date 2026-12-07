
import { useRef } from "react";
import { Row, Col, Button } from "react-bootstrap";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";


gsap.registerPlugin(ScrollTrigger, useGSAP);

function About() {
  const aboutRef = useRef(null);

  const counters = [
    {
      number: 5,
      suffix: "+",
      title: "Years of Experience",
      description: "Professional UI development",
    },
    {
      number: 2,
      suffix: "",
      title: "Organizations",
      description: "Professional experience",
    },
    {
      number: 10,
      suffix: "+",
      title: "Project Domains",
      description: "Fintech, e-commerce and web applications",
    },
    {
      value: "∞",
      title: "Learning Mindset",
      description: "Exploring modern technologies",
      static: true,
    },
  ];

  useGSAP(() => {
    const mm = gsap.matchMedia();

    // DESKTOP: PINNED SEQUENTIAL ANIMATION
    mm.add("(min-width: 992px)", () => {
      const columns = gsap.utils.toArray(
        ".about-column",
        aboutRef.current
      );

      const counterElements = gsap.utils.toArray(
        ".counter-number",
        aboutRef.current
      );

      // Initially hide all three columns
      gsap.set(columns, {
        autoAlpha: 0,
        y: 100,
      });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: aboutRef.current,
          start: "top top",
          end: () => `+=${window.innerHeight}`,
          scrub: 1,
          pin: true,
          pinSpacing: true,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          markers: false,
        },
      });

      // First column: About heading
      tl.to(columns[0], {
        autoAlpha: 1,
        y: 0,
        duration: 1,
        ease: "power2.out",
      });

      // Second column: About description
      tl.to(columns[1], {
        autoAlpha: 1,
        y: 0,
        duration: 1,
        ease: "power2.out",
      });

      // Third column: Counters
      tl.to(columns[2], {
        autoAlpha: 1,
        y: 0,
        duration: 1,
        ease: "power2.out",
      });

      // Counter animation starts after third column appears
      counterElements.forEach((counter) => {
        tl.fromTo(
          counter,
          {
            textContent: 0,
          },
          {
            textContent: Number(counter.dataset.count),
            duration: 1.5,
            snap: {
              textContent: 1,
            },
            ease: "power2.out",
          },
          "<"
        );
      });
    });

    // MOBILE / TABLET: NORMAL SCROLL REVEAL
    mm.add("(max-width: 991px)", () => {
      const columns = gsap.utils.toArray(
        ".about-column",
        aboutRef.current
      );

      gsap.from(columns, {
        autoAlpha: 0,
        y: 60,
        duration: 0.8,
        stagger: 0.25,
        ease: "power2.out",
        scrollTrigger: {
          trigger: aboutRef.current,
          start: "top 75%",
          toggleActions: "play none none none",
        },
      });

      const counterElements = gsap.utils.toArray(
        ".counter-number",
        aboutRef.current
      );

      gsap.fromTo(
        counterElements,
        {
          textContent: 0,
        },
        {
          textContent: (index, element) =>
            Number(element.dataset.count),
          duration: 2,
          snap: {
            textContent: 1,
          },
          stagger: 0.2,
          ease: "power2.out",
          scrollTrigger: {
            trigger: ".AboutCounter",
            start: "top 80%",
            toggleActions: "play none none none",
          },
        }
      );
    });

    return () => mm.revert();

  }, { scope: aboutRef });

  return (
    <section className="AboutSection" id="about" ref={aboutRef}>

      <div className="AboutIntro">

        <Row className="align-items-center">

          {/* COLUMN 1 - ABOUT TITLE */}

          <Col lg={4} md={6} className="about-column">
            <div className="AboutTitle">

              <span className="TagName">
                About Me
              </span>

              <h2>
                Passionate About Creating Beautiful
                and Functional Web Experiences
              </h2>

            </div>
          </Col>

          {/* COLUMN 2 - ABOUT CONTENT */}

          <Col lg={4} md={6} className="about-column">
            <div className="AboutContent">

              <p>
                I'm <strong>Vimal K</strong>, a UI & Frontend
                Developer with <strong>5+ years</strong> of
                experience creating modern, responsive web
                interfaces. I specialize in HTML, CSS,
                JavaScript, jQuery and Bootstrap, with a focus
                on clean design and user experience.
              </p>

              <p>
                I've contributed to fintech, e-commerce and
                web application projects, including REST API
                integration and frontend optimization.
                I'm currently enhancing my skills in React.js
                and Redux Toolkit to build dynamic, scalable
                and interactive web applications.
              </p>

              <p className="AboutCatchy">
                <strong>
                  Always curious. Always creating.
                  Always learning.
                </strong>
              </p>

              <Button
                href="/resume.pdf"
                variant="dark"
                className="DownloadBtn"
                download
              >
                Download Resume
              </Button>

            </div>
          </Col>

          {/* COLUMN 3 - COUNTERS */}

          <Col lg={4} md={12} className="about-column">
            <div className="AboutCounter">

              <Row className="g-0">

                {counters.map((item, index) => (
                  <Col lg={6} md={6} xs={6} key={index}>

                    <div className="CounterItem">

                      <h3>
                        {item.static ? (
                          item.value
                        ) : (
                          <>
                            <span
                              className="counter-number"
                              data-count={item.number}
                            >
                              0
                            </span>
                            {item.suffix}
                          </>
                        )}
                      </h3>

                      <h4>{item.title}</h4>

                      <p>{item.description}</p>

                    </div>

                  </Col>
                ))}

              </Row>

            </div>
          </Col>

        </Row>

      </div>

    </section>
  );
}

export default About;
