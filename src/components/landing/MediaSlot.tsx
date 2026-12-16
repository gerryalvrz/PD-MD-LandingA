import type { CSSProperties, ReactNode } from "react"
import styles from "./MediaSlot.module.css"

export type MediaSlotProps = {
  src?: string | null
  alt: string
  dark: boolean
  ratio?: string
  radius?: number
  loading?: "eager" | "lazy"
  hoverZoom?: boolean
  style?: CSSProperties
  children?: ReactNode
}

/**
 * Reusable media surface for course covers, portraits, screenshots, and future
 * video or 3D assets. It reserves its aspect ratio before the asset is added.
 */
export function MediaSlot({
  src,
  alt,
  dark,
  ratio = "4 / 3",
  radius = 12,
  loading = "lazy",
  hoverZoom = false,
  style,
  children,
}: MediaSlotProps) {
  return (
    <div
      className={hoverZoom ? styles.zoom : undefined}
      role={src ? undefined : "img"}
      aria-label={src ? undefined : alt}
      data-media-slot={src ? "image" : "placeholder"}
      style={{
        position: "relative",
        width: "100%",
        aspectRatio: ratio,
        overflow: "hidden",
        borderRadius: radius,
        background: dark
          ? "linear-gradient(135deg, rgba(255,255,255,0.075), rgba(255,255,255,0.025))"
          : "linear-gradient(135deg, rgba(14,10,26,0.075), rgba(14,10,26,0.025))",
        border: `1px solid ${dark ? "rgba(255,255,255,0.07)" : "rgba(14,10,26,0.07)"}`,
        ...style,
      }}
    >
      {src ? (
        <img
          src={src}
          alt={alt}
          loading={loading}
          decoding="async"
          style={{
            position: "absolute",
            inset: 0,
            width: "100%",
            height: "100%",
            objectFit: "cover",
          }}
        />
      ) : null}
      {children}
    </div>
  )
}
