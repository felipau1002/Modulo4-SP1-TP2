---
name: Lumière Gastronomique
colors:
  surface: '#141313'
  surface-dim: '#141313'
  surface-bright: '#3a3939'
  surface-container-lowest: '#0e0e0e'
  surface-container-low: '#1c1b1b'
  surface-container: '#201f1f'
  surface-container-high: '#2b2a2a'
  surface-container-highest: '#353434'
  on-surface: '#e5e2e1'
  on-surface-variant: '#c4c7c7'
  inverse-surface: '#e5e2e1'
  inverse-on-surface: '#313030'
  outline: '#8e9192'
  outline-variant: '#444748'
  surface-tint: '#c8c6c5'
  primary: '#c8c6c5'
  on-primary: '#313030'
  primary-container: '#1a1a1a'
  on-primary-container: '#848282'
  inverse-primary: '#5f5e5e'
  secondary: '#d2c4b2'
  on-secondary: '#372f22'
  secondary-container: '#51483a'
  on-secondary-container: '#c4b6a5'
  tertiary: '#e9c176'
  on-tertiary: '#412d00'
  tertiary-container: '#251800'
  on-tertiary-container: '#a07e3a'
  error: '#ffb4ab'
  on-error: '#690005'
  error-container: '#93000a'
  on-error-container: '#ffdad6'
  primary-fixed: '#e5e2e1'
  primary-fixed-dim: '#c8c6c5'
  on-primary-fixed: '#1c1b1b'
  on-primary-fixed-variant: '#474746'
  secondary-fixed: '#efe0cd'
  secondary-fixed-dim: '#d2c4b2'
  on-secondary-fixed: '#221a0f'
  on-secondary-fixed-variant: '#4f4538'
  tertiary-fixed: '#ffdea5'
  tertiary-fixed-dim: '#e9c176'
  on-tertiary-fixed: '#261900'
  on-tertiary-fixed-variant: '#5d4201'
  background: '#141313'
  on-background: '#e5e2e1'
  surface-variant: '#353434'
typography:
  display-lg:
    fontFamily: Playfair Display
    fontSize: 64px
    fontWeight: '700'
    lineHeight: '1.1'
    letterSpacing: -0.02em
  display-lg-mobile:
    fontFamily: Playfair Display
    fontSize: 40px
    fontWeight: '700'
    lineHeight: '1.2'
    letterSpacing: -0.01em
  headline-md:
    fontFamily: Playfair Display
    fontSize: 32px
    fontWeight: '600'
    lineHeight: '1.3'
  headline-sm:
    fontFamily: Playfair Display
    fontSize: 24px
    fontWeight: '500'
    lineHeight: '1.4'
  body-lg:
    fontFamily: Montserrat
    fontSize: 18px
    fontWeight: '400'
    lineHeight: '1.6'
    letterSpacing: 0.01em
  body-md:
    fontFamily: Montserrat
    fontSize: 16px
    fontWeight: '400'
    lineHeight: '1.6'
  label-caps:
    fontFamily: Montserrat
    fontSize: 12px
    fontWeight: '600'
    lineHeight: '1.0'
    letterSpacing: 0.2em
rounded:
  sm: 0.125rem
  DEFAULT: 0.25rem
  md: 0.375rem
  lg: 0.5rem
  xl: 0.75rem
  full: 9999px
spacing:
  unit: 8px
  container-max: 1200px
  gutter: 32px
  margin-desktop: 80px
  margin-mobile: 24px
  section-gap: 160px
---

## Brand & Style

The design system is centered on the concept of "Atmospheric Luxury." It targets a discerning clientele seeking an elevated culinary experience. The visual language blends **Minimalism** with **Glassmorphism**, emphasizing high-quality imagery and editorial-style layouts. 

The emotional response should be one of calm, exclusivity, and impeccable taste. To achieve this, the design system utilizes generous whitespace (negative space), restrained color application, and a sophisticated layering of translucent surfaces that mimic the play of light in a fine-dining environment.

