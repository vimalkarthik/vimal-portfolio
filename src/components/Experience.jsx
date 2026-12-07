
import { useRef } from "react";
import { Row, Col } from "react-bootstrap";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

function Experience() {
  const experienceRef = useRef(null);

  useGSAP(() => {
    const section = experienceRef.current;

    const timeline = section.querySelector(".ExperienceTimeline");
    const track = section.querySelector(".TimelineTrack");
    const line = section.querySelector(".TimelineProgress");

    const logos = gsap.utils.toArray(
      ".CompanyLogo img",
      section
    );

    if (!timeline || !track || !line || !logos.length) return;

    // Initial animation state
    gsap.set(line, {
      scaleY: 0,
      transformOrigin: "top center",
    });

    gsap.set(logos, {
      borderColor: "#6E6E73",
    });

    // Store logo positions
    let logoPositions = [];

    const calculatePositions = () => {
      const trackRect = track.getBoundingClientRect();

      if (!trackRect.height) return;

      logoPositions = logos.map((logo) => {
        const logoRect = logo.getBoundingClientRect();

        const logoCenter =
          logoRect.top + logoRect.height / 2;

        return (
          (logoCenter - trackRect.top) /
          trackRect.height
        );
      });
    };

    // Update timeline and logo borders
    const updateAnimation = (progress) => {
      gsap.set(line, {
        scaleY: progress,
      });

      logos.forEach((logo, index) => {
        const reached =
          progress >= logoPositions[index];

        gsap.set(logo, {
          borderColor: reached
            ? "#1d1d1f"
            : "#6E6E73",
        });
      });
    };

    calculatePositions();

    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!prefersReducedMotion) {
      gsap.from(section.querySelectorAll(".CompanyList"), {
        y: 45,
        autoAlpha: 0,
        duration: 0.75,
        stagger: 0.2,
        ease: "power2.out",
        scrollTrigger: {
          trigger: timeline,
          start: "top 78%",
          once: true,
        },
      });
    }

    // Scroll animation
    const trigger = ScrollTrigger.create({
      trigger: timeline,

      start: "top 75%",
      end: "bottom 95%",
      scrub: 1,
      invalidateOnRefresh: true,

      onUpdate: (self) => {
        updateAnimation(self.progress);
      },

      onRefresh: (self) => {
        calculatePositions();
        updateAnimation(self.progress);
      },
    });

    ScrollTrigger.refresh();

    return () => {
      trigger.kill();
    };

  }, {
    scope: experienceRef,
    dependencies: [],
  });

  return (
    <section
      className="ExperienceSection"
      id="experience"
      ref={experienceRef}
    >
      <div className="ExperienceWrapper">
        <Row>

          {/* LEFT TITLE */}

          <Col lg={4} md={6}>
            <div className="SkillTitle">
              <span className="TagName">
                Experience
              </span>

              <h3>
                My Professional Journey
              </h3>
            </div>
          </Col>

          {/* RIGHT TIMELINE */}

          <Col lg={8} md={6}>
            <div className="ExperienceTimeline">

              {/* TIMELINE TRACK */}

              <div className="TimelineTrack">
                <div className="TimelineBase"></div>
                <div className="TimelineProgress"></div>
              </div>

              {/* SWIPEWIRE TECHNOLOGIES */}

              <Row className="CompanyList">

                <Col className="CompanyLogo" lg={1}>
                  <img
                    src="/images/swipewire_logo.png"
                    alt="Swipewire Technology"
                  />
                </Col>

                <Col lg={3} className="CompanyName">
                  <p>Swipewire Technologies</p>
                  <span>Dec 2022 - Aug 2026</span>
                </Col>

                <Col lg={8} className="CompanyDesc">
                  <p>
                    Software Developer - UI (Frontend Developer)
                  </p>

                  <ul>
                    <li>
                      Developed responsive user interfaces for Fintech,
                      Gaming and E-commerce products.
                    </li>

                    <li>
                      Developed and maintained web applications using
                      HTML5, CSS3, JavaScript, jQuery and Bootstrap.
                    </li>

                    <li>
                      Built dynamic and interactive UI components using
                      React.js and functional components.
                    </li>

                    <li>
                      Worked hands-on with React Hooks, component-based
                      architecture and Redux Toolkit for state management.
                    </li>

                    <li>
                      Integrated REST APIs and implemented JWT-based
                      authentication flows.
                    </li>

                    <li>
                      Refactored frontend code to improve code quality,
                      maintainability and application performance.
                    </li>

                    <li>
                      Implemented responsive layouts and ensured
                      cross-browser compatibility.
                    </li>

                    <li>
                      Collaborated with UI/UX designers and backend
                      developers to deliver user-friendly web applications.
                    </li>
                  </ul>
                </Col>

              </Row>

              {/* IDEABLITZ TECHNOLOGY */}

              <Row className="CompanyList">

                <Col className="CompanyLogo Idea" lg={1}>
                  <img
                    src="/images/ideablitz-logo.jpg"
                    alt="IdeaBlitz Technology"
                  />
                </Col>

                <Col lg={3} className="CompanyName">
                  <p>Ideablitz Technology</p>
                  <span>May 2021 - Nov 2022</span>
                </Col>

                <Col lg={8} className="CompanyDesc">
                  <p>Junior UI Developer</p>

                  <ul>
                    <li>
                      Developed responsive and interactive web pages
                      using HTML5, CSS3, JavaScript, jQuery and Bootstrap.
                    </li>

                    <li>
                      Converted design layouts into functional and
                      visually appealing web interfaces.
                    </li>

                    <li>
                      Created reusable UI components and interactive elements.
                    </li>

                    <li>
                      Implemented modal popups, forms and other frontend
                      functionalities.
                    </li>

                    <li>
                      Ensured consistent layouts, usability and
                      cross-browser compatibility.
                    </li>

                    <li>
                      Collaborated with the development team to deliver
                      frontend requirements on time.
                    </li>
                  </ul>
                </Col>

              </Row>

            </div>
          </Col>

        </Row>
      </div>
    </section>
  );
}

export default Experience;
