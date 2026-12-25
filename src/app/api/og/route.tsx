import { ImageResponse } from "next/og";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const rawName = searchParams.get("ami") || "";
  const friendName = rawName.replace(/\s+/g, " ").trim().slice(0, 40);

  const badgeText = "CARTE DE NOËL";
  const mainTitle = friendName
    ? `Un cadeau pour ${friendName}`
    : "Tu as un cadeau";
  const subtitle = "Touche la carte pour découvrir tes vœux de Noël.";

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
          background: "linear-gradient(180deg, #050d1c 0%, #0b1c38 100%)",
          color: "#f7f3eb",
          padding: "48px",
          position: "relative",
          fontFamily: "sans-serif",
        }}
      >
        {/* Cadre doré subtil */}
        <div
          style={{
            position: "absolute",
            inset: "24px",
            border: "2px solid rgba(226, 184, 87, 0.35)",
            borderRadius: "24px",
            display: "flex",
          }}
        />

        {/* Icône cadeau SVG */}
        <div
          style={{
            display: "flex",
            marginBottom: "28px",
          }}
        >
          <svg width="96" height="96" viewBox="0 0 96 96" fill="none">
            <path
              d="M48 28C41 18 28 10 22 15C16 20 24 30 38 30H48Z"
              fill="#e2b857"
            />
            <path
              d="M48 28C55 18 68 10 74 15C80 20 72 30 58 30H48Z"
              fill="#f3d47c"
            />
            <rect x="16" y="30" width="64" height="14" rx="4" fill="#ab2537" />
            <rect x="42" y="30" width="12" height="14" fill="#f3d47c" />
            <rect x="20" y="44" width="56" height="40" rx="6" fill="#8f1d2c" />
            <rect x="42" y="44" width="12" height="40" fill="#e2b857" />
            <rect x="20" y="60" width="56" height="8" fill="#f3d47c" />
          </svg>
        </div>

        {/* Badge */}
        <div
          style={{
            display: "flex",
            padding: "8px 20px",
            borderRadius: "999px",
            border: "1px solid rgba(226, 184, 87, 0.45)",
            backgroundColor: "rgba(13, 31, 60, 0.85)",
            color: "#f3d47c",
            fontSize: "18px",
            letterSpacing: "4px",
            marginBottom: "22px",
          }}
        >
          {badgeText}
        </div>

        {/* Titre principal */}
        <div
          style={{
            display: "flex",
            textAlign: "center",
            fontSize: "60px",
            fontWeight: 700,
            color: "#f3d47c",
            lineHeight: 1.15,
            marginBottom: "18px",
          }}
        >
          {mainTitle}
        </div>

        {/* Sous-titre */}
        <div
          style={{
            display: "flex",
            textAlign: "center",
            fontSize: "26px",
            color: "rgba(247, 243, 235, 0.85)",
          }}
        >
          {subtitle}
        </div>
      </div>
    ),
    {
      width: 1200,
      height: 630,
    }
  );
}