## Colors

This design system uses a dark-themed palette to evoke a nighttime, intimate restaurant ambiance.

- **Deep Charcoal (#1A1A1A):** The foundational "Ink" color. Used for all primary backgrounds to provide a canvas for light and gold.
- **Soft Champagne (#F5E6D3):** The primary content color. Used for body text and secondary icons to ensure high legibility without the harshness of pure white.
- **Muted Gold (#C5A059):** The "Flame" color. Reserved for calls to action, active states, and decorative flourishes. It should be used sparingly to maintain its impact.
- **Pure White (#FFFFFF):** Used exclusively for high-contrast highlights, large headlines, and the brightest elements within glassmorphism layers.

## Typography

The typography strategy relies on the contrast between the classic, high-contrast strokes of **Playfair Display** and the geometric, modern clarity of **Montserrat**.

- **Headlines:** Use Playfair Display for all headings. For display text, use tight letter spacing to create a customized, editorial look.
- **Body:** Use Montserrat for all functional text, menus, and descriptions. Increased line height (1.6) is essential to maintain the "breathable" feel of the brand.
- **Labels:** Use `label-caps` for overlines, categories, and small navigational elements to add a touch of formal structure.

## Layout & Spacing

This design system employs a **Fixed Grid** philosophy on desktop to maintain a cinematic, centered composition. On mobile, it transitions to a fluid model with increased vertical padding.

- **The "Breathe" Rule:** Use the `section-gap` (160px) between major content blocks. Information density should be kept low to emphasize the luxury of space.
- **Alignment:** Headlines should often be center-aligned for landing pages, while menu items and lists should follow a structured left-aligned grid.
- **Desktop:** 12-column grid with wide 32px gutters.
- **Mobile:** Single column with significant top/bottom padding to ensure the UI never feels crowded.

## Elevation & Depth

Depth is communicated through **Glassmorphism** and subtle, multi-layered shadows rather than traditional elevation levels.

- **Background Surfaces:** The base layer is always Deep Charcoal.
- **Glass Layers:** Navigation bars and floating menus use a 12px backdrop blur with a 10% white tint and a 1px border (Soft Champagne at 15% opacity).
- **Refined Shadows:** Cards and buttons use an ambient shadow: `0 20px 40px rgba(0,0,0,0.4)`. The shadow should feel heavy but soft, suggesting the item is floating just above the surface.

## Shapes

The shape language is **Soft** and architectural. While luxury often uses sharp corners, this system uses subtle rounding to feel more modern and inviting.

- **Standard Elements:** Buttons and small input fields use a 0.25rem radius.
- **Featured Cards:** Large image containers or promotional cards use `rounded-lg` (0.5rem) to soften the overall visual impact.
- **Circular Elements:** Avatars or decorative icons may be fully rounded, but primary UI components should stick to the rectangular grid.

## Components

### Buttons
- **Primary:** Muted Gold background with Deep Charcoal text. No border. Soft rounding (4px).
- **Secondary/Ghost:** 1px Soft Champagne border with Soft Champagne text. 
- **Hover State:** Buttons should slightly scale (1.02) and increase shadow depth.

### Glass Navbar
- Sticky position with a 15px backdrop-blur. 
- Bottom border of 1px in Soft Champagne at 10% opacity. 
- Links in `label-caps` typography.

### Refined Cards
- Background: Deep Charcoal, slightly lighter than the main page (approx #222222).
- Subtle 1px border on the top and left to simulate a light source.
- Content should be padded by at least 32px.

### Input Fields
- Underline style preferred over boxed inputs. 
- A 1px Soft Champagne line that turns Muted Gold on focus.
- Placeholder text in Soft Champagne at 50% opacity.

### Menu Lists
- Use generous vertical spacing between items. 
- Item names in Playfair Display (Headline-sm) with prices in Montserrat (Body-md) using Muted Gold.