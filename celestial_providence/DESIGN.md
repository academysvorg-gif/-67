---
name: Celestial Providence
colors:
  surface: '#15121b'
  surface-dim: '#15121b'
  surface-bright: '#3c3742'
  surface-container-lowest: '#100c16'
  surface-container-low: '#1e1a23'
  surface-container: '#221e28'
  surface-container-high: '#2d2832'
  surface-container-highest: '#38333d'
  on-surface: '#e8dfed'
  on-surface-variant: '#cdc2d7'
  inverse-surface: '#e8dfed'
  inverse-on-surface: '#332e39'
  outline: '#968da0'
  outline-variant: '#4b4454'
  surface-tint: '#d6baff'
  primary: '#d6baff'
  on-primary: '#42008a'
  primary-container: '#aa74ff'
  on-primary-container: '#3a0079'
  inverse-primary: '#7830db'
  secondary: '#fff9ef'
  on-secondary: '#3a3000'
  secondary-container: '#ffdb3c'
  on-secondary-container: '#725f00'
  tertiary: '#ffb1c5'
  on-tertiary: '#650030'
  tertiary-container: '#ee5e90'
  on-tertiary-container: '#590029'
  error: '#ffb4ab'
  on-error: '#690005'
  error-container: '#93000a'
  on-error-container: '#ffdad6'
  primary-fixed: '#ecdcff'
  primary-fixed-dim: '#d6baff'
  on-primary-fixed: '#270057'
  on-primary-fixed-variant: '#5f00c0'
  secondary-fixed: '#ffe16d'
  secondary-fixed-dim: '#e9c400'
  on-secondary-fixed: '#221b00'
  on-secondary-fixed-variant: '#544600'
  tertiary-fixed: '#ffd9e1'
  tertiary-fixed-dim: '#ffb1c5'
  on-tertiary-fixed: '#3f001b'
  on-tertiary-fixed-variant: '#8c0a46'
  background: '#15121b'
  on-background: '#e8dfed'
  surface-variant: '#38333d'
typography:
  display-lg:
    fontFamily: syne
    fontSize: 48px
    fontWeight: '800'
    lineHeight: 56px
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: syne
    fontSize: 32px
    fontWeight: '700'
    lineHeight: 40px
  headline-lg-mobile:
    fontFamily: syne
    fontSize: 28px
    fontWeight: '700'
    lineHeight: 36px
  headline-md:
    fontFamily: syne
    fontSize: 24px
    fontWeight: '600'
    lineHeight: 32px
  title-lg:
    fontFamily: notoSans
    fontSize: 20px
    fontWeight: '600'
    lineHeight: 28px
  body-lg:
    fontFamily: notoSans
    fontSize: 18px
    fontWeight: '400'
    lineHeight: 28px
  body-md:
    fontFamily: notoSans
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 24px
  label-md:
    fontFamily: notoSans
    fontSize: 14px
    fontWeight: '500'
    lineHeight: 20px
    letterSpacing: 0.05em
  label-sm:
    fontFamily: notoSans
    fontSize: 12px
    fontWeight: '600'
    lineHeight: 16px
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  base: 8px
  container-margin-mobile: 16px
  container-margin-desktop: 32px
  gutter: 16px
  stack-sm: 8px
  stack-md: 16px
  stack-lg: 32px
---

## Brand & Style

The design system is crafted for a modern "Mutelu" experience—a spiritual journey that bridges ancient Thai wisdom with cosmic mystery. The brand personality is enigmatic yet accessible, evoke a sense of divine guidance and celestial wonder. 

The aesthetic is a sophisticated blend of **Glassmorphism** and **Modern Cosmic** design. It utilizes deep, infinite backgrounds to represent the universe, layered with translucent "astral" planes that house the content. Every interaction should feel like a ritual—smooth, intentional, and slightly ethereal. High-fidelity glass effects and glowing accents create a premium, mystical environment that moves away from traditional occult tropes toward a clean, tech-forward spiritualism.

## Colors

The palette is anchored in a **Deep Universe** theme. The background is a vertical linear gradient transitioning from the near-black of the void to a rich, spiritual purple.

