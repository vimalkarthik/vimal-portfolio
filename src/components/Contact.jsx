import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);
import { Row, Col, Button } from "react-bootstrap";
import { Download, Envelope, Github, Instagram, Linkedin, PinMap, Telephone } from "react-bootstrap-icons";

function Contact() {
  const contactRef = useRef(null);

  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.from(".FooterContent, .PersonalInfo", {
        y: 45, opacity: 0, duration: 0.8, stagger: 0.2, ease: "power3.out",
        scrollTrigger: { trigger: contactRef.current, start: "top 78%", once: true }
      });
    });
    return () => mm.revert();
  }, { scope: contactRef });

  return (
    <section className="ContactSection" id="contact" ref={contactRef}>
      <div className="ContactWrapper">
        <Row>
          <Col lg={6} md={12} className="FooterContent">
            <div className="SkillTitle">
              <span className="TagName">Let's Connect</span>
              <h6>Let's Build Something Great Together</h6>
              <p>
                I'm Open to Exciting Opportunities and ready contribute to your
                team.Feel free to get in touch
              </p>
              <Row className="BtnsIcons">
                <Col lg={3} md={3}>
                  <Button href="/src/assets/Vimal-K-Frontend-React-Developer-Resume.pdf" download variant="light" className="GetBtn">
                    <Download /> Resume
                  </Button>
                </Col>
                <Col lg={3} md={3} >
                  <Row className="IconsList">
                    <Col lg={1} md={1} className="IconsSmall">
                      <a href="https://github.com/vimalkarthik">
                        <Github />
                      </a>
                    </Col>
                    <Col lg={1} md={1} className="IconsSmall">
                      <a href="https://www.linkedin.com/in/vimal-k-77v98/">
                        <Linkedin />
                      </a>
                    </Col>
                    <Col lg={1} md={1} className="IconsSmall">
                      <a href="https://www.instagram.com/_karthikeyan.7_?dmpr=MXZqMXVmbnY4dW44dg==">
                        <Instagram />
                      </a>
                    </Col>
                  </Row>
                </Col>
              </Row>
            </div>
          </Col>
          <Col lg={6} md={12}>
          <div className="PersonalInfo">
            <a href="mailto: vmlmch@gmail.com"><Envelope/> vmlmch@gmail.com</a>
            <a href="tel: +919659751363"><Telephone/> +91 9659751363</a>
            <span><PinMap/> Thanjavur, Tamilnadu, India. <small>(Open to Relocate)</small></span>

          </div>
          </Col>
        </Row>
      </div>
    </section>
  );
}

export default Contact;
