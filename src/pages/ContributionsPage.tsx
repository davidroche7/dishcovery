import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useSession } from "@agents/session";
import "./ContributionsPage.css";

type Contribution = {
  id: string;
  title: string;
  countryIso: string;
  description: string;
  ingredients: string;
  category: string;
  dietaryTags: string[];
  contributorUsername: string;
  createdAt: string;
  status: "pending" | "approved" | "rejected";
};

const ContributionsPage = () => {
  const { user } = useSession();
  const [contributions, setContributions] = useState<Contribution[]>([]);

  useEffect(() => {
    if (!user) return;

    const allContributions = JSON.parse(localStorage.getItem("dishContributions") || "[]");
    const userContributions = allContributions.filter(
      (c: Contribution) => c.contributorUsername === user.username
    );
    setContributions(userContributions);
  }, [user]);

  if (!user) {
    return (
      <section className="contributions-page">
        <h2>My Contributions</h2>
        <p>Please log in to view your dish contributions.</p>
      </section>
    );
  }

  return (
    <section className="contributions-page">
      <header className="contributions-page__header">
        <h2>My Dish Contributions</h2>
        <p className="contributions-page__subtitle">
          Track the dishes you've shared with the Dishcovery community
        </p>
        <Link to="/contribute" className="contributions-page__cta">
          + Contribute New Dish
        </Link>
      </header>

      {contributions.length === 0 ? (
        <div className="contributions-page__empty">
          <p>You haven't contributed any dishes yet.</p>
          <Link to="/contribute" className="contributions-page__empty-cta">
            Share Your First Dish
          </Link>
        </div>
      ) : (
        <div className="contributions-page__list">
          {contributions.map((contribution) => (
            <div key={contribution.id} className="contribution-card">
              <div className="contribution-card__header">
                <h3 className="contribution-card__title">{contribution.title}</h3>
                <span className={`contribution-card__status contribution-card__status--${contribution.status}`}>
                  {contribution.status}
                </span>
              </div>

              <div className="contribution-card__meta">
                <span className="contribution-card__category">{contribution.category}</span>
                <span className="contribution-card__date">
                  {new Date(contribution.createdAt).toLocaleDateString("en-US", {
                    year: "numeric",
                    month: "short",
                    day: "numeric"
                  })}
                </span>
              </div>

              <p className="contribution-card__description">
                {contribution.description}
              </p>

              {contribution.dietaryTags.length > 0 && (
                <div className="contribution-card__tags">
                  {contribution.dietaryTags.map((tag) => (
                    <span key={tag} className="contribution-card__tag">
                      {tag}
                    </span>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </section>
  );
};

export default ContributionsPage;
