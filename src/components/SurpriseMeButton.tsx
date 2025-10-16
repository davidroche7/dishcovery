import { useNavigate } from "react-router-dom";
import { listCountryMetadata } from "@data/countryMetadata";
import "./SurpriseMeButton.css";

export const SurpriseMeButton = () => {
  const navigate = useNavigate();

  const handleSurpriseMe = () => {
    // Get all countries that have metadata (and therefore dishes)
    const allCountries = listCountryMetadata();

    if (allCountries.length === 0) {
      console.error("No countries available");
      return;
    }

    // Pick a random country
    const randomIndex = Math.floor(Math.random() * allCountries.length);
    const randomCountry = allCountries[randomIndex];

    // Navigate to the random country page
    navigate(`/country/${randomCountry.iso2}`);
  };

  return (
    <button
      className="surprise-me-button"
      onClick={handleSurpriseMe}
      aria-label="Take me to a random country"
    >
      <span className="surprise-me-button__icon">🎲</span>
      <span className="surprise-me-button__text">Surprise Me</span>
    </button>
  );
};
