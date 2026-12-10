import { ImageResponse } from "next/og";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#FF7D24",
        }}
      >
        <div
          style={{
            display: "flex",
            width: 132,
            height: 64,
            position: "relative",
          }}
        >
          <div
            style={{
              position: "absolute",
              left: 4,
              top: 4,
              width: 56,
              height: 56,
              borderRadius: 999,
              background: "white",
              border: "8px solid #0F182C",
            }}
          />
          <div
            style={{
              position: "absolute",
              right: 4,
              top: 4,
              width: 56,
              height: 56,
              borderRadius: 999,
              background: "white",
              border: "8px solid #0F182C",
            }}
          />
        </div>
      </div>
    ),
    { ...size },
  );
}
