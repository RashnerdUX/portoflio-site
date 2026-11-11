import { Link } from "react-router";

export const meta = () => [
  { title: "Delete your account | Grass" },
  { name: "description", content: "Learn how to request deletion of your Grass account." },
];

export default function DeleteAccount() {
  return (
    <main className="grass-main grass-delete">
      <p className="grass-eyebrow">Your account, your choice</p>
      <h1>Delete your account</h1>
      <p className="grass-lead">
        You can start account deletion in Grass under Settings. If you cannot
        access the app, contact us to request deletion.
      </p>
      <section className="grass-delete-card">
        <h2>Request deletion by email</h2>
        <p>
          Email us at <a href="mailto:privacy@kelvinakhigbe.com">privacy@kelvinakhigbe.com</a> from
          the email address associated with your Grass account. We may need to
          verify your identity before processing your request. Please do not send
          your password.
        </p>
        <a className="grass-button" href="mailto:privacy@kelvinakhigbe.com?subject=Grass%20account%20deletion%20request">
          Email a deletion request
        </a>
        <p className="grass-note">Online account deletion is not yet available on this page.</p>
      </section>
      <section className="grass-delete-details">
        <h2>What happens when you delete your account?</h2>
        <p>
          Deletion is permanent. Your account and profile are deleted or
          anonymised, your sessions and credentials are revoked, and your hosted
          moments are cancelled. Some safety and legal records may be retained,
          and deleted data may remain in backups until they are overwritten.
        </p>
        <p>
          For the full details, including retention periods, see our{" "}
          <Link to="/grass/policies/privacy">Privacy Policy</Link>.
        </p>
      </section>
    </main>
  );
}
