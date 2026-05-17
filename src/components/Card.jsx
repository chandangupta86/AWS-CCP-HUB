import { M } from "../theme/tokens";

export default function Card({ children, variant = "outlined", style = {}, onClick, hoverable = false }) {
  return (
    <div
      className={`md-ripple ${hoverable || onClick ? "md-card-hover" : ""}`}
      style={{
        borderRadius: 12,
        background: variant === "filled" ? M.surface2 : M.bg,
        border: variant === "outlined" ? `1px solid ${M.outline}` : "none",
        boxShadow: variant === "elevated" ? M.elev1 : M.elev0,
        overflow: "hidden", transition: "box-shadow 0.2s, transform 0.2s",
        cursor: onClick ? "pointer" : "default", ...style,
      }}
      onClick={onClick}
    >{children}</div>
  );
}
