import { M } from "../theme/tokens";

export default function Chip({ children, filled, small }) {
  return (
    <span style={{
      display: "inline-flex", alignItems: "center",
      padding: small ? "2px 8px" : "4px 12px", borderRadius: 8,
      fontSize: small ? 11 : 12, fontWeight: 500, letterSpacing: "0.5px",
      background: filled ? M.primary : M.surface2,
      color: filled ? M.onPrimary : M.secondary,
      border: filled ? "none" : `1px solid ${M.outline}`,
      fontFamily: "Roboto, sans-serif",
    }}>{children}</span>
  );
}
