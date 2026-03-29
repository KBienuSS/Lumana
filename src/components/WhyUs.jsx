import './WhyUs.css';

const FEATURES = [
  {
    icon: 'fas fa-gem',
    title: 'Premium jakość',
    text: 'Wyłącznie najwyższej klasy sprzęt, regularnie serwisowany i aktualizowany. Zero kompromisów.',
  },
  {
    icon: 'fas fa-truck',
    title: 'Dostawa i montaż',
    text: 'Dostarczymy i zainstalujemy wszystko na miejscu. Możesz skupić się na swoich gościach.',
  },
  {
    icon: 'fas fa-headset',
    title: 'Wsparcie 24/7',
    text: 'Nasz zespół jest do dyspozycji w trakcie całego eventu. Żaden problem nie jest zbyt duży.',
  },
  {
    icon: 'fas fa-star',
    title: 'Personalizacja',
    text: 'Neony, napisy, kolorystyka — dostosujemy każdy element do Twojej wizji i tematu eventu.',
  },
];

export default function WhyUs() {
  return (
    <section className="why-section">
      <div className="why-left">
        <span className="section-tag reveal">Dlaczego Lumana</span>
        <h2 className="section-title reveal reveal-delay-1">
          Jakość, która<br /><em>przemawia</em>
        </h2>
        <div className="section-divider reveal reveal-delay-2" />
        <p className="why-desc reveal reveal-delay-3">
          Każdy detal naszego sprzętu jest starannie wyselekcjonowany, by Twoje
          wydarzenie wyglądało dokładnie tak, jak to sobie wymarzyłeś. Dajemy
          Ci spokój ducha — my dbamy o resztę.
        </p>
      </div>

      <div className="features-list">
        {FEATURES.map((f, i) => (
          <div
            key={f.title}
            className={`feature-item reveal${i > 0 ? ` reveal-delay-${i}` : ''}`}
          >
            <div className="feature-icon">
              <i className={f.icon} />
            </div>
            <div>
              <p className="feature-title">{f.title}</p>
              <p className="feature-text">{f.text}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
