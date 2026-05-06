export function BrandHeader({ tagline }: { tagline: string }) {
  return (
    <div style={{
      display: "flex", alignItems: "baseline", justifyContent: "space-between",
      marginBottom: 8, gap: 16, flexWrap: "wrap",
    }}>
      <div className="brand-mark" style={{ whiteSpace: "nowrap" }}>Vihari Global LLC</div>
      <div className="sk-tag" style={{ fontStyle: "italic" }}>{tagline}</div>
    </div>
  );
}
