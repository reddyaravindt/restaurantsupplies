import type { CustomerInfo } from '../useShop';

interface CustomerFormProps {
  info: CustomerInfo;
  setInfo: (info: CustomerInfo) => void;
  compact?: boolean;
}

export function CustomerForm({ info, setInfo, compact }: CustomerFormProps) {
  const set = (k: keyof CustomerInfo) => (e: React.ChangeEvent<HTMLInputElement>) =>
    setInfo({ ...info, [k]: e.target.value });

  const dayHint = (() => {
    if (!info.deliveryDate) return null;
    const d = new Date(info.deliveryDate + "T00:00:00");
    const day = d.getDay();
    const free = day === 1 || day === 3 || day === 5;
    const name = ["Sun","Mon","Tue","Wed","Thu","Fri","Sat"][day];
    return free
      ? <span className="note-sm">✓ {name} — free shipping!</span>
      : <span className="note-sm" style={{ color: "var(--ink-3)" }}>{name} — $50 ship · pick Mon/Wed/Fri for free</span>;
  })();

  return (
    <div className="sk-box shadow paper-grain" style={{ padding: compact ? 16 : 20 }}>
      <div style={{ display: "flex", alignItems: "baseline", gap: 12, marginBottom: 12, flexWrap: "wrap" }}>
        <div className="sk-handwritten" style={{ fontSize: 24 }}>Your details</div>
        <div className="sk-tag">step 1 — fill before adding qty</div>
      </div>
      <div style={{
        display: "grid",
        gridTemplateColumns: compact ? "1fr 1fr" : "1.3fr 1fr 1fr 1.3fr 1fr",
        gap: 16,
        marginBottom: 14,
      }}>
        <div>
          <label className="sk-label">Business name</label>
          <input className="sk-input" placeholder="Acme Cafe LLC" value={info.business} onChange={set("business")} />
        </div>
        <div>
          <label className="sk-label">Full name</label>
          <input className="sk-input" placeholder="Jane Doe" value={info.name} onChange={set("name")} />
        </div>
        <div>
          <label className="sk-label">Phone</label>
          <input className="sk-input" placeholder="(555) 123-4567" value={info.phone} onChange={set("phone")} />
        </div>
        <div>
          <label className="sk-label">Email</label>
          <input className="sk-input" type="email" placeholder="jane@biz.com" value={info.email} onChange={set("email")} />
        </div>
        <div>
          <label className="sk-label">Delivery date</label>
          <input className="sk-input" type="date" value={info.deliveryDate} onChange={set("deliveryDate")} />
          <div style={{ marginTop: 4 }}>{dayHint}</div>
        </div>
      </div>
      <div>
        <label className="sk-label">Delivery address</label>
        <input
          className="sk-input"
          placeholder="123 Main St, Suite 200, City, ST 00000"
          value={info.address}
          onChange={set("address")}
        />
      </div>
    </div>
  );
}
