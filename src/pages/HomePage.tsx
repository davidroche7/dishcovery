import { SimpleMap } from "@components/SimpleMap";
import { SurpriseMeButton } from "@components/SurpriseMeButton";
import "./HomePage.css";

const HomePage = () => {
  return (
    <section className="home-hero">
      <div className="home-hero__intro">
        <span className="home-hero__eyebrow">Curated global flavours</span>
        <h1 className="home-hero__headline">
          Chart your next culinary journey across the globe.
        </h1>
        <p className="home-hero__lede">
          Explore every coastline, mountain, and market through national dishes, culture-rich
          stories, and meticulous sourcing. Hover, tap, or let fate guide you to a new table.
        </p>
        <div className="home-hero__actions">
          <SurpriseMeButton />
        </div>
      </div>
      <SimpleMap />
      <aside className="home-hero__note" aria-label="How to explore">
        <p>
          Use your keyboard or mouse to highlight countries. Activate a country to learn about its
          culinary heartbeat, and keep a passport of where you’ve dined—or dream to.
        </p>
      </aside>
    </section>
  );
};

export default HomePage;
