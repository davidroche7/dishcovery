import { type RecipeSuggestion } from "@agents/types";
import "./DishCard.css";

interface DishCardProps {
  dish: RecipeSuggestion;
  onAddToPassport?: (dishId: string) => void;
  isInPassport?: boolean;
  showPassportButton?: boolean;
}

const hostFromUrl = (value: string) => {
  try {
    const host = new URL(value).hostname;
    return host.startsWith("www.") ? host.slice(4) : host;
  } catch {
    return value;
  }
};

export const DishCard = ({ dish, onAddToPassport, isInPassport, showPassportButton }: DishCardProps) => {
  return (
    <article className="dish-card">
      <header className="dish-card__header">
        <div className="dish-card__title-row">
          <h3 className="dish-card__title">{dish.title}</h3>
          {showPassportButton && onAddToPassport && (
            <button
              type="button"
              className={`dish-card__passport-btn ${isInPassport ? "dish-card__passport-btn--active" : ""}`}
              onClick={() => onAddToPassport(dish.id)}
              aria-label={isInPassport ? "Remove from passport" : "Add to passport"}
              title={isInPassport ? "Remove from passport" : "Add to passport"}
            >
              {isInPassport ? "✓" : "+"}
            </button>
          )}
        </div>
        {dish.signals && dish.signals.length > 0 && (
          <div className="dish-card__badges">
            {dish.signals.map((signal) => (
              <span key={signal} className="dish-card__badge">
                {signal}
              </span>
            ))}
          </div>
        )}
      </header>

      <div className="dish-card__content">
        <p className="dish-card__summary">{dish.summary}</p>
        {dish.history && (
          <details className="dish-card__history">
            <summary>History & Context</summary>
            <p>{dish.history}</p>
          </details>
        )}
      </div>

      <footer className="dish-card__footer">
        {dish.recipeUrl && (
          <a
            href={dish.recipeUrl}
            target="_blank"
            rel="noreferrer"
            className="dish-card__link dish-card__link--primary"
          >
            View Recipe →
          </a>
        )}
        {dish.sources && dish.sources.length > 0 && (
          <div className="dish-card__sources">
            <span className="dish-card__sources-label">Sources:</span>
            {dish.sources.map((source) => (
              <a
                key={source}
                href={source}
                target="_blank"
                rel="noreferrer"
                className="dish-card__link dish-card__link--secondary"
              >
                {hostFromUrl(source)}
              </a>
            ))}
          </div>
        )}
      </footer>
    </article>
  );
};
