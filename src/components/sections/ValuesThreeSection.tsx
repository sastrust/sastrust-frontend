// File: src/components/sections/ValuesThreeSection.tsx
// Section: Values (four columns)
export default function ValuesThreeSection({
  title,
  items,
}: {
  title?: string;
  items: { title: string; subtitle?: string; body: string; accent?: string }[];
}) {
  // Flag colours, one per column in order (Ömer 2026-12-27): Innovation, Professionals, Technology, Excellence.
  const flagColors = ["#414893", "#6eb05e", "#f6dc4b", "#9522bb"];

  return (
    <section className="section values-three">
      <div className="container values-three-shell">
        {title ? (
          <div className="values-three-head">
            <h2 className="h2">{title}</h2>
          </div>
        ) : null}

        <div className="values-three-grid">
          {items.map((item, index) => (
            <div className="values-three-card" key={`${item.title}-${index}`}>
              <span
                className="values-three-flag"
                style={{ backgroundColor: flagColors[index % flagColors.length] }}
                aria-hidden="true"
              />
              <div className="values-three-copy">
                <h3 className="values-three-title">
                  <span className="values-three-title-primary">{item.title}</span>
                  <span className="values-three-title-secondary">BEHIND</span>
                </h3>
                <p className="values-three-body">{item.body}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
