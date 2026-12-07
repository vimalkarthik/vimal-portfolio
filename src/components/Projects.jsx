
import {
  useState,
  useRef,
  useEffect,
  useLayoutEffect,
} from "react";

import { Row, Col } from "react-bootstrap";
import { ChevronLeft, ChevronRight } from "react-bootstrap-icons";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const Projects = () => {
  const [activeTab, setActiveTab] = useState("All Projects");
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(false);

  const projectsRef = useRef(null);
  const cardsRef = useRef(null);
  const isAnimatingRef = useRef(false);

  // Project categories
  const tabs = [
    "All Projects",
    "Fintech",
    "Ecommerce",
    "Gaming",
    "Business Page",
  ];

  // Project data
  const projects = [
    {
      id: 1,
      title: "Webfront Wegofin",
      category: "Fintech",
      image: "/images/webfront.webp",
      tags: ["HTML", "CSS", "JavaScript", "Bootstrap"],
      link: "https://www.webfront.wegofin.com/",
    },
    {
      id: 2,
      title: "Aachi Foods",
      category: "Business Page",
      image: "/images/aachi-pos.webp",
      tags: ["HTML", "CSS", "JavaScript", "Bootstrap"],
      link: "https://aachifoods.com/",
    },
    {
      id: 3,
      title: "Zlaata Fashions",
      category: "Ecommerce",
      image: "/images/zlaata.webp",
      tags: ["HTML", "CSS", "JavaScript", "jQuery"],
      link: "https://www.zlaata.com/zlaata-india",
    },
    {
      id: 4,
      title: "Diadem Clothing",
      category: "Ecommerce",
      image: "/images/diadem.webp",
      tags: ["HTML", "CSS", "Bootstrap", "JavaScript"],
      link: "https://diademstore.com/",
    },
    {
      id: 5,
      title: "Zrai Shield",
      category: "Fintech",
      image: "/images/zraishield.webp",
      tags: ["HTML", "CSS", "JavaScript", "Bootstrap"],
      link: "https://zrika.com/zraishield",
    },
    {
      id: 6,
      title: "Payment Gateway",
      category: "Fintech",
      image: "/images/payment-gateway.avif",
      tags: ["HTML", "CSS", "Bootstrap", "JavaScript"],
      link: "https://www.ippopay.com/",
    },
    {
      id: 7,
      title: "Affiliates Gaming",
      category: "Gaming",
      image: "/images/haboom.webp",
      tags: ["HTML", "CSS", "Bootstrap", "JavaScript"],
      link: "https://affiliate.haboom.com/",
    },
    {
      id: 8,
      title: "KheloExch Gaming",
      category: "Gaming",
      image: "/images/kheloexch.webp",
      tags: ["HTML", "CSS", "Bootstrap", "JavaScript"],
      link: "https://kheloexch99.com/",
    },
    {
      id: 9,
      title: "Cricaza Gaming",
      category: "Gaming",
      image: "/images/cricaza.webp",
      tags: ["HTML", "CSS", "Bootstrap", "JavaScript"],
      link: "",
    },
    {
      id: 10,
      title: "Avon Aquacare",
      category: "Business Page",
      image: "/images/avonaquacare.webp",
      tags: ["HTML", "CSS", "Bootstrap", "JavaScript"],
      link: "https://avonaquacare.in/index.html",
    },
  ];

  // Filter projects
  const filteredProjects =
    activeTab === "All Projects"
      ? projects
      : projects.filter(
          (project) => project.category === activeTab
        );

  // Update carousel arrows
  const updateArrowState = () => {
    const container = cardsRef.current;

    if (!container) return;

    setCanScrollLeft(container.scrollLeft > 2);

    setCanScrollRight(
      container.scrollLeft + container.clientWidth <
        container.scrollWidth - 2
    );
  };

  // Scroll carousel
  const scrollProjects = (direction) => {
    const container = cardsRef.current;

    if (!container) return;

    container.scrollBy({
      left: direction * container.clientWidth * 0.8,
      behavior: "smooth",
    });
  };

  // Smooth category transition
  const handleTabChange = (tab) => {
    if (tab === activeTab || isAnimatingRef.current) return;

    const container = cardsRef.current;

    const cards = container?.querySelectorAll(".ProjectCard");

    if (!cards?.length) {
      setActiveTab(tab);
      return;
    }

    isAnimatingRef.current = true;

    gsap.killTweensOf(cards);

    gsap.to(cards, {
      y: -15,
      opacity: 0,
      scale: 0.97,
      duration: 0.25,
      stagger: 0.025,
      ease: "power2.in",

      onComplete: () => {
        setActiveTab(tab);
      },
    });
  };

  // Animate newly rendered project cards
  useLayoutEffect(() => {
    const container = cardsRef.current;

    if (!container) return;

    container.scrollLeft = 0;

    const cards = container.querySelectorAll(".ProjectCard");

    if (!cards.length) {
      isAnimatingRef.current = false;
      updateArrowState();
      return;
    }

    gsap.fromTo(
      cards,
      {
        y: 30,
        opacity: 0,
        scale: 0.96,
      },
      {
        y: 0,
        opacity: 1,
        scale: 1,
        duration: 0.65,
        stagger: 0.07,
        ease: "power3.out",

        onComplete: () => {
          isAnimatingRef.current = false;
          updateArrowState();
        },
      }
    );

    return () => {
      gsap.killTweensOf(cards);
    };
  }, [activeTab]);

  // Carousel arrow event listeners
  useEffect(() => {
    const container = cardsRef.current;

    if (!container) return;

    const frameId = requestAnimationFrame(() => {
      updateArrowState();
    });

    container.addEventListener("scroll", updateArrowState);
    window.addEventListener("resize", updateArrowState);

    return () => {
      cancelAnimationFrame(frameId);

      container.removeEventListener(
        "scroll",
        updateArrowState
      );

      window.removeEventListener(
        "resize",
        updateArrowState
      );
    };
  }, [activeTab]);

  // GSAP scroll animations
  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add(
        "(prefers-reduced-motion: no-preference)",
        () => {
          // Project heading animation
          gsap.from(".ProjectWrapper .SkillTitle", {
            y: 40,
            opacity: 0,
            duration: 0.8,
            ease: "power3.out",

            scrollTrigger: {
              trigger: projectsRef.current,
              start: "top 75%",
              once: true,
            },
          });

          // Category navigation animation
          gsap.from(".NavProjectTabs", {
            y: 25,
            opacity: 0,
            duration: 0.7,
            delay: 0.15,
            ease: "power3.out",

            scrollTrigger: {
              trigger: projectsRef.current,
              start: "top 75%",
              once: true,
            },
          });
        }
      );

      return () => mm.revert();
    },
    { scope: projectsRef }
  );

  return (
    <section
      className="ProjectSection"
      id="projects"
      ref={projectsRef}
    >
      <div className="ProjectWrapper">

        {/* Section Heading */}
        <Row>
          <Col lg={12}>
            <div className="SkillTitle">
              <span className="TagName">My Portfolio</span>

              <h5>Selected Projects</h5>

              <p>
                A collection of digital experiences and web
                applications built with creativity and technology.
              </p>
            </div>
          </Col>
        </Row>

        {/* Category Tabs */}
        <div className="NavProjectTabs">
          <div className="row">
            {tabs.map((tab) => (
              <button
                type="button"
                key={tab}
                className={`NavName ${
                  activeTab === tab ? "NavActive" : ""
                }`}
                onClick={() => handleTabChange(tab)}
                aria-pressed={activeTab === tab}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>

        {/* Project Cards */}
        <div className="ProjectCards">
          <Row
            ref={cardsRef}
            className="ProjectCardsTrack"
          >
            {filteredProjects.map((project) => (
              <Col
                key={project.id}
                className="ProjectCardCol"
              >
                <div className="ProjectCard">

                  {/* Project Image */}
                  <div className="ProjectImage">
                    <img
                      src={project.image}
                      alt={project.title}
                      loading="lazy"
                    />
                  </div>

                  {/* Project Information */}
                  <div className="ProjectInfo">
                    <h5>{project.title}</h5>

                    <div className="ProjectTags">
                      {project.tags.map((tag) => (
                        <span key={tag}>
                          {tag}
                        </span>
                      ))}
                    </div>

                    {project.link && (
                      <a
                        href={project.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="ProjectLink"
                        aria-label={`Visit ${project.title}`}
                      >
                        View Project
                        <span aria-hidden="true">↗</span>
                      </a>
                    )}
                  </div>

                </div>
              </Col>
            ))}

            {filteredProjects.length === 0 && (
              <Col xs={12}>
                <p>
                  No projects available in this category.
                </p>
              </Col>
            )}
          </Row>

          {/* Carousel Controls */}
          <div className="ProjectCarouselControls">

            <button
              type="button"
              className="CarouselArrow"
              onClick={() => scrollProjects(-1)}
              disabled={!canScrollLeft}
              aria-label="Scroll projects left"
            >
              <ChevronLeft />
            </button>

            <button
              type="button"
              className="CarouselArrow"
              onClick={() => scrollProjects(1)}
              disabled={!canScrollRight}
              aria-label="Scroll projects right"
            >
              <ChevronRight />
            </button>

          </div>
        </div>

      </div>
    </section>
  );
};

export default Projects;
