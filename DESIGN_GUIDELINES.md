# Oblivity Design Guidelines

> **Core Identity:** *Precision. Impact. Clarity.*  
> Visual standards for Oblivity presentations, web interfaces, and brand materials with an emphasis on minimalist, high-end editorial aesthetics.

---

## 1. Typography Architecture

The Oblivity design language pairs **Switzer** (a contemporary neo-grotesque display typeface) with **Geist** (a precise, modernist sans-serif) to convey cutting-edge precision and technical sophistication.

> **Weight Rule for Elegance:** Use predominantly **Thin (100–200)**, **Light (300)**, and **Regular (400)** font weights. Avoid heavy, bulky styles (`font-bold` / `font-extrabold`), especially for smaller UI text and secondary copy.

- **Big Titles & Hero Headings:** **Switzer** (`font-display`, Weights: 300 Light / 400 Regular)
- **Subtitles, Body & UI Text:** **Geist** (`font-sans`, Weights: 200 Thin / 300 Light / 400 Regular)
- **Metadata, Counters & Keyboard Shortcuts:** **Geist Mono** (`font-mono`, Weights: 300 Light / 400 Regular)

---

### Type Hierarchy & Scales

| Element | Font Family | Size (Mobile / Desktop) | Weight | Tracking & Leading |
| :--- | :--- | :--- | :--- | :--- |
| **Hero Title (H1)** | Switzer (`font-display`) | `text-4xl` / `text-6xl` | Light (300) / Regular (400) | `tracking-tight leading-none` |
| **Slide Title (H2)** | Switzer (`font-display`) | `text-3xl` / `text-5xl` | Light (300) / Regular (400) | `tracking-tight leading-tight` |
| **Section Title (H3)** | Switzer (`font-display`) | `text-xl` / `text-2xl` | Light (300) / Regular (400) | `tracking-normal` |
| **Hero Subtitle** | Geist (`font-sans`) | `text-xl` / `text-2xl` | Light (300) | `leading-relaxed text-gray-300` |
| **Slide Subtitle** | Geist (`font-sans`) | `text-base` / `text-lg` | Light (300) | `leading-relaxed text-gray-400` |
| **Body & Lead Text** | Geist (`font-sans`) | `text-base` / `text-xl` | Light (300) / Regular (400) | `leading-relaxed text-gray-200` |
| **Card Descriptions** | Geist (`font-sans`) | `text-sm` (14px) | Light (300) | `leading-relaxed text-gray-300` |
| **Pill / Badge Tags** | Geist (`font-sans`) | `text-xs` (12px) | Regular (400) | `uppercase tracking-widest text-brand-bright` |
| **Metric Value** | Switzer (`font-display`) | `text-3xl` / `text-4xl` | Light (300) / Regular (400) | `tracking-tight text-brand` |
| **Metric Label** | Geist (`font-sans`) | `text-xs` / `text-sm` | Light (300) | `text-gray-400` |
| **Slide Counter** | Geist Mono (`font-mono`) | `text-xs` (12px) | Light (300) / Regular (400) | `text-gray-300` |
| **Keyboard Hints** | Geist Mono (`font-mono`) | `text-[10px]` (10px) | Light (300) | `bg-white/10 text-gray-300` |

---

## 2. Brand Color Palette

| Token | Hex / Value | Role & Usage |
| :--- | :--- | :--- |
| **`brand`** | `#FA142F` | Primary brand crimson. Used for active indicators, primary buttons, accents. |
| **`brand-bright`** | `#FF334B` | Highlight crimson. Used for badge borders, hover states, glows. |
| **`brand-dark`** | `#B50B1D` | Deep crimson for subtle background gradients and shadows. |
| **`brand-subtle`** | `rgba(250, 20, 47, 0.12)` | Tinted pill backgrounds, glass overlays. |
| **`brand-glow`** | `rgba(250, 20, 47, 0.35)` | Halo drop shadows and ambient lighting. |
| **`dark-canvas`** | `#0E1117` | Root background tone. |
| **`dark-surface1`** | `#161922` | Primary card panels, modal surfaces. |
| **`dark-surface2`** | `#1F2330` | Active/elevated card states, docked HUD controls. |

---

## 3. Brand Assets & Logo Guidelines

- **Top-Left Header:** `logo-icon-mark-red.png` (`h-7`) + `logo-wordmark-white.png` (`h-5`).
- **Hero & Intro Screens:** `logo-combo-red-gray.png` or `logo-combo-red.png`.

---

## 4. UI, Motion & Interaction Principles

1. **Vertical Presentation Flow:**
   - **Slide Transitions:** Vertical descent (`y: +50%` enter, `y: -50%` exit).
   - **Motion Easing:** Snappy cubic-bezier curves (`[0.16, 1, 0.3, 1]`) with 350ms–450ms durations and micro-blur/scale (0.96 -> 1.0).
2. **Multi-Modal Controls:**
   - **Scroll / Wheel:** Throttled mouse wheel & trackpad scroll for smooth vertical navigation.
   - **Keyboard Shortcuts:** `↓` / `↑` / `Space` / `PageDown` / `PageUp` / `O` (Overview) / `F` (Fullscreen).
   - **Touch Gestures:** Vertical swipe up to advance, swipe down to step back.
3. **Right Rail Progress:**
   - Slim vertical progress bar along the right edge (`fixed right-0 top-0 bottom-0 w-1`) that fills downward as the presentation advances.
