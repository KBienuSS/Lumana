import './SectionHeader.css';

export default function SectionHeader({ tag, title, titleHtml }) {
  return (
    <div className="section-header">
      <span className="section-tag reveal">{tag}</span>
      {titleHtml ? (
        <h2
          className="section-title reveal reveal-delay-1"
          dangerouslySetInnerHTML={{ __html: titleHtml }}
        />
      ) : (
        <h2 className="section-title reveal reveal-delay-1">{title}</h2>
      )}
      <div className="section-divider reveal reveal-delay-2" />
    </div>
  );
}
