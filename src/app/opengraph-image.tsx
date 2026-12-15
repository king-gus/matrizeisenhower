import { ImageResponse } from "next/og";
import { MATRIX_ICON_COLORS } from "@/lib/matrix-icon";

export const alt =
  "Matriz de Eisenhower online: separe o urgente do importante";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default function Image() {
  const { ink, paper, q1, q2, q3, q4 } = MATRIX_ICON_COLORS;
  const cell = 110;
  const gap = 14;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "64px 72px",
          background: `linear-gradient(165deg, #f5f8f6 0%, ${paper} 45%, #e6eeea 100%)`,
          color: ink,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 28 }}>
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap,
              width: cell * 2 + gap,
              height: cell * 2 + gap,
            }}
          >
            <div style={{ display: "flex", gap }}>
              <div
                style={{
                  width: cell,
                  height: cell,
                  borderRadius: 16,
                  background: q1,
                }}
              />
              <div
                style={{
                  width: cell,
                  height: cell,
                  borderRadius: 16,
                  background: q2,
                }}
              />
            </div>
            <div style={{ display: "flex", gap }}>
              <div
                style={{
                  width: cell,
                  height: cell,
                  borderRadius: 16,
                  background: q3,
                }}
              />
              <div
                style={{
                  width: cell,
                  height: cell,
                  borderRadius: 16,
                  background: q4,
                }}
              />
            </div>
          </div>
          <div style={{ display: "flex", flexDirection: "column", maxWidth: 700 }}>
            <div
              style={{
                fontSize: 54,
                fontWeight: 700,
                letterSpacing: -1.2,
                lineHeight: 1.1,
              }}
            >
              Matriz Eisenhower
            </div>
            <div
              style={{
                marginTop: 16,
                fontSize: 30,
                lineHeight: 1.35,
                color: "#2c3a35",
              }}
            >
              Separe o urgente do importante. Online, grátis, sem criar conta.
            </div>
          </div>
        </div>
      </div>
    ),
    { ...size },
  );
}
