import { readFile } from "node:fs/promises"
import { join } from "node:path"

import { ImageResponse } from "next/og"

export const alt =
  "CALMECAC. Certificaciones gratis en finanzas y negocios. Membresía de $50.00 MXN el primer mes."

export const size = { width: 1200, height: 630 }

export const contentType = "image/png"

export default async function Image() {
  const wordmark = await readFile(join(process.cwd(), "public/brand/wordmark.png"))
  const src = `data:image/png;base64,${wordmark.toString("base64")}`

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#008080",
          color: "#f4f8f7",
          padding: "72px",
        }}
      >
        <img src={src} alt="" width={381} height={78} />
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 62, lineHeight: 1.15, letterSpacing: "-0.03em" }}>
            Certifícate. Conéctate. Destaca.
          </div>
          <div style={{ marginTop: 28, fontSize: 28, lineHeight: 1.4, color: "#ffbf00" }}>
            Certificaciones gratis · $50.00 MXN el primer mes
          </div>
        </div>
      </div>
    ),
    { ...size },
  )
}
