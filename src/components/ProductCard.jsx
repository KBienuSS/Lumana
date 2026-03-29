import './ProductCard.css';

export default function ProductCard({ product, delay }) {
  const { id, title, desc, img, featured } = product;
  const delayClass = delay > 0 ? ` reveal-delay-${delay}` : '';

  return (
    <div className={`product-card${featured ? ' featured' : ''} reveal${delayClass}`}>
      <div className="card-accent" />
      <div className="card-image">
        <img
          src={img}
          alt={title}
          onError={(e) => (e.currentTarget.style.display = 'none')}
        />
        <div className="card-overlay">
          <button className="overlay-btn">Szczegóły</button>
        </div>
      </div>
      <div className="card-body">
        <p className="card-number">{id}</p>
        <h3 className="card-title">{title}</h3>
        <p className="card-desc">{desc}</p>
      </div>
    </div>
  );
}
