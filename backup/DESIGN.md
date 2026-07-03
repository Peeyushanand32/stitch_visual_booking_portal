---
name: Vitality Healthcare System
colors:
  surface: '#f4fafd'
  surface-dim: '#d4dbdd'
  surface-bright: '#f4fafd'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#eef5f7'
  surface-container: '#e8eff1'
  surface-container-high: '#e2e9ec'
  surface-container-highest: '#dde4e6'
  on-surface: '#161d1f'
  on-surface-variant: '#3f4941'
  inverse-surface: '#2b3234'
  inverse-on-surface: '#ebf2f4'
  outline: '#6f7a70'
  outline-variant: '#bec9be'
  surface-tint: '#046d3f'
  primary: '#00502d'
  on-primary: '#ffffff'
  primary-container: '#006b3e'
  on-primary-container: '#91e9b0'
  inverse-primary: '#81d9a1'
  secondary: '#006e25'
  on-secondary: '#ffffff'
  secondary-container: '#80f98b'
  on-secondary-container: '#007327'
  tertiary: '#004290'
  on-tertiary: '#ffffff'
  tertiary-container: '#0059bc'
  on-tertiary-container: '#c4d6ff'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#9df5bc'
  primary-fixed-dim: '#81d9a1'
  on-primary-fixed: '#002110'
  on-primary-fixed-variant: '#00522e'
  secondary-fixed: '#83fc8e'
  secondary-fixed-dim: '#66df75'
  on-secondary-fixed: '#002106'
  on-secondary-fixed-variant: '#00531a'
  tertiary-fixed: '#d8e2ff'
  tertiary-fixed-dim: '#adc7ff'
  on-tertiary-fixed: '#001a41'
  on-tertiary-fixed-variant: '#004493'
  background: '#f4fafd'
  on-background: '#161d1f'
  surface-variant: '#dde4e6'
typography:
  headline-xl:
    fontFamily: Manrope
    fontSize: 40px
    fontWeight: '700'
    lineHeight: '1.2'
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: Manrope
    fontSize: 32px
    fontWeight: '700'
    lineHeight: '1.25'
  headline-lg-mobile:
    fontFamily: Manrope
    fontSize: 26px
    fontWeight: '700'
    lineHeight: '1.25'
  headline-md:
    fontFamily: Manrope
    fontSize: 24px
    fontWeight: '600'
    lineHeight: '1.3'
  body-lg:
    fontFamily: Work Sans
    fontSize: 18px
    fontWeight: '400'
    lineHeight: '1.6'
  body-md:
    fontFamily: Work Sans
    fontSize: 16px
    fontWeight: '400'
    lineHeight: '1.5'
  label-md:
    fontFamily: Work Sans
    fontSize: 14px
    fontWeight: '600'
    lineHeight: '1.4'
  label-sm:
    fontFamily: Work Sans
    fontSize: 12px
    fontWeight: '500'
    lineHeight: '1.4'
rounded:
  sm: 0.125rem
  DEFAULT: 0.25rem
  md: 0.375rem
  lg: 0.5rem
  xl: 0.75rem
  full: 9999px
spacing:
  container-max: 1200px
  gutter: 24px
  margin-desktop: 64px
  margin-mobile: 20px
  stack-sm: 8px
  stack-md: 16px
  stack-lg: 32px
  section-padding: 80px
---

## Brand & Style

This design system is built for a professional healthcare environment that emphasizes holistic wellness and clinical reliability. The brand personality is rooted in trust, growth, and clarity, aiming to provide a calming and organized experience for patients seeking medical guidance.

The visual style follows a **Corporate / Modern** aesthetic with a strong emphasis on clinical cleanliness. It uses a high-contrast information hierarchy to ensure medical information is easily digestible. The interface utilizes generous whitespace, sharp imagery, and a structured grid to convey a sense of institutional stability and medical precision. It avoids unnecessary decorative elements in favor of functional, high-legibility components that prioritize the patient's journey from information gathering to appointment booking.

## Colors

The palette is centered around a "Healthcare Green" that symbolizes growth, vitality, and safety. 

