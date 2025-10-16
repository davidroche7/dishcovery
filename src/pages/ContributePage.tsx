import { FormEvent, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useSession } from "@agents/session";
import { countryRecipes } from "@agents/data/countries";
import "./ContributePage.css";

type DishFormData = {
  title: string;
  countryIso: string;
  description: string;
  ingredients: string;
  category: string;
  dietaryTags: string[];
};

const ContributePage = () => {
  const navigate = useNavigate();
  const { user } = useSession();

  const [formData, setFormData] = useState<DishFormData>({
    title: "",
    countryIso: "",
    description: "",
    ingredients: "",
    category: "main",
    dietaryTags: []
  });

  const [error, setError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError(null);
    setIsSubmitting(true);

    try {
      // Validate form
      if (!formData.title.trim()) {
        throw new Error("Dish name is required");
      }
      if (!formData.countryIso) {
        throw new Error("Please select a country");
      }
      if (!formData.description.trim()) {
        throw new Error("Description is required");
      }
      if (!formData.ingredients.trim()) {
        throw new Error("Ingredients are required");
      }

      // Store the contribution in localStorage
      const contributions = JSON.parse(localStorage.getItem("dishContributions") || "[]");
      const newContribution = {
        id: `contrib-${Date.now()}`,
        ...formData,
        contributorUsername: user?.username,
        createdAt: new Date().toISOString(),
        status: "pending"
      };

      contributions.push(newContribution);
      localStorage.setItem("dishContributions", JSON.stringify(contributions));

      // Success - redirect to passport or show success message
      alert("Thank you for your contribution! Your dish has been submitted for review.");
      navigate("/passport");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unable to submit dish.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDietaryTagToggle = (tag: string) => {
    setFormData(prev => ({
      ...prev,
      dietaryTags: prev.dietaryTags.includes(tag)
        ? prev.dietaryTags.filter(t => t !== tag)
        : [...prev.dietaryTags, tag]
    }));
  };

  if (!user) {
    return (
      <section className="contribute-page">
        <h2>Contribute a Dish</h2>
        <p>Please log in to contribute dishes to Dishcovery.</p>
      </section>
    );
  }

  return (
    <section className="contribute-page">
      <header className="contribute-page__header">
        <h2>Contribute a Dish</h2>
        <p className="contribute-page__subtitle">
          Share your favorite dishes from around the world with the Dishcovery community
        </p>
      </header>

      <form className="contribute-form" onSubmit={handleSubmit}>
        <div className="contribute-form__group">
          <label htmlFor="dish-title" className="contribute-form__label">
            Dish Name *
          </label>
          <input
            id="dish-title"
            type="text"
            className="contribute-form__input"
            value={formData.title}
            onChange={(e) => setFormData({ ...formData, title: e.target.value })}
            placeholder="e.g., Pad Thai, Paella, Biryani"
            required
          />
        </div>

        <div className="contribute-form__group">
          <label htmlFor="dish-country" className="contribute-form__label">
            Country *
          </label>
          <select
            id="dish-country"
            className="contribute-form__select"
            value={formData.countryIso}
            onChange={(e) => setFormData({ ...formData, countryIso: e.target.value })}
            required
          >
            <option value="">Select a country...</option>
            {countryRecipes.map((country) => (
              <option key={country.iso2} value={country.iso2}>
                {country.name}
              </option>
            ))}
          </select>
        </div>

        <div className="contribute-form__group">
          <label htmlFor="dish-category" className="contribute-form__label">
            Category *
          </label>
          <select
            id="dish-category"
            className="contribute-form__select"
            value={formData.category}
            onChange={(e) => setFormData({ ...formData, category: e.target.value })}
            required
          >
            <option value="main">Main Course</option>
            <option value="dessert">Dessert</option>
            <option value="drink">Drink</option>
            <option value="appetizer">Appetizer</option>
            <option value="snack">Snack</option>
          </select>
        </div>

        <div className="contribute-form__group">
          <label htmlFor="dish-description" className="contribute-form__label">
            Description *
          </label>
          <textarea
            id="dish-description"
            className="contribute-form__textarea"
            value={formData.description}
            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
            placeholder="Describe the dish, its flavors, and cultural significance..."
            rows={4}
            required
          />
        </div>

        <div className="contribute-form__group">
          <label htmlFor="dish-ingredients" className="contribute-form__label">
            Key Ingredients *
          </label>
          <textarea
            id="dish-ingredients"
            className="contribute-form__textarea"
            value={formData.ingredients}
            onChange={(e) => setFormData({ ...formData, ingredients: e.target.value })}
            placeholder="List the main ingredients (one per line or comma-separated)"
            rows={3}
            required
          />
        </div>

        <div className="contribute-form__group">
          <label className="contribute-form__label">
            Dietary Tags (Optional)
          </label>
          <div className="contribute-form__tags">
            {["vegetarian", "vegan", "gluten-free", "dairy-free", "spicy"].map((tag) => (
              <button
                key={tag}
                type="button"
                className={`contribute-form__tag ${
                  formData.dietaryTags.includes(tag) ? "contribute-form__tag--active" : ""
                }`}
                onClick={() => handleDietaryTagToggle(tag)}
              >
                {tag}
              </button>
            ))}
          </div>
        </div>

        {error && (
          <div className="contribute-form__error" role="alert">
            {error}
          </div>
        )}

        <div className="contribute-form__actions">
          <button
            type="button"
            className="contribute-form__cancel"
            onClick={() => navigate(-1)}
            disabled={isSubmitting}
          >
            Cancel
          </button>
          <button
            type="submit"
            className="contribute-form__submit"
            disabled={isSubmitting}
          >
            {isSubmitting ? "Submitting..." : "Submit Dish"}
          </button>
        </div>
      </form>
    </section>
  );
};

export default ContributePage;
