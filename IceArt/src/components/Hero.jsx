import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faChevronDown } from "@fortawesome/free-solid-svg-icons";
import "../styles/Hero.css";

function Hero() {
  return (
    <section className="hero" id="home">
      <h1>The Art of Ice Skating</h1>
      <p>Grace. Speed. Precision. Balance.</p>

    <div className="scroll-down">
      <a href="#about">
        <FontAwesomeIcon icon={faChevronDown} />
      </a>
    </div>

    </section>
  );
}

export default Hero;
