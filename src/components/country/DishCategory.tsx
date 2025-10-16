import { type RecipeSuggestion } from "@agents/types";
import { DishCard } from "./DishCard";
import "./DishCategory.css";

interface DishCategoryProps {
  title: string;
  dishes: RecipeSuggestion[];
  icon?: string;
  onAddToPassport?: (dishId: string) => void;
  isInPassport?: (dishId: string) => boolean;
  showPassportButton?: boolean;
}

export const DishCategory = ({
  title,
  dishes,
  icon,
  onAddToPassport,
  isInPassport,
  showPassportButton
}: DishCategoryProps) => {
  if (dishes.length === 0) {
    return null;
  }

  return (
    <section className="dish-category">
      <header className="dish-category__header">
        <h2 className="dish-category__title">
          {icon && <span className="dish-category__icon" aria-hidden="true">{icon}</span>}
          {title}
        </h2>
        <div className="dish-category__divider" />
      </header>
      <div className="dish-category__grid">
        {dishes.map((dish) => (
          <DishCard
            key={dish.id}
            dish={dish}
            onAddToPassport={onAddToPassport}
            isInPassport={isInPassport?.(dish.id)}
            showPassportButton={showPassportButton}
          />
        ))}
      </div>
    </section>
  );
};
