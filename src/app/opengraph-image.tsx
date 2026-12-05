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
          backgroundColor: "#15241c",
          color: "#f5efe2",
          padding: "70px 78px",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "18px" }}>
          <div
            style={{
              width: "16px",
              height: "16px",
              backgroundColor: "#a04c0c",
            }}
          />
          <div
            style={{
              fontSize: "24px",
              letterSpacing: "0.18em",
              textTransform: "uppercase",
              color: "#e2a465",
            }}
          >
            Sahaara Sangati
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div
            style={{
              fontSize: "84px",
              lineHeight: 1.02,
              letterSpacing: "-0.04em",
              maxWidth: "940px",
            }}
          >
            Restoring hope, one family at a time.
          </div>
          <div
            style={{
              marginTop: "26px",
              fontSize: "28px",
              color: "#d2c3a7",
            }}
          >
            Vasai–Virar, Maharashtra · since 2002
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            borderTop: "1px solid #4b584e",
            paddingTop: "22px",
            fontSize: "20px",
            color: "#d2c3a7",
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
