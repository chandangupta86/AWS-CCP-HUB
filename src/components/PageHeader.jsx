import { M } from "../theme/tokens";
import Chip from "./Chip";

export default function PageHeader({ chip, title, sub }) {
  return (
    <div style={{ padding: "40px 0 32px", textAlign: "center" }} className="anim-in anim-in-1">
      <Chip filled>{chip}</Chip>
      <h2 className="md-headline-l" style={{ marginTop: 12, color: M.onBg, fontWeight: 700 }}>{title}</h2>
      {sub && <p className="md-body-l" style={{ marginTop: 8, color: M.secondary, maxWidth: 540, margin: "8px auto 0" }}>{sub}</p>}
    </div>
  );
}
