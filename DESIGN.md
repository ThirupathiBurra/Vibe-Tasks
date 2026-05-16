---
name: Vibe Tasks
colors:
  surface: '#131313'
  surface-dim: '#131313'
  surface-bright: '#393939'
  surface-container-lowest: '#0e0e0e'
  surface-container-low: '#1c1b1b'
  surface-container: '#20201f'
  surface-container-high: '#2a2a2a'
  surface-container-highest: '#353535'
  on-surface: '#e5e2e1'
  on-surface-variant: '#c7c5cc'
  inverse-surface: '#e5e2e1'
  inverse-on-surface: '#313030'
  outline: '#919096'
  outline-variant: '#46464c'
  surface-tint: '#c5c5d8'
  primary: '#ffffff'
  on-primary: '#2e2f3e'
  primary-container: '#e1e1f5'
  on-primary-container: '#626374'
  inverse-primary: '#5c5d6e'
  secondary: '#c8c6c6'
  on-secondary: '#303030'
  secondary-container: '#474747'
  on-secondary-container: '#b6b5b4'
  tertiary: '#ffffff'
  on-tertiary: '#392f1a'
  tertiary-container: '#f1e1c2'
  on-tertiary-container: '#6f634a'
  error: '#ffb4ab'
  on-error: '#690005'
  error-container: '#93000a'
  on-error-container: '#ffdad6'
  primary-fixed: '#e1e1f5'
  primary-fixed-dim: '#c5c5d8'
  on-primary-fixed: '#191b29'
  on-primary-fixed-variant: '#444655'
  secondary-fixed: '#e4e2e1'
  secondary-fixed-dim: '#c8c6c6'
  on-secondary-fixed: '#1b1c1c'
  on-secondary-fixed-variant: '#474747'
  tertiary-fixed: '#f1e1c2'
  tertiary-fixed-dim: '#d5c5a7'
  on-tertiary-fixed: '#231a08'
  on-tertiary-fixed-variant: '#50462f'
  background: '#131313'
  on-background: '#e5e2e1'
  surface-variant: '#353535'
typography:
  headline-xl:
    fontFamily: Geist
    fontSize: 48px
    fontWeight: '600'
    lineHeight: '1.1'
    letterSpacing: -0.04em
  headline-lg:
    fontFamily: Geist
    fontSize: 32px
    fontWeight: '500'
    lineHeight: '1.2'
    letterSpacing: -0.02em
  headline-lg-mobile:
    fontFamily: Geist
    fontSize: 24px
    fontWeight: '500'
    lineHeight: '1.2'
    letterSpacing: -0.02em
  body-lg:
    fontFamily: Geist
    fontSize: 18px
    fontWeight: '400'
    lineHeight: '1.6'
    letterSpacing: 0em
  body-md:
    fontFamily: Geist
    fontSize: 16px
    fontWeight: '400'
    lineHeight: '1.6'
    letterSpacing: 0em
  label-md:
    fontFamily: Geist
    fontSize: 14px
    fontWeight: '500'
    lineHeight: '1.4'
    letterSpacing: 0.05em
  label-sm:
    fontFamily: Geist
    fontSize: 12px
    fontWeight: '500'
    lineHeight: '1.4'
    letterSpacing: 0.02em
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  base: 8px
  xs: 4px
  sm: 12px
  md: 24px
  lg: 48px
  xl: 80px
  gutter: 24px
  margin-mobile: 16px
  margin-desktop: 64px
---

## Brand & Style
The design system is centered on a "Digital Zen" philosophy, blending high-end Minimalism with a refined Glassmorphic aesthetic. Targeted at creative professionals and focused deep-workers, the UI aims to reduce cognitive load through expansive whitespace (negative space) and ethereal depth. 

The emotional response should be one of calm productivity. By utilizing frosted glass surfaces and subtle light-emissive glows, the interface feels less like a rigid tool and more like a fluid, breathing environment. Every interaction is designed to feel light, airy, and unobtrusive, allowing the user's tasks to take center stage against a sophisticated, dark backdrop.

## Colors
This design system utilizes a high-contrast dark mode palette to emphasize depth and transparency. 

- **Primary (Lavender):** Used sparingly for active states, primary actions, and branding accents. It serves as the "source of light" within the UI.
- **Secondary (Deep Charcoal):** The foundation for surface containers and elevated glass panels.
- **Neutral (Ink):** The base background color of the application, providing a deep void that allows glass effects to pop.
- **Surface Treatment:** All primary containers use a semi-transparent version of the secondary color with a heavy background blur (`backdrop-filter: blur(20px)`) to achieve the glass effect.

## Typography
The typography relies on **Geist** for its technical precision and modern, architectural feel. The hierarchy is established through significant size differentials rather than heavy weights. 

Headlines should be set with tight letter-spacing to feel "locked" and intentional. Body text prioritizes readability with generous line-heights. Labels use increased tracking (letter-spacing) to maintain clarity against semi-transparent backgrounds. All type should be rendered with high-contrast (pure white or Lavender) to ensure legibility over blurred glass layers.

## Layout & Spacing
The layout follows a fluid-to-fixed model. On desktop, content is housed in a centered 12-column grid with a max-width of 1440px. On mobile, it transitions to a single-column flow with 16px side margins.

Spacing is intentionally "loose" to evoke a sense of airiness. Large sections should be separated by `xl` spacing (80px), while internal component padding should never feel cramped. Elements within a task card should use `md` (24px) padding to allow the glass background to be appreciated.

## Elevation & Depth
Depth is not communicated via traditional shadows, but through **translucency and refraction**. 

1.  **Level 0 (Base):** Deep Charcoal (#1A1A1A) solid background.
2.  **Level 1 (Cards/Panels):** Secondary color (#333333) at 40% opacity with 20px backdrop blur. A 1px border at 10% white opacity creates a "rim light" effect.
3.  **Level 2 (Popovers/Modals):** Secondary color at 60% opacity with 40px backdrop blur. These elements receive a subtle Lavender glow (`box-shadow: 0 0 30px rgba(230, 230, 250, 0.1)`).

Avoid drop shadows that cast "darkness"; instead, use "inner glows" and border highlights to simulate glass edges catching light.

## Shapes
The shape language is sophisticated and organic. Standard components use a 0.5rem (8px) radius, but larger containers and glass panels should utilize `rounded-xl` (1.5rem/24px) to soften the industrial feel of the charcoal palette. This "Rounded" approach ensures that even with high-contrast borders, the UI feels approachable and soft.

## Components
- **Buttons:** Primary buttons are solid Lavender (#E6E6FA) with Charcoal text. Secondary buttons are glass-morphic with a Lavender border. All buttons have a 0.2s transition; on hover, they emit a subtle Lavender outer glow.
- **Task Cards:** Transparent panels with a 1px white-alpha border. On hover, the border opacity increases, and the background blur deepens.
- **Input Fields:** Minimalist underlines or fully transparent wells with a bottom-only border. Focus state triggers a Lavender glow along the bottom edge.
- **Chips/Tags:** Pill-shaped, semi-transparent Lavender with 12px horizontal padding.
- **Checkboxes:** Custom circular rings. When checked, they fill with a Lavender gradient and "pulse" once with a soft glow.
- **Progress Blurs:** Instead of solid progress bars, use a "glow-line"—a thin Lavender line with a soft blur trailing behind it to indicate completion percentage.
