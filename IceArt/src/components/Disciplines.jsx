import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faSkating } from "@fortawesome/free-solid-svg-icons";
import { faTachometerAlt } from "@fortawesome/free-solid-svg-icons";
import { faMusic } from "@fortawesome/free-solid-svg-icons";
import { faPeopleGroup } from "@fortawesome/free-solid-svg-icons";
import "../styles/Disciplines.css";

function Disciplines() {
  return (
    <section className="disciplines" id="disciplines">
        <h2 className="disciplines-title">
            Disciplines
            <span></span>
        </h2>
        <p className="disciplines-subtitle">
            Ice skating includes multiple styles, each with its own beauty and skill.
            </p>

        <div className="disciplines-cards">
            <div className="discipline-card">
            <FontAwesomeIcon icon={faSkating} className="discipline-icon"/>
            <h3>Figure Skating</h3>
            <p>
                Focuses on jumps, spins, and footwork set to music. It requires high artistry, 
                balance, and flexibility.
            </p>
            </div>

            <div className="discipline-card">
            <FontAwesomeIcon icon={faTachometerAlt} className="discipline-icon"/>
            <h3>Speed Skating</h3>
            <p>
                A competitive form of racing on ice. Skaters race each other over a certain distance on an oval track.
            </p>
            </div>

            <div className="discipline-card">
            <FontAwesomeIcon icon={faMusic} className="discipline-icon"/>
            <h3>Ice Dance</h3>
            <p>
            Derived from ballroom dancing. Focuses on intricate footwork and rhythm with a partner, without big jumps.
            </p>
            </div>

            <div className="discipline-card">
            <FontAwesomeIcon icon={faPeopleGroup} className="discipline-icon"/>
            <h3>Synchro</h3>
            <p>
                A synchronized team discipline where skaters perform formations
                together. A large group of skaters moving as one flowing unit 
                performing intricate formations.
            </p>
            </div>
        </div>
    </section>
  );
}

export default Disciplines;
