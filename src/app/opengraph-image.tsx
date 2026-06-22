import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "Computerized.ai — AI Software Agency";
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
          alignItems: "center",
          justifyContent: "center",
          background:
            "radial-gradient(125% 125% at 50% 10%, #FFFFFF 0%, #EAF6FF 45%, #A9D8FF 100%)",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 24,
          }}
        >
          <div
            style={{
              width: 96,
              height: 96,
              borderRadius: 28,
              background: "linear-gradient(135deg,#7CC2FF,#22D3EE)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              boxShadow: "0 20px 60px rgba(34,211,238,0.45)",
            }}
          >
            <div
              style={{
                width: 36,
                height: 36,
                borderRadius: 999,
                background: "#fff",
              }}
            />
          </div>
          <div
            style={{
              fontSize: 76,
              fontWeight: 800,
              color: "#0B1F3A",
              letterSpacing: -2,
            }}
          >
            Computerized<span style={{ color: "#22D3EE" }}>.ai</span>
          </div>
        </div>
        <div
          style={{
            marginTop: 32,
            fontSize: 34,
            color: "#1E3A5F",
            fontWeight: 500,
          }}
        >
          Transform Your Business with AI
        </div>
      </div>
    ),
    { ...size }
  );
}
