import './StatsBar.css';

const STATS = [
  { num: '200+', label: 'Zrealizowanych eventów' },
  { num: '8',    label: 'Lat doświadczenia' },
  { num: '98%',  label: 'Zadowolonych klientów' },
  { num: '15+',  label: 'Produktów w ofercie' },
];

export default function StatsBar() {
  return (
    <div className="stats-bar">
      {STATS.map((s, i) => (
        <div
          key={s.label}
          className={`stat-item reveal${i > 0 ? ` reveal-delay-${i}` : ''}`}
        >
          <span className="stat-num">{s.num}</span>
          <span className="stat-label">{s.label}</span>
        </div>
      ))}
    </div>
  );
}
