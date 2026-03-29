import SectionHeader from './SectionHeader';
import './Testimonials.css';

const TESTIMONIALS = [
  {
    text: 'Budka telefoniczna była hitem wesela! Goście nie mogli się od niej oderwać, a zdjęcia wyszły fenomenalnie. Profesjonalna obsługa i terminowa dostawa.',
    initials: 'AK',
    name: 'Aleksandra & Kamil',
    event: 'Wesele, Kraków 2024',
  },
  {
    text: 'Ciężki dym podczas pierwszego tańca — wszystkie nasze słowa go nie opiszą. Magia na parkiecie. Bez Lumana ten moment nie byłby tak wyjątkowy.',
    initials: 'MJ',
    name: 'Marta & Jakub',
    event: 'Wesele, Warszawa 2024',
  },
  {
    text: 'FotoBox z wydrukami był niesamowitym dodatkiem do naszej gali firmowej. Goście zabrali do domu piękne pamiątki. Gorąco polecamy!',
    initials: 'ZP',
    name: 'Zofia Pietrzak',
    event: 'Gala Firmowa, Wrocław 2024',
  },
];

export default function Testimonials() {
  return (
    <section className="testimonials">
      <SectionHeader
        tag="Opinie klientów"
        titleHtml="Co mówią o nas<br /><em>młode pary</em>"
      />
      <div className="testimonial-grid">
        {TESTIMONIALS.map((t, i) => (
          <div
            key={t.name}
            className={`testimonial-card reveal${i > 0 ? ` reveal-delay-${i}` : ''}`}
          >
            <div className="stars">★★★★★</div>
            <p className="testimonial-text">{t.text}</p>
            <div className="testimonial-author">
              <div className="author-avatar">{t.initials}</div>
              <div>
                <p className="author-name">{t.name}</p>
                <p className="author-event">{t.event}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
