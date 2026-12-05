import { ImageResponse } from "next/og";

export const alt =
  "Sahaara Sangati — a secular NGO working alongside families in the Vasai–Virar region since 2002";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#f9f1e4",
          color: "#14100a",
          padding: "78px 80px 64px",
          borderTop: "20px solid #ed780d",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "18px" }}>
          <div
            style={{
              width: "18px",
              height: "18px",
              backgroundColor: "#ed780d",
              border: "2px solid #14100a",
            }}
          />
          <div
            style={{
              display: "flex",
              gap: "10px",
              fontSize: "24px",
              letterSpacing: "0.18em",
              textTransform: "uppercase",
              color: "#14100a",
            }}
          >
            <span>Sahaara</span>
            <span style={{ color: "#456800" }}>Sangati</span>
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div
            style={{
              fontSize: "86px",
              lineHeight: 1.02,
              letterSpacing: "-0.04em",
              maxWidth: "960px",
            }}
          >
            Restoring hope, one family at a time.
          </div>
          <div
            style={{
              marginTop: "28px",
              display: "flex",
              alignItems: "center",
              gap: "16px",
              fontSize: "28px",
              color: "#5f4e3b",
            }}
          >
            <span
              style={{
                display: "flex",
                backgroundColor: "#649406",
                color: "#14100a",
                padding: "6px 14px",
                fontSize: "22px",
                fontWeight: 700,
                letterSpacing: "0.04em",
              }}
            >
              Since 2002
            </span>
            <span>Vasai–Virar, Maharashtra</span>
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            borderTop: "2px solid #14100a",
            paddingTop: "22px",
            fontSize: "20px",
            color: "#5f4e3b",
          }}
        >
          <span>Registered trust · 80G certified since 2016</span>
          <span>sahaarasangati@gmail.com</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
