import type { ShopState } from '../useShop';
import { fmt } from '../useShop';

export function InvoiceScreen({ shop }: { shop: ShopState }) {
  const { placed, reset } = shop;
  if (!placed) return null;

  const deliveryStr = new Date(placed.info.deliveryDate + "T00:00:00").toLocaleDateString("en-US", {
    weekday: "long", year: "numeric", month: "long", day: "numeric",
  });
  const placedStr = placed.placedAt.toLocaleString("en-US", {
    month: "short", day: "numeric", year: "numeric", hour: "numeric", minute: "2-digit",
  });

  return (
    <div className="paper-grain" style={{ minHeight: "100%", padding: "32px 36px" }}>
      {/* Hero confirmation */}
      <div className="no-print" style={{ textAlign: "center", padding: "16px 0 24px" }}>
        <div style={{
          display: "inline-block",
          fontFamily: "var(--hand-display)",
          fontSize: 64, fontWeight: 700,
          transform: "rotate(-2deg)",
          color: "var(--accent)",
          padding: "4px 24px",
          border: "3px solid var(--accent)",
          borderRadius: "12px 14px 10px 16px / 14px 10px 16px 12px",
          background: "var(--paper)",
          boxShadow: "5px 5px 0 0 var(--ink)",
        }}>
          Order placed!
        </div>
        <div style={{ marginTop: 14, fontSize: 18, color: "var(--ink-2)" }}>
          A confirmation email is on the way to <b>{placed.info.email}</b>
        </div>
      </div>

      {/* Invoice */}
      <div className="sk-box shadow" style={{ maxWidth: 820, margin: "0 auto", padding: "36px 40px", background: "var(--paper)" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 24, gap: 24, flexWrap: "wrap" }}>
          <div>
            <div className="brand-mark" style={{ fontSize: 26, whiteSpace: "nowrap" }}>Vihari Global LLC</div>
            <div className="sk-tag" style={{ marginTop: 4 }}>wholesale tableware & food packaging</div>
          </div>
          <div style={{ textAlign: "right" }}>
            <div style={{ fontFamily: "var(--label)", fontSize: 11, letterSpacing: 1, color: "var(--ink-2)", textTransform: "uppercase" }}>Invoice</div>
            <div className="sk-handwritten" style={{ fontSize: 36, color: "var(--accent)", lineHeight: 1, whiteSpace: "nowrap" }}>
              {placed.number}
            </div>
            <div className="sk-tag" style={{ marginTop: 4 }}>placed {placedStr}</div>
          </div>
        </div>

        <hr className="sk-rule" />

        <div style={{ display: "grid", gridTemplateColumns: "1.4fr 1fr 1fr", gap: 20, padding: "16px 0" }}>
          <div>
            <div className="sk-label">Bill to</div>
            <div style={{ fontSize: 16, fontWeight: 700 }}>{placed.info.business}</div>
            <div style={{ fontSize: 15 }}>{placed.info.name}</div>
            <div className="sk-tag" style={{ textTransform: "none", letterSpacing: 0, marginTop: 4 }}>{placed.info.email}</div>
            <div className="sk-tag" style={{ textTransform: "none", letterSpacing: 0 }}>{placed.info.phone}</div>
            <div className="sk-tag" style={{ textTransform: "none", letterSpacing: 0, marginTop: 4, lineHeight: 1.4 }}>
              {placed.info.address}
            </div>
          </div>
          <div>
            <div className="sk-label">Estimated delivery</div>
            <div className="sk-handwritten" style={{ fontSize: 22, lineHeight: 1.1 }}>{deliveryStr}</div>
            <div className="sk-tag" style={{ marginTop: 2 }}>
              {placed.shipping === 0 ? "free shipping ✓" : "flat $50 shipping"}
            </div>
          </div>
          <div>
            <div className="sk-label">Status</div>
            <div className="sk-handwritten" style={{ fontSize: 22, color: "var(--accent)", lineHeight: 1.1 }}>Confirmed</div>
          </div>
        </div>

        <hr className="sk-rule" />

        <table style={{ width: "100%", borderCollapse: "collapse", marginTop: 12 }}>
          <thead>
            <tr style={{ borderBottom: "1.5px solid var(--ink)" }}>
              <Th align="left">Item</Th>
              <Th align="right">Unit price</Th>
              <Th align="center">Qty (cases)</Th>
              <Th align="right">Line total</Th>
            </tr>
          </thead>
          <tbody>
            {placed.lines.map(l => (
              <tr key={l.id} style={{ borderBottom: "1px dashed var(--rule)" }}>
                <td style={{ padding: "10px 8px" }}>
                  <div style={{ fontSize: 15 }}>{l.name}</div>
                  <div className="sk-tag">{l.cat} · {l.perCase}/case</div>
                </td>
                <td style={{ padding: "10px 8px", textAlign: "right" }}>
                  <span className="sk-price">{fmt(l.price)}</span>
                </td>
                <td style={{ padding: "10px 8px", textAlign: "center", fontFamily: "var(--mono)" }}>
                  × {l.cases}
                </td>
                <td style={{ padding: "10px 8px", textAlign: "right" }}>
                  <span className="sk-price">{fmt(l.lineTotal)}</span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        <div style={{ display: "flex", justifyContent: "flex-end", marginTop: 16 }}>
          <div style={{ width: 320 }}>
            <TotalRow label="Subtotal" value={fmt(placed.subtotal)} />
            <TotalRow
              label="Shipping"
              hint={placed.shipping === 0 ? "Mon/Wed/Fri" : "flat"}
              value={placed.shipping === 0 ? "FREE" : fmt(placed.shipping)}
            />
            <TotalRow label={"Tax (" + placed.taxRate + "%)"} value={fmt(placed.taxAmt)} />
            <hr className="sk-rule" />
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", padding: "6px 0" }}>
              <div className="sk-handwritten" style={{ fontSize: 22 }}>Total paid</div>
              <div className="sk-handwritten" style={{ fontSize: 28, color: "var(--accent)" }}>{fmt(placed.total)}</div>
            </div>
          </div>
        </div>

        <hr className="sk-divider" />
        <div className="sk-tag" style={{ textAlign: "center", marginTop: 20 }}>
          Thank you for ordering with Vihari Global LLC · questions? reply to your confirmation email
        </div>
      </div>

      <div className="no-print" style={{ display: "flex", gap: 12, justifyContent: "center", marginTop: 24 }}>
        <button className="sk-btn primary" onClick={() => window.print()}>⎙ Print / download invoice</button>
        <button className="sk-btn" onClick={reset}>Place another order</button>
      </div>
    </div>
  );
}

function Th({ children, align }: { children: React.ReactNode; align: React.CSSProperties['textAlign'] }) {
  return (
    <th style={{
      fontFamily: "var(--label)", fontSize: 11, letterSpacing: 0.5,
      textTransform: "uppercase", color: "var(--ink-2)",
      padding: "8px", textAlign: align, fontWeight: 400,
    }}>{children}</th>
  );
}

function TotalRow({ label, value, hint }: { label: string; value: string; hint?: string }) {
  return (
    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", padding: "4px 0" }}>
      <div>
        <span style={{ fontSize: 15 }}>{label}</span>
        {hint && <span className="sk-tag" style={{ marginLeft: 6 }}>{hint}</span>}
      </div>
      <span className="sk-price">{value}</span>
    </div>
  );
}
