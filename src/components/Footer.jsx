import './Footer.css';

const OFFER_LINKS = [
  'Katalog produktów',
  'Pakiety weselne',
  'Pakiety wysyłkowe',
  'Eventy firmowe',
  'Cennik',
];

const COMPANY_LINKS = ['O nas', 'Realizacje', 'Blog', 'Współpraca'];

const CONTACT_LINKS = [
  'kontakt@lumana.pl',
  '+48 123 456 789',
  'Instagram DM',
  'Formularz zapytania',
];

const SOCIALS = [
  { icon: 'fab fa-instagram', href: '#' },
  { icon: 'fab fa-facebook-f', href: '#' },
  { icon: 'fab fa-tiktok', href: '#' },
  { icon: 'fab fa-pinterest-p', href: '#' },
];

function FooterCol({ title, links }) {
  return (
    <div className="footer-col">
      <h4>{title}</h4>
      <ul>
        {links.map((l) => (
          <li key={l}>
            <a href="#">{l}</a>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function Footer() {
  return (
    <footer>
      <div className="footer-grid">
        <div className="footer-brand">
          <span className="logo-text">
            Lumana<span>.</span>
          </span>
          <p className="footer-tagline">
            Premium wynajem sprzętu eventowego dla wymagających klientów.
            Tworzymy magiczne chwile.
          </p>
          <div className="footer-social">
            {SOCIALS.map((s) => (
              <a key={s.icon} href={s.href} className="social-btn">
                <i className={s.icon} />
              </a>
            ))}
          </div>
        </div>

        <FooterCol title="Oferta" links={OFFER_LINKS} />
        <FooterCol title="Firma" links={COMPANY_LINKS} />
        <FooterCol title="Kontakt" links={CONTACT_LINKS} />
      </div>

      <div className="footer-bottom">
        <span>© 2025 Lumana Events. Wszelkie prawa zastrzeżone.</span>
        <span>
          <a href="#">Polityka prywatności</a> · <a href="#">Regulamin</a>
        </span>
      </div>
    </footer>
  );
}
