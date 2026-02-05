import rink from "../assets/rink.jpg";
import skater from "../assets/skater.jpg";
import dance from "../assets/dance.jpg";
import speed from "../assets/speed.jpg";
import "../styles/Gallery.css";

function Gallery() {
  const galleryItems = [
    {
      title: "Outdoor Ice Rink",
      image: rink,
    },
    {
      title: "Figure Skating Performance",
      image: skater,
    },
    {
      title: "Ice Dance Duo",
      image: dance,
    },
    {
      title: "Speed Skating Race",
      image: speed,
    },
  ];

  return (
    <section className="gallery-section" id="gallery">
      <h2 className="gallery-title">
        Gallery
        <span></span>
      </h2>
      <p className="gallery-subtitle">
        Explore the beauty of ice skating through stunning moments.
      </p>

      <div className="gallery-container">
        {galleryItems.map((item, index) => (
          <div
            key={index}
            className={`gallery-row ${index % 2 === 0 ? "normal" : "reverse"}`}
          >
            <div className="gallery-image">
              <img src={item.image} alt={item.title} />
            </div>

            <div className="gallery-text">
              <h3>{item.title}</h3>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Gallery;
