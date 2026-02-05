import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faSkating,faHardHat,faMitten,faTshirt,faShoePrints,faRulerHorizontal } from "@fortawesome/free-solid-svg-icons";
import "../styles/Gear.css";

function Gear() {
  return (
    <section className="gear" id="gear">
      <h2 className="gear-title">
         Gear
        <span></span>
      </h2>
      <p className="gear-subtitle">
            Essential equipment that keeps skaters safe, comfortable, and ready to
            perform.
      </p>

      <div className="gear-cards">
        <div className="gear-card">
            <FontAwesomeIcon icon={faSkating} className="gear-icon" />
            <h3>Ice Skates</h3>
            <p>
                The most important gear. Blades allow smooth gliding and control on
                ice.
            </p>
        </div>

        <div className="gear-card">
            <FontAwesomeIcon icon={faHardHat} className="gear-icon" />
            <h3>Helmet</h3>
            <p>
                Protects the head during practice, especially for beginners and
                hockey players.
            </p>
        </div>

        <div className="gear-card">
            <FontAwesomeIcon icon={faMitten} className="gear-icon" />
            <h3>Gloves</h3>
            <p>
                Keeps hands warm and safe from cold ice surfaces and accidental
                falls.
            </p>
        </div>

        <div className="gear-card">
            <FontAwesomeIcon icon={faTshirt} className="gear-icon" />
            <h3>Skating Outfit</h3>
            <p>
                Comfortable clothing designed for flexibility, warmth, and elegant
                movement.
            </p>
        </div>

        <div className="gear-card">
            <FontAwesomeIcon icon={faShoePrints} className="gear-icon" />
            <h3>The Boots</h3>
            <p>
               Stiff leather or synthetic boots provide crucial ankle support. 
               Figure skates have a toe pick, while speed skates do not.
            </p>
        </div>

        <div className="gear-card">
            <FontAwesomeIcon icon={faRulerHorizontal} className="gear-icon" />
            <h3>The Blades</h3>
            <p>
                Made of tempered steel. They have two edges (inside and outside) 
                with a hollow groove in between called the "hollow".
            </p>
        </div>
      </div>
    </section>
  );
}

export default Gear;
