import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

export const alt = "Sadhana Arts — Preserving a living tradition";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpenGraphImage() {
  const logo = await readFile(join(process.cwd(), "public/images/logo-lockup-light.png"));
  const logoSrc = `data:image/png;base64,${logo.toString("base64")}`;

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
          backgroundColor: "#3D1220",
        }}
      >
        <div style={{ display: "flex", width: 1040, height: 2, backgroundColor: "#C9A227", marginBottom: 40 }} />
        <img src={logoSrc} width={560} height={400} />
        <div
          style={{
            display: "flex",
            marginTop: 8,
            color: "#E8D5A3",
            fontSize: 26,
            letterSpacing: "0.06em",
            textAlign: "center",
          }}
        >
          Preserving a living tradition. Building a global platform.
        </div>
        <div style={{ display: "flex", width: 1040, height: 2, backgroundColor: "#C9A227", marginTop: 40 }} />
      </div>
    ),
    { ...size }
  );
}
