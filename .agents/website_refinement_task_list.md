# Website Refinement & "Unslop" Roadmap

**Objective:** Refine and streamline the agency website while preserving its existing aesthetic and keeping the overall footprint lightweight. Every addition should be evaluated through an "unslop" lens—prioritizing clarity, intentional motion, and zero unnecessary bloat.

---

## Phase 1: Core Landing Page (Sequential Rollout)

### 1. Navigation Bar (Navbar)
- [ ] **Structure & Links:** Add anchor/route links for:
  - About Me
  - My Work
  - My Process
  - Projects
- [ ] **Branding Placement:** Position the agency logo in the **top-right corner**.
- [ ] **Mobile Responsiveness:** Implement a lightweight, mobile-friendly navigation pattern (e.g., slide-out drawer or minimal full-screen overlay) that keeps the top-right logo accessible and balanced.
- [ ] **Unslop Check:** Ensure minimal DOM depth, clean hover states, and no heavy JS dependencies for the mobile toggle.

### 2. Hero Section
- [ ] **Layout & Copy:** Keep the design modern, simple, and direct with a clear value proposition and a prominent primary CTA.
- [ ] **Motion & Scroll Effects:**
  - Implement **CSS Scroll-Driven Animations** where supported for lightweight, main-thread-free effects.
  - Integrate **GSAP + ScrollTrigger** for entrance choreography and scroll-linked transitions.
- [ ] **Unslop Check:** Verify animations respect `prefers-reduced-motion`, run at 60fps, and don't delay First Contentful Paint (FCP).

### 3. About Me (Vision & Mission)
- [ ] **Layout:** Position content strictly on the **right half of the screen** on desktop (gracefully stacking on mobile).
- [ ] **Content Structure:**
  - **Vision:** 1 concise paragraph.
  - **Mission:** 1 concise paragraph.
- [ ] **Typography:** Style the text in **BOLD, UPPERCASE** letters while maintaining high readability (adjust line-height and letter-spacing accordingly).

### 4. Work Methodology & Formats (Interactive FAQ)
- [ ] **Component Build:** Create a clean, interactive FAQ accordion component.
- [ ] **Core Topics to Cover:**
  - Payments (milestones, retainers, billing terms)
  - Delivery (handoff process, repositories, documentation)
  - Timelines (sprints, typical project durations, communication cadence)
- [ ] **Interaction:** Add smooth open/close transitions and ensure full keyboard/ARIA accessibility.

### 5. Projects Section & Project Modal
- [ ] **Grid / Showcase:** Display individual featured items or a **set of 4 project cards** with subtle hover/scroll animations.
- [ ] **Navigation CTA:** Include a **"View All"** or **"Portfolio"** button linking to the full portfolio page.
- [ ] **Interactive Project Modal:**
  - Triggered by clicking any project card.
  - Sized to cover **80% of the viewport** (with a clean backdrop blur/dim and easy close via `Esc` or outside click).
  - **Modal Contents:**
    - Video clip (autoplay/muted/looped or playable) or high-res image of the project.
    - Brief description of the work done and the specific problem solved.
    - Short list/tags of the technologies used.

---

## Phase 2: Secondary Pages

### 6. Portfolio Page
- [ ] Expand the landing page showcase into a filterable or categorized full archive of projects.
- [ ] Reuse the 80% viewport modal component (or dedicated case study view) for consistency.

### 7. Blog Page
- [ ] Design a lightweight, readable article index and post template.
- [ ] Ensure fast loading times and clean typography aligned with the agency's aesthetic.

### 8. AI Integrations for Workflow Page
- [ ] Outline agency capabilities for integrating AI into client workflows (automation, custom agents, internal tooling).
- [ ] Include concrete use cases or interactive demos if applicable, keeping the layout focused and free of buzzword bloat.

---

## Phase 3: "Unslop" Audit & Optimization

- [ ] **Aesthetic Consistency:** Review spacing, typography scale, and color contrast across all updated sections and pages.
- [ ] **Performance & Weight:**
  - Compress all project images/videos (WebP/AVIF, optimized MP4/WebM) and lazy-load modal media.
  - Audit GSAP bundle size (import only required plugins like `ScrollTrigger`).
- [ ] **Code Hygiene:** Remove unused CSS, redundant wrappers, and legacy scripts.
- [ ] **Cross-Device QA:** Test scroll animations, the top-right navbar logo, and the 80% project modal on mobile, tablet, and desktop viewports.