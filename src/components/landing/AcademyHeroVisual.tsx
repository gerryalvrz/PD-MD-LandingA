"use client"

import { useEffect, useState, type ReactNode } from "react"
import { GlassEffect } from "@/components/ui/liquid-glass"
import {
  GLASS_CUBE_PALETTES,
  GlassCube,
  type GlassCubePalette,
} from "@/components/ui/glass-cube"

export type AcademyHeroVisualProps = {
  dark: boolean
  children?: ReactNode
}

const PALETTE_PICKS: { id: GlassCubePalette; name: string }[] = [
  { id: "fire", name: "Fuego" },
  { id: "blue", name: "Azul" },
  { id: "violet", name: "Violeta" },
  { id: "sunset", name: "Atardecer" },
  { id: "ocean", name: "Océano" },
  { id: "lavender", name: "Lavanda" },
  { id: "aurora", name: "Aurora" },
  { id: "ice", name: "Hielo" },
]

const PICKER_CSS = `
.academy-cube-scene { position: absolute; left: 0; right: 0; bottom: 0; height: clamp(468px, 68vh, 832px); overflow: hidden; -webkit-mask-image: linear-gradient(to bottom, transparent 0%, #000 16%, #000 100%); mask-image: linear-gradient(to bottom, transparent 0%, #000 16%, #000 100%); }
.academy-cube-picker { position: absolute; bottom: 16px; left: 50%; transform: translateX(-50%); padding: 6px 14px 6px 6px; border-radius: 999px; white-space: nowrap; font-family: var(--font-inter); font-size: 12px; font-weight: 500; z-index: 30; pointer-events: auto; }
.academy-cube-picker-content { display: flex; align-items: center; gap: 6px; }
.academy-cube-dot { width: 24px; height: 24px; padding: 0; border: 0; border-radius: 50%; cursor: pointer; transition: transform 0.15s ease; }
.academy-cube-dot:hover { transform: scale(1.12); }
.academy-cube-dot:focus-visible { outline: 2px solid currentColor; outline-offset: 2px; }
.academy-cube-name { min-width: 58px; padding-left: 4px; }
@media (max-width: 767px) { .academy-cube-scene { height: clamp(338px, 58vh, 520px); -webkit-mask-image: linear-gradient(to bottom, transparent 0%, #000 22%, #000 100%); mask-image: linear-gradient(to bottom, transparent 0%, #000 22%, #000 100%); } }
@media (max-width: 640px) { .academy-cube-picker { padding: 5px 10px 5px 5px; } .academy-cube-picker-content { gap: 5px; } .academy-cube-dot { width: 22px; height: 22px; } .academy-cube-name { display: none; } }
@media (prefers-reduced-motion: reduce) { .academy-cube-dot { transition: none; } }
`

function withAlpha(hex: string, alpha: number): string {
  const clean = hex.replace("#", "")
  const full = clean.length === 3 ? clean.replace(/./g, (c) => c + c) : clean
  const value = Number.parseInt(full.slice(0, 6), 16)
  if (!Number.isFinite(value)) return hex
  const r = (value >> 16) & 255
  const g = (value >> 8) & 255
  const b = value & 255
  return `rgba(${r}, ${g}, ${b}, ${alpha})`
}

/**
 * Replaceable visual layer for the Academy hero.
 *
 * The current provisional scene is the GlassCube background with its palette
 * bar and mouse drag. The previous Academy shader background remains available
 * in `HeroVisual` (`HeroBackground` / `LiquidGradientBackground`) for a future
 * swap.
 */
export function AcademyHeroVisual({ dark, children }: AcademyHeroVisualProps) {
  const [palette, setPalette] = useState<GlassCubePalette>("violet")
  const [canDrag, setCanDrag] = useState(false)

  useEffect(() => {
    const media = window.matchMedia("(hover: hover) and (pointer: fine)")
    const sync = () => setCanDrag(media.matches)
    sync()
    media.addEventListener("change", sync)
    return () => media.removeEventListener("change", sync)
  }, [])

  return (
    <div
      data-academy-hero-visual="layer"
      style={{
        position: "absolute",
        inset: 0,
        zIndex: 0,
        overflow: "hidden",
        backgroundColor: "transparent",
      }}
    >
      <style>{PICKER_CSS}</style>
      <div className="academy-cube-scene">
        <GlassCube
          palette={palette}
          theme={dark ? "dark" : "light"}
          interactive={canDrag}
          wheelZoom={false}
          className="h-full w-full"
          style={{
            position: "absolute",
            inset: 0,
            width: "100%",
            height: "100%",
            background: "transparent",
          }}
        />
      </div>

      <GlassEffect
        className="academy-cube-picker rounded-full"
        style={{
          background: dark ? "rgba(20,17,24,0.24)" : "rgba(255,255,255,0.28)",
          border: dark ? "1px solid rgba(255,255,255,0.16)" : "1px solid rgba(255,255,255,0.55)",
          boxShadow: dark ? "0 14px 36px rgba(0,0,0,0.28)" : "0 14px 36px rgba(30,28,48,0.14)",
          color: dark ? "rgba(255,255,255,0.86)" : "#23262f",
        }}
      >
        <div className="academy-cube-picker-content" role="group" aria-label="Colores del cubo">
          {PALETTE_PICKS.map(({ id, name }) => (
            <button
              key={id}
              type="button"
              className="academy-cube-dot"
              title={name}
              aria-label={name}
              aria-pressed={palette === id}
              onClick={() => setPalette(id)}
              style={{
                background: `linear-gradient(0deg, ${GLASS_CUBE_PALETTES[id].light
                  .map((color) => withAlpha(color, 0.68))
                  .join(", ")})`,
                boxShadow:
                  palette === id
                    ? `0 0 0 2px ${dark ? "#141118" : "#fff"}, 0 0 0 4px ${dark ? "#fff" : "#23262f"}`
                    : "inset 0 0 0 1px rgb(255 255 255 / 0.28)",
                transform: palette === id ? "scale(1.08)" : undefined,
              }}
            />
          ))}
          <span className="academy-cube-name" aria-live="polite">
            {PALETTE_PICKS.find(({ id }) => id === palette)?.name}
          </span>
        </div>
      </GlassEffect>

      {children}
    </div>
  )
}
