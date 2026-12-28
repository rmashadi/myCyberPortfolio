import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "R Handika — Security Engineer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image() {
    return new ImageResponse(
        (
            <div
                style={{
                    height: "100%",
                    width: "100%",
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "center",
                    backgroundColor: "#000000",
                    padding: "80px",
                    position: "relative",
                    overflow: "hidden",
                }}
            >
                {/* Background glow */}
                <div
                    style={{
                        position: "absolute",
                        top: "-200px",
                        right: "-200px",
                        width: "600px",
                        height: "600px",
                        borderRadius: "50%",
                        background: "radial-gradient(circle, rgba(16,185,129,0.15) 0%, transparent 70%)",
                    }}
                />
                <div
                    style={{
                        position: "absolute",
                        bottom: "-150px",
                        left: "-100px",
                        width: "400px",
                        height: "400px",
                        borderRadius: "50%",
                        background: "radial-gradient(circle, rgba(16,185,129,0.1) 0%, transparent 70%)",
                    }}
                />

                {/* Top accent line */}
                <div
                    style={{
                        display: "flex",
                        alignItems: "center",
                        gap: "12px",
                        marginBottom: "24px",
                    }}
                >
                    <div
                        style={{
                            width: "48px",
                            height: "2px",
                            backgroundColor: "#10B981",
                        }}
                    />
                    <span
                        style={{
                            color: "#10B981",
                            fontSize: "18px",
                            fontWeight: 600,
                            letterSpacing: "0.1em",
                            textTransform: "uppercase" as const,
                        }}
                    >
                        mashan.my.id
                    </span>
                </div>

                {/* Name */}
                <h1
                    style={{
                        fontSize: "96px",
                        fontWeight: 800,
                        color: "#FFFFFF",
                        lineHeight: 0.9,
                        letterSpacing: "-0.04em",
                        margin: 0,
                        marginBottom: "16px",
                    }}
                >
                    R Handika
                </h1>

                {/* Role */}
                <p
                    style={{
                        fontSize: "36px",
                        color: "#10B981",
                        fontWeight: 500,
                        margin: 0,
                        marginBottom: "32px",
                    }}
                >
                    Security Engineer
                </p>

                {/* Tagline */}
                <p
                    style={{
                        fontSize: "22px",
                        color: "#9CA3AF",
                        margin: 0,
                        maxWidth: "600px",
                        lineHeight: 1.4,
                    }}
                >
                    I break things — so you don&apos;t have to worry about someone else doing it first.
                </p>

                {/* Bottom border */}
                <div
                    style={{
                        position: "absolute",
                        bottom: 0,
                        left: 0,
                        right: 0,
                        height: "4px",
                        background: "linear-gradient(90deg, #10B981 0%, transparent 100%)",
                    }}
                />
            </div>
        ),
        {
            ...size,
        }
    );
}
