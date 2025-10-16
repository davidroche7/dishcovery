import { useSession } from "@agents/session";
import "./AccountPage.css";

const AccountPage = () => {
  const { user } = useSession();

  if (!user) return null;

  const memberSince = new Date(user.createdAt).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric"
  });

  return (
    <section className="account-page">
      <header className="account-page__header">
        <div className="account-page__avatar">
          {user.username.slice(0, 2).toUpperCase()}
        </div>
        <div>
          <h2 className="account-page__username">{user.username}</h2>
          <p className="account-page__email">{user.email}</p>
        </div>
      </header>

      <div className="account-page__stats">
        <div className="account-page__stat">
          <span className="account-page__stat-value">{user.visitedCountries.length}</span>
          <span className="account-page__stat-label">Countries Visited</span>
        </div>
        <div className="account-page__stat">
          <span className="account-page__stat-value">{memberSince}</span>
          <span className="account-page__stat-label">Member Since</span>
        </div>
      </div>

      <div className="account-page__section">
        <h3>Account Details</h3>
        <dl className="account-page__details">
          <dt>Username</dt>
          <dd>{user.username}</dd>
          <dt>Email</dt>
          <dd>{user.email}</dd>
          <dt>Joined</dt>
          <dd>{memberSince}</dd>
        </dl>
      </div>

      <div className="account-page__section">
        <h3>Your Journey</h3>
        <p>
          You've explored {user.visitedCountries.length} {user.visitedCountries.length === 1 ? "country" : "countries"} through
          Dishcovery. Keep exploring to discover more culinary traditions from around the world!
        </p>
      </div>
    </section>
  );
};

export default AccountPage;