- **Primary (Astral Purple):** Used for main interactions and spiritual focus points.
- **Secondary (Sacred Gold):** Reserved for highlights, lucky symbols, and premium "VIP" features, representing divine prosperity.
- **Tertiary (Lotus Pink):** Used in gradients and as a warm contrast for romantic or compassionate readings.
- **Quaternary (Ethereal Cyan):** Used for data visualizations, technical spiritual insights, and "clarity" indicators.

The interface relies on a "Glass" surface model where containers are semi-transparent, allowing the background gradient to shimmer through.

## Typography

Typography balances the expressive and the functional. **Syne** is used for headlines to provide an avant-garde, mystical character with its unique geometric proportions. **Noto Sans** handles the heavy lifting for body text and Thai script, ensuring maximum legibility across all reading-heavy features like horoscopes and destiny reports.

- **Headlines:** Use Syne for all display and H1-H3 levels. For Thai headlines, Noto Sans Bold is the fallback.
- **Body:** Noto Sans provides a clean, neutral canvas for complex spiritual information.
- **Gradients:** Large display type may occasionally use the Purple-to-Pink gradient to emphasize "Fate" or "Destiny" keywords.

## Layout & Spacing

The layout follows a **Fluid Grid** system with a generous 8px base unit. Given the mystical nature of the app, whitespace (or "void space") is used intentionally to prevent the UI from feeling cluttered and to let the background gradients breathe.

- **Mobile:** 4-column grid with 16px side margins.
- **Desktop/Tablet:** 12-column grid centered with a max-width of 1200px.
- **Vertical Rhythm:** Elements are grouped in sections with 32px or 48px spacing to create a sense of organized, unfolding discovery.

## Elevation & Depth

Depth is conveyed through **Glassmorphism** rather than traditional drop shadows. This design system treats the UI as a series of floating lenses.

1.  **Level 0 (Background):** The deep purple-black cosmic gradient.
2.  **Level 1 (Base Cards):** Semi-transparent surfaces (#ffffff at 10% opacity) with a 20px backdrop blur. They feature a 1px solid border (#9b59ff at 20% opacity).
3.  **Level 2 (Popovers/Modals):** Increased backdrop blur (40px) and a slightly brighter border (#ffd700 at 30% opacity) to denote importance.
4.  **Glows:** Primary elements do not cast shadows; they emit light. Use outer glows (drop-shadow with 0 spread and high blur) in the primary accent color to indicate active states or "charged" spiritual items.

## Shapes

The shape language is **Rounded**, using 8px (0.5rem) as the standard radius for cards and inputs. This softens the "technical" feel of the dark theme and makes the spiritual experience feel more welcoming and organic.

- **Standard Buttons:** Fully rounded (pill-shaped) to represent the cycle of karma and eternity.
- **Cards/Modules:** 16px (1rem) corner radius for a modern, friendly glass appearance.
- **Iconography:** Linear, thin-stroke icons (1.5pt) with circular motifs are preferred to align with astrological symbols.

## Components

### Buttons
- **Primary Action:** Gradient background (Purple to Pink), white text, and a soft purple outer glow. Pill-shaped.
- **Secondary Action:** Glass background with a thin Gold border. Text in Gold.
- **Tertiary:** Transparent background with Cyan text and a simple underline.

### Cards
- **Glass Cards:** The signature component. Use a 1px border-top and border-left with higher opacity to simulate a light source from the top-left (the "Celestial North").
- **Featured Cards:** Use a subtle animated "shimmer" effect across the glass surface.

### Inputs & Selects
- **Form Fields:** Darker glass containers (15% opacity) with bottom-only Gold borders for a premium, minimalist feel.
- **Checkboxes/Radios:** Use the Sacred Gold for checked states.

### Chips & Badges
- **Zodiac/Element Chips:** Tiny glass capsules with a small colored dot representing the element (Fire = Pink, Water = Cyan, etc.).

### Navigation
- **Bottom Bar:** A frosted glass bar that blurs the content behind it. Active icons should have a small "aura" glow underneath them.