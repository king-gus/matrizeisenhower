import { ImageResponse } from "next/og";
import { MatrixIconMark } from "@/lib/matrix-icon";

export const size = {
  width: 180,
  height: 180,
};

export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(<MatrixIconMark size={size.width} />, {
    ...size,
  });
}
