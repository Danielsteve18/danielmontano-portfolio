# Portfolio - Daniel Montaño

## Intro Section Logic (Scroll Triggered)

The portfolio features a high-performance scroll experience driven by **GSAP** and **ScrollTrigger**.

### 🛠️ Technical Implementation

- **Section Controller**: A wrapper component (`SectionController.tsx`) manages the visibility of the primary sections. It uses `autoAlpha: 0` to fade out components based on the scroll progress of the `documentElement`.
- **Scroll Timing**: 
  - **PC/Mobile Fade**: Starts immediately at `top top` and completes at `125vh` (25% of the initial scroll area).
  - **AutoAlpha**: Automatically handles `opacity` and `visibility`, ensuring that hidden elements do not block pointer events.
- **Laptop Animation**: A background `Canvas` (`LaptopScroll.tsx`) runs a sequence of 49 frames. It is prioritized with `z-index: 100` to create an immersive overlap effect.
- **Responsive Handling**:
  - `IntroSection.tsx` is limited to desktop view via `hidden md:flex`.
  - `IntroSectionMobile.tsx` handles smaller devices via `flex md:hidden`.
  - Both are synchronized under the same controller for consistent behavior.

### 🚀 Optimization
- **Hydration**: Uses `suppressHydrationWarning` on `html` and `body` to handle browser-extension-injected attributes during SSR.
- **Performance**: Optimized `ScrollTrigger` cleanup to prevent memory leaks and animation conflicts between components.
