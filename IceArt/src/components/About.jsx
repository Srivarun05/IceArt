import "../styles/About.css";

function About() {
  return (
    <section className="about" id="about">
      <div className="about-container">
        <h2 className="about-title">
          Gliding on the Edge
          <span></span>
        </h2>

        <p className="about-subtitle">
          More than just a pastime, ice skating is a blend of athletic prowess and artistic expression. 
        </p>

        <p className="about-text">
          Ice skating is the self-propulsion and gliding of a 
          person across a flat ice surface, using metal-bladed ice skates. People skate for various 
          reasons, including recreation (fun), exercise, competitive sports, and commuting. 
          Ice skating may be performed on naturally frozen bodies of water, such as ponds, lakes, 
          canals, and rivers, and on human-made ice surfaces both indoors and outdoors.
        </p>

        <p className="about-text">
          Various formal sports involving ice skating have emerged since the 19th century. 
          Ice hockey, bandy, rinkball, and ringette are team sports played with, respectively, 
          a flat sliding puck, a ball, and a rubber ring. Synchronized skating is a unique artistic team sport 
          derived from figure skating. Figure skating, ice cross downhill, speed skating, and 
          barrel jumping are among the sporting disciplines for individuals.
        </p>

        <p className="about-text"> 
            A skate can glide over ice because there is a layer of ice molecules 
            on the surface that are not as tightly bound as the molecules of the mass of ice beneath. 
            These molecules are in a semiliquid state, providing lubrication. 
            The molecules in this "quasi-fluid" or "water-like" layer are less mobile than liquid water, 
            but are much more mobile than the molecules deeper in the ice. At about −157 °C (−250 °F) the slippery layer 
            is one molecule thick; as the temperature increases the slippery layer becomes thicker.
        </p>
      </div>
    </section>
  );
}

export default About;
