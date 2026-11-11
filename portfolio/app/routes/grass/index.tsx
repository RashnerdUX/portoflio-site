import { Link } from "react-router";

export const meta = () => [
  { title: "Grass | Find your moment" },
  { name: "description", content: "Grass helps adults discover and join spontaneous, activity-based meetups." },
];

export default function GrassIndex() {
  return (
    <main className="grass-main grass-home">
      <div className="grass-home-content">
        <p className="grass-eyebrow">A little more life, offline</p>
        <h1>Find your <em>moment.</em></h1>
        <p className="grass-lead">
          Grass helps you discover and join spontaneous, activity-based meetups.
          Something good is growing here.
        </p>
        <p className="grass-coming-soon">Our full website is coming soon.</p>
        <div className="grass-actions">
          <Link className="grass-button" to="/grass/policies/privacy">Privacy policy</Link>
          <Link className="grass-text-link" to="/grass/policies/terms">Terms &amp; community rules <span aria-hidden="true">→</span></Link>
        </div>
      </div>
      <div className="grass-home-art" aria-hidden="true">
        <div className="grass-art-circle"><span>g</span></div>
        <p>Good moments<br />grow together.</p>
      </div>
    </main>
  );
}
