# Luksusowy Portfolio UX & E-commerce — Design Specification

This document details the color palette, typography, layout, and visual styles for the **Atelier Prestige** project ("Luksusowy Portfolio UX & E-commerce"). It bridges the gap between the precision of E-commerce and the warm hospitality of luxury travel. The brand personality is **Luxurious, Professional, and Analytical**.

---

## 🎨 Color Palette

The design system utilizes a sophisticated light theme with deep corporate navy accents, noble golds, and soft editorial off-whites.

### Brand & Interactive Colors

| Token Name | Hex Code | Role & Usage |
| :--- | :--- | :--- |
| **Primary** | `#011f48` | Deep Navy: Used for all major headings, primary text, and primary interactive states. |
| **Primary Container** | `#1c355e` | Deep Navy (Custom/Override): Container backgrounds and branded highlights. |
| **Secondary** (Accent) | `#7a591a` | Noble Gold: Reserved for highlighting success metrics, delicate dividers, and secondary actions. |
| **Secondary Container** | `#fed086` | Soft Gold Container background. |
| **Tertiary** | `#1e2122` | Deep Charcoal: A softer neutral for body text to reduce eye strain. |
| **Tertiary Container** | `#333637` | Dark Grey Container background. |

### Surface & Neutral Tones

| Token Name | Hex Code | Role & Usage |
| :--- | :--- | :--- |
| **Surface (Base)** | `#fcf9f8` | Warm Off-White: The main background canvas, softer than pure white. |
| **Surface Dim** | `#dcd9d9` | Darker surface tone for footer grounding. |
| **Surface Bright** | `#fcf9f8` | Clean surface highlights. |
| **Surface Container Lowest** | `#ffffff` | Pure White: Used for elevated cards and floaters. |
| **Surface Container Low** | `#f6f3f2` | Low-contrast containment. |
| **Surface Container** | `#f0eded` | Standard containment background. |
| **Surface Container High** | `#eae7e7` | High-contrast containment background. |
| **Surface Container Highest**| `#e4e2e1` | Highest-contrast containment background. |
| **Surface Variant** | `#e4e2e1` | Alternate surface styling. |
| **Background** | `#fcf9f8` | Main page background. |

### Outlines & Borders

| Token Name | Hex Code | Usage |
| :--- | :--- | :--- |
| **Outline** | `#74777f` | Standard separator outline. |
| **Outline Variant** | `#c4c6d0` | Soft, low-contrast border line. |

### Extended Fixed Tones

- **Primary Fixed**: `#d7e2ff`
- **Primary Fixed Dim**: `#afc7f8`
- **On Primary Fixed**: `#001b3f`
- **On Primary Fixed Variant**: `#2f4771`
- **Secondary Fixed**: `#ffdeab`
- **Secondary Fixed Dim**: `#ecc077`
- **On Secondary Fixed**: `#281900`
- **On Secondary Fixed Variant**: `#5f4102`
- **Tertiary Fixed**: `#e1e3e4`
- **Tertiary Fixed Dim**: `#c5c7c8`
- **On Tertiary Fixed**: `#191c1d`
- **On Tertiary Fixed Variant**: `#454748`

---

## 🔤 Typography

The typographic hierarchy follows a **"Classic meets Modern"** approach. **Playfair Display** provides an editorial, high-fashion narrative voice for headings. **Plus Jakarta Sans** provides a contemporary, highly readable foundation for technical content and data analysis.

### Typography Hierarchy

| Style Name | Font Family | Size | Weight | Line Height | Letter Spacing | Usage |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **display-lg** | Playfair Display | `64px` | Bold (`700`) | `1.1` | `-0.02em` | Page titles & hero headers. |
| **display-lg-mobile** | Playfair Display | `40px` | Bold (`700`) | `1.2` | — | Hero headers on mobile devices. |
| **headline-md** | Playfair Display | `48px` | Semi-Bold (`600`) | `1.2` | — | Main section headers. |
| **headline-sm** | Playfair Display | `32px` | Semi-Bold (`600`) | `1.3` | — | Subsection headers. |
| **stats-number** | Playfair Display | `56px` | Bold (`700`) | `1.0` | — | Metrics, stats numbers in highlights. |
| **body-lg** | Plus Jakarta Sans | `18px` | Regular (`400`) | `1.6` | — | Long-form case studies, descriptions. |
| **body-md** | Plus Jakarta Sans | `16px` | Regular (`400`) | `1.6` | — | Default body copy, specifications. |
| **label-caps** | Plus Jakarta Sans | `12px` | Bold (`700`) | `1.0` | `0.1em` | Overlines, category labels. |

---

## 📐 Layout & Spacing

- **Desktop Grid:** 12-column fixed grid, centered, 1280px max width.
- **Section Spacing (Desktop):** 120px gap.
- **Section Spacing (Mobile):** 64px gap, 20px side margins.
- **Gutter:** 24px.
- **Bento Grid Gap:** 16px.

### Key Layout Patterns
1. **Editorial Flow:** Centered, narrow-measure text columns for storytelling and deep-dive reading.
2. **Bento Grid:** For "Problem/Results" and "Tech Stack" sections. Each card has a uniform corner radius and 32px internal padding.

---

## 🖼️ Elevation, Depth & Shapes

- **Tonal Layering:** Avoid heavy drop shadows. Stack surface containers (e.g. `Surface Container Lowest` over `Surface Container Low`) to create visual hierarchy.
- **Shadows:** Use a highly diffused Navy-tinted shadow for interactive cards:
  `box-shadow: 0px 10px 40px rgba(28, 53, 94, 0.06);` (never pure black).
- **Glassmorphism:** Navigation bars and floating cards use a blur effect:
  `background: rgba(255, 255, 255, 0.7);`
  `backdrop-filter: blur(12px);`
- **Shapes & Border Radius:**
  - **Inputs & Buttons:** `8px` (`ROUND_EIGHT` / `0.5rem`).
  - **Bento Cells & Project Thumbnails:** `24px` (`rounded-xl` / `1.5rem`) for a softer, organic look.

---

## 🧩 Component Styles

- **Buttons:**
  - *Primary:* Deep Navy (`#011f48`) background, White text, 8px radius. Subtle lift on hover.
  - *Secondary:* Transparent background, Noble Gold (`#7a591a`) 1px border, Noble Gold text.
- **Bento Cards:** Light grey border (`1px`, `#E5E7EB`) or subtle glass effect. Consistent internal padding (32px).
- **Chips/Badges:** Pill shape (`100px` radius). Light navy tint background (`rgba(28, 53, 94, 0.05)`) with Navy text, using `label-caps` typography.
- **Inputs:** Underlined or softly boxed. Focus states transition the border color to Noble Gold.
- **Project Cards:** Full/half width images with `rounded-xl` radius. Titles in elegant Playfair Display. Subtle zoom transition on image hover.
