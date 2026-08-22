import { ImageResponse } from "next/og";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { siteConfig } from "@/lib/site-config";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  const iconPath = join(process.cwd(), "public", "brand", "ntangi-icon-square.png");
  const iconDataUri = `data:image/png;base64,${readFileSync(iconPath).toString("base64")}`;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "80px",
          backgroundColor: "#15171a",
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.06) 1px, transparent 1px)",
          backgroundSize: "44px 44px",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <img src={iconDataUri} width={72} height={72} alt="" />
          <div style={{ display: "flex", fontSize: 42, fontWeight: 700, color: "white" }}>
            Ntangi <span style={{ color: "#d9a83e", marginLeft: 12 }}>Tech</span>
          </div>
        </div>
        <div
          style={{
            display: "flex",
            marginTop: 56,
            fontSize: 58,
            fontWeight: 700,
            lineHeight: 1.15,
            color: "white",
            maxWidth: 920,
          }}
        >
          Technology that moves your business forward.
        </div>
        <div style={{ display: "flex", marginTop: 28, fontSize: 26, color: "#b8bbbb", maxWidth: 800 }}>
          {siteConfig.description.slice(0, 95).trim()}…
        </div>
      </div>
    ),
    { ...size }
  );
}
