// File: src/components/sections/ValuesThreeSection.tsx
// Section: Values (four columns)
export default function ValuesThreeSection({
  title,
  items,
}: {
  title?: string;
  items: { title: string; subtitle?: string; body: string; accent?: string }[];
}) {
  // Flags were one colour per column; now all black (2026-12-15).
  const flagColor = "#111";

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
                style={{ backgroundColor: flagColor }}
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
