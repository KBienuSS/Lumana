import './CtaBanner.css';

export default function CtaBanner() {
  return (
    <section className="cta-banner">
      <h2>
        Zarezerwuj <em>swoją datę</em><br />już dziś
      </h2>
      <p>
        Terminy rozchodzą się szybko — skontaktuj się z nami i zadbaj o to,
        by Twój event był niezapomniany.
      </p>
      <div className="cta-actions">
        <button className="btn-light">Napisz do nas</button>
        <button className="btn-outline-light">Sprawdź dostępność</button>
      </div>
    </section>
  );
}