- **Primary Green (#006B3E):** Used for headers, brand-defining borders, and primary navigation elements. It establishes the clinical identity.
- **Secondary Green (#28A745):** A brighter, more energetic green used for success states, icons, and supporting brand accents.
- **Action Blue (#007BFF):** Reserved specifically for interactive elements like primary submission buttons to provide a clear functional contrast against the green branding.
- **Neutral Palette:** Utilizes a range of cool grays. The background is a crisp white (#FFFFFF) to maintain a sterile, medical feel, while text uses a deep charcoal (#2D3436) for maximum readability.

## Typography

The typography system balances modern approachability with professional utility. 

**Manrope** is used for headlines to provide a clean, geometric, and contemporary feel that looks trustworthy and organized. 
**Work Sans** is used for body copy and UI labels due to its exceptional legibility at small sizes and its straightforward, professional character.

For bilingual content (e.g., English and Hindi), the line height is increased by 10% to accommodate the different heights of scripts and ensure that multi-language form labels do not feel cramped.

## Layout & Spacing

The design system employs a **Fixed Grid** model for desktop to ensure content remains readable and focused, transitioning to a fluid model for mobile devices.

- **Desktop:** A 12-column grid with a 1200px max-width. Large 80px vertical padding between sections creates a clear visual break between different medical services and information blocks.
- **Mobile:** A single-column layout with 20px side margins. Elements that appear in grids on desktop (like facility cards) stack vertically or transition into a horizontal scroll.
- **Rhythm:** An 8px base unit governs all spacing. Form elements and buttons use 'stack-md' (16px) for internal vertical spacing to ensure they remain touch-friendly and accessible.

## Elevation & Depth

This design system prioritizes a "flat-plus" aesthetic, using subtle depth to indicate interactivity without sacrificing the clean, clinical look.

- **Tonal Layers:** The primary method of separation is the use of subtle background fills (Light Gray #F8F9FA) to define different sections of a page.
- **Low-Contrast Outlines:** Instead of heavy shadows, components like cards and input fields use 1px solid borders (#E9ECEF).
- **Interactive Elevation:** Shadows are reserved for "hover" states and floating elements (like a WhatsApp contact button). These shadows should be extremely diffused (Blur: 15px, Opacity: 8%, Color: Neutral Dark) to avoid a "heavy" or "cluttered" interface.
- **Brand Accents:** Vertical green accents (2-4px wide) are used on the left side of cards and section headers to provide structural depth and brand reinforcement.

## Shapes

The shape language is **Soft** and professional. 

A corner radius of 4px (`0.25rem`) is applied to standard inputs and buttons to provide a modern feel that is more approachable than sharp corners but more serious than highly rounded ones. Larger components like "Facility Cards" or "Feature Blocks" use a 12px (`0.75rem`) radius to soften the overall visual impact of the grid. Images should follow the container's roundedness to maintain a cohesive look.

## Components

### Buttons
- **Primary Action:** Solid #007BFF (Blue) with white text. Used for "Submit" or "Book Now."
- **Secondary Action:** Ghost style with #006B3E border and text. Used for "Learn More" or "Download."
- **Size:** Minimum height of 48px for mobile accessibility.

### Cards (Facilities & Features)
- **Container:** White background, 1px light gray border, 12px corner radius.
- **Accent:** A 4px solid green border on the left side of feature cards to denote importance.
- **Imagery:** Aspect ratio of 1:1 for facility thumbnails to maintain a consistent grid rhythm.

### Input Fields
- **Style:** 1px #CED4DA border with a 4px radius. 
- **Labels:** Use "Label-md" typography. For bilingual labels, place the secondary language in parentheses with a slightly lighter weight or color.
- **Focus State:** 2px solid green (#28A745) border with no outer glow.

### Lists & Navigation
- **Navigation:** Horizontal on desktop, clear typography with a green underline for the active state.
- **Lists:** Bulleted lists in medical descriptions should use custom checkmark icons in #28A745 instead of standard dots to reinforce the healthcare theme.

### Contact & Support
- **Floating Action Button:** A circular green button in the bottom-right corner for immediate WhatsApp or Phone support, utilizing a soft ambient shadow for visibility.