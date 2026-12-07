
import { CCircle } from 'react-bootstrap-icons';

function Footer() {
  return (
    <section className="FooterSection">
      <div className="FooterWrapper">
        <p>
          <CCircle /> {new Date().getFullYear()} Vimal &#128156;. All rights reserved
        </p>
      </div>
    </section>
  );
}

export default Footer;
