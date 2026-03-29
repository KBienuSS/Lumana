import './Hero.css';

export default function Hero() {
  return (
    <section className="hero">
      <div className="hero-left">
        <span className="hero-eyebrow">Premium Wynajem Eventowy · Polska</span>
        <h1 className="hero-title">
          Magia w<br />każdym <em>detalu</em>
        </h1>
        <p className="hero-desc">
          Ekskluzywny sprzęt, który zmienia zwykłe wydarzenie w niezapomniane
          przeżycie. Od wesela po firmowe gale — dostarczamy elegancję.
        </p>
        <div className="hero-actions">
          <button className="btn-primary">Przeglądaj Katalog</button>
          <button className="btn-secondary">
            Nasze Pakiety <i className="fa fa-arrow-right" />
          </button>
        </div>
      </div>

      <div className="hero-right">
        <div className="hero-image-placeholder">
          <img
            src="header.jpg"
            alt="Lumana Events"
            onError={(e) => {
              e.currentTarget.parentElement.style.background =
                'linear-gradient(160deg,#E8D5A0,#C9A84C55,#2A1F0F)';
            }}
          />
        </div>
        <div className="hero-line hero-line-v" />
        <div className="hero-line hero-line-h" />
      </div>

      <div className="scroll-hint">Odkryj</div>
    </section>
  );
}
