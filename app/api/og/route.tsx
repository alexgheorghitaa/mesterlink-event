import { ImageResponse } from "next/og";

function decryptLanyardData(
  encrypted: string
): { username: string; variant: "dark" | "light" } | null {
  const OBFUSCATION_KEY = "mlnk1";

  if (!encrypted) return null;
  try {
    let base64 = encrypted.replace(/-/g, "+").replace(/_/g, "/");
    const padding = (4 - (base64.length % 4)) % 4;
    base64 += "=".repeat(padding);

    const binary = atob(base64);
    const bytes = Uint8Array.from(binary, (char) => char.charCodeAt(0));
    const decoded = new TextDecoder().decode(bytes);

    if (decoded.startsWith(`${OBFUSCATION_KEY}:`)) {
      const withoutKey = decoded.slice(OBFUSCATION_KEY.length + 1);
      const colonIndex = withoutKey.indexOf(":");
      if (colonIndex === -1) return null;

      const variant = withoutKey.slice(0, colonIndex) as "dark" | "light";
      const username = withoutKey.slice(colonIndex + 1);

      if (variant !== "dark" && variant !== "light") return null;

      return { username, variant };
    }
    return null;
  } catch {
    return null;
  }
}

async function loadGoogleFont (font: string, text: string) {
    const url = `https://fonts.googleapis.com/css2?family=${font}&text=${encodeURIComponent(text)}`
    const css = await (await fetch(url)).text()
    const resource = css.match(/src: url\((.+)\) format\('(opentype|truetype)'\)/)

    if (resource) {
        const response = await fetch(resource[1])

        if (response.status == 200) {
            return await response.arrayBuffer()
        }
    }

    throw new Error('failed to load font data')
}

export async function GET(request: Request) {
  try {

      const EVENT_CITY = "chișinău";
      const EVENT_DATE = "miercuri 15 iulie 2026";
      const TITLE = 'MesterLink Launch'

    const { searchParams } = new URL(request.url);
    const encrypted = searchParams.get("u");
    const format = searchParams.get("format") || "og";

    const data = encrypted ? decryptLanyardData(encrypted) : null;
    const userName = data?.username || "Participant";
    const variant = data?.variant || "dark";

    const dimensions = {
      og: { width: 1200, height: 630 },
      twitter: { width: 1200, height: 600 },
      linkedin: { width: 1200, height: 627 },
      square: { width: 1200, height: 1200 },
    };

    const { width, height } = dimensions[format as keyof typeof dimensions] || dimensions.og;

    const isDark = variant === "dark";
    const bgColor = isDark ? "#000000" : "#ffffff";
    const textColor = isDark ? "#ffffff" : "#000000";
    const accentColor = "#00e5ff";

    return new ImageResponse(
      (
        <div
          style={{
            height: "100%",
            width: "100%",
            display: "flex",
            flexDirection: "column",
            alignItems: "flex-start",
            justifyContent: "center",
            backgroundColor: bgColor,
              fontFamily: 'Geist',
              fontSize: 48,
            padding: "60px",
          }}
        >
          <div style={{
              display: 'flex',
              gap: '36px',
              alignItems: 'center'
          }}>
            <svg height="60" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
                <rect x="4" y="14" width="24" height="16" rx="2" stroke={textColor} stroke-width="2" fill="none"/>
                <path d="M2 16L16 4L30 16" stroke={textColor} stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
                <path d="M12 30V22C12 20.8954 12.8954 20 14 20H18C19.1046 20 20 20.8954 20 22V30" stroke={textColor} stroke-width="2" fill="none"/>
                <circle cx="16" cy="12" r="2" fill={textColor}/>
            </svg>
              <div style={{
                  display: 'flex',
                  flexDirection: 'column',
              }}>
                <span style={{
                    color: textColor,
                    textTransform: 'uppercase',
                    lineHeight: '56px',
                }}>{EVENT_CITY}</span>
                <span style={{
                    color: accentColor,
                    textTransform: 'uppercase',
                    lineHeight: '56px'
                }}>{EVENT_DATE}</span>
              </div>
          </div>
            <div style={{
                display: 'flex',
                gap: '36px',
                marginBottom: '32px'
            }}>
                <span style={{
                    color: textColor,
                    fontSize: '130px',
                    lineHeight: '122px',
                }}>
                    {TITLE}
                </span>
            </div>
            <div style={{
                display: 'flex',
                gap: '36px',
            }}>
                <span style={{
                    color: accentColor,
                    lineHeight: '56px',
                    textTransform: 'uppercase'
                }}>
                    {userName}
                </span>
            </div>
        </div>
      ),
      {
        width,
        height,
          fonts: [
              {
                  name: 'Geist',
                  data: await loadGoogleFont('Geist', TITLE),
                  style: 'normal',
              },{
                  name: 'Geist',
                  data: await loadGoogleFont('Geist', userName),
                  style: 'normal',
              },
          ],
      }
    );
  } catch (e) {
    console.log(`OG Image Generation Error: ${e}`);
    return new Response(`Failed to generate the image`, {
      status: 500,
    });
  }
}
