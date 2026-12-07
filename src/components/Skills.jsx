
import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { Row, Col } from "react-bootstrap";

gsap.registerPlugin(ScrollTrigger, useGSAP);

function Skills() {
  const skillsRef = useRef(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {

        // Skills title animation
        gsap.from(".SkillTitle > *", {
          y: 35,
          opacity: 0,
          duration: 0.7,
          stagger: 0.15,
          ease: "power3.out",
          scrollTrigger: {
            trigger: skillsRef.current,
            start: "top 75%",
            once: true,
          },
        });

        // Skills cards animation
        const cards = gsap.utils.toArray(".Skills", skillsRef.current);

        gsap.fromTo(
          cards,
          {
            y: 45,
            opacity: 0,
            scale: 0.96,
          },
          {
            y: 0,
            opacity: 1,
            scale: 1,
            duration: 0.95,
            stagger: 0.08,
            ease: "power3.out",
            scrollTrigger: {
              trigger: ".SkillList",
              start: "top 80%",
              once: true,
            },
          }
        );

      });

      return () => mm.revert();
    },
    { scope: skillsRef }
  );

  const skills = [
    { id: 1, name: "HTML5", image: "/images/html.png" },
    { id: 2, name: "CSS3", image: "/images/css.png" },
    { id: 3, name: "JavaScript", image: "/images/js.png" },
    { id: 4, name: "React.js", image: "/images/react.png" },
    { id: 5, name: "Redux", image: "/images/redux-logo.png" },
    { id: 6, name: "Bootstrap", image: "/images/bootstrap.png" },
    { id: 7, name: "Node.js", image: "/images/nodejs-logo.png" },
    { id: 8, name: "jQuery", image: "/images/jquery.png" },
    { id: 9, name: "PHP Laravel", image: "/images/laravel-logo.png" },
    { id: 10, name: "REST API", image: "/images/api.png" },
    { id: 11, name: "MySQL", image: "/images/mysql-logo.png" },
    { id: 12, name: "Git & GitHub", image: "/images/github.png" },
  ];

  return (
    <section className="SkillSection" id="skills" ref={skillsRef}>
      <div className="SkillWrapper">
        <Row>
          <Col lg={4} md={12}>
            <div className="SkillTitle">
              <span className="TagName">Skills</span>
              <h3>Technologies I Work With</h3>
              <p>
                A combination of modern frontend technologies and tools to build
                high-quality web applications.
              </p>
            </div>
          </Col>

          <Col lg={8} md={12}>
            <div className="SkillList">
              <ul>
                {skills.map((item) => (
                  <li key={item.id} className="Skills">
                    <img src={item.image} alt={item.name} />
                    <p>{item.name}</p>
                  </li>
                ))}
              </ul>
            </div>
          </Col>
        </Row>
      </div>
    </section>
  );
}

export default Skills;
