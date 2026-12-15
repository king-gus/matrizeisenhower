/** Shared 2×2 matrix mark for app icons (brand quadrant colors). */

export const MATRIX_ICON_COLORS = {
  ink: "#14201c",
  paper: "#eef3f1",
  q1: "#c23030",
  q2: "#0d6e66",
  q3: "#9a6b12",
  q4: "#5a6570",
} as const;

type MatrixIconMarkProps = {
  size: number;
};

export function MatrixIconMark({ size }: MatrixIconMarkProps) {
  const pad = Math.max(2, Math.round(size * 0.12));
  const gap = Math.max(1, Math.round(size * 0.06));
  const radius = Math.max(1, Math.round(size * 0.08));
  const cell = (size - pad * 2 - gap) / 2;

  return (
    <div
      style={{
        display: "flex",
        width: "100%",
        height: "100%",
        alignItems: "center",
        justifyContent: "center",
        background: MATRIX_ICON_COLORS.paper,
      }}
    >
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap,
          width: size - pad * 2,
          height: size - pad * 2,
        }}
      >
        <div style={{ display: "flex", gap, height: cell }}>
          <div
            style={{
              width: cell,
              height: cell,
              borderRadius: radius,
              background: MATRIX_ICON_COLORS.q1,
            }}
          />
          <div
            style={{
              width: cell,
              height: cell,
              borderRadius: radius,
              background: MATRIX_ICON_COLORS.q2,
            }}
          />
        </div>
        <div style={{ display: "flex", gap, height: cell }}>
          <div
            style={{
              width: cell,
              height: cell,
              borderRadius: radius,
              background: MATRIX_ICON_COLORS.q3,
            }}
          />
          <div
            style={{
              width: cell,
              height: cell,
              borderRadius: radius,
              background: MATRIX_ICON_COLORS.q4,
            }}
          />
        </div>
      </div>
    </div>
  );
}
