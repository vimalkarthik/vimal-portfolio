
import { useEffect, useState } from "react";
import { Container, Navbar, Nav } from "react-bootstrap";
import { Download } from "react-bootstrap-icons";

function NavMenu() {
  const [expanded, setExpanded] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  // Desktop navbar shrink effect
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 30);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  // Close mobile menu when switching to desktop
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 992) {
        setExpanded(false);
      }
    };

    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  const closeMenu = () => setExpanded(false);

  return (
    <Navbar
      expand="lg"
      bg="dark"
      data-bs-theme="dark"
      className={`NavMenu ${isScrolled ? "navbar-scrolled" : ""} ${
        expanded ? "menu-open" : ""
      }`}
      expanded={expanded}
      onToggle={setExpanded}
    >
      <Container>
        <Navbar.Brand href="#home" onClick={closeMenu}>
          VIMAL.
        </Navbar.Brand>

        <Navbar.Toggle
          aria-controls="portfolio-navbar"
          aria-label={expanded ? "Close navigation" : "Open navigation"}
          className={`NavMenuToggle ${expanded ? "is-open" : ""}`}
        >
          <span className="HamburgerIcon">
            <span></span>
            <span></span>
            <span></span>
          </span>
        </Navbar.Toggle>

        <Navbar.Collapse id="portfolio-navbar">
          <Nav className="ms-auto NavMenuList" onSelect={closeMenu}>
            <Nav.Link href="#home">Home</Nav.Link>
            <Nav.Link href="#about">About</Nav.Link>
            <Nav.Link href="#skills">Skills</Nav.Link>
            <Nav.Link href="#experience">Experience</Nav.Link>
            <Nav.Link href="#projects">Works</Nav.Link>
            <Nav.Link href="#contact">Contact</Nav.Link>

            <Nav.Link
              href="/src/assets/Vimal-K-Frontend-React-Developer-Resume.pdf"
              target="_blank"
              rel="noreferrer"
            >
              <Download /> Resume
            </Nav.Link>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}

export default NavMenu;
