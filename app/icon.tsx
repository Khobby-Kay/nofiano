import { ImageResponse } from "next/og";

export const size = { width: 32, height: 32 };
export const contentType = "image/png";

export default function Icon() {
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
          borderRadius: 8,
        }}
      >
        <div
          style={{
            display: "flex",
            width: 22,
            height: 11,
            position: "relative",
          }}
        >
          <div
            style={{
              position: "absolute",
              left: 0,
              top: 0,
              width: 11,
              height: 11,
              borderRadius: 999,
              background: "white",
              border: "2px solid #0F182C",
            }}
          />
          <div
            style={{
              position: "absolute",
              right: 0,
              top: 0,
              width: 11,
              height: 11,
              borderRadius: 999,
              background: "white",
              border: "2px solid #0F182C",
            }}
          />
        </div>
      </div>
    ),
    { ...size },
  );
}
