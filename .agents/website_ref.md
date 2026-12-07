# Secondary Pages Roadmap (Portfolio & AI Integrations)

## Objective: Build the Portfolio and AI Integrations & Automations pages while strictly maintaining the agency's existing visual aesthetic, typography, and lightweight "unslop" architecture. All copy, media, and metrics will initially use structured mock data, placeholders, and visual mockups so the layout and interactions can be validated before final content is plugged in.

### 1. Shared Setup & Mock Data Architecture

    [ ] Shared Layout & Navigation: Reuse the refined navbar (with the top-right logo) and footer to ensure seamless visual continuity across pages.

    [ ] Mock Data Layer: Create a clean, easily swappable data file (e.g., mockData.json or mockData.ts) to store:

    Dummy project entries (titles, categories, placeholder thumbnails/videos, problem/solution blurbs, tech stack tags).

    Dummy AI workflow use cases, automation metrics, and FAQ/process snippets.

    [ ] Placeholder Assets: Prepare lightweight placeholder images/video loops and clean UI wireframe mockups to avoid layout shifts (CLS) while keeping asset weight minimal.

### 2. Portfolio Page (/portfolio)

    [ ] Page Header: Minimalist, direct hero banner matching the main site's typography and spacing (placeholder headline + short 1–2 line intro).

    [ ] Category Filtering (Lightweight):

    Add simple filter tabs/pills (e.g., All, Web Apps, Digital Products, AI & Automation).

    Implement smooth, minimal filter transitions without heavy external libraries.

    [ ] Project Showcase Grid:

    Build a responsive grid populated with 6–8 mock project cards.

    Carry over the subtle hover states and scroll-reveal animations from the landing page.

    [ ] Reusable 80% Viewport Modal:

    Connect each mock card to the same 80% screen modal component built for the landing page.

    Populate with placeholder video/mockup visuals, dummy problem-solved descriptions, and mock tech stack tags.

    [ ] Bottom CTA: Add a concise call-to-action section inviting visitors to start a project.

### 3. AI Integrations & Automations Page (/ai-integrations)

    [ ] Page Header: Direct, buzzword-free hero section introducing the agency's AI & workflow automation services (using placeholder copy and a primary CTA).
    
    [ ] Core Capabilities / Services Grid:
    
    Create 3–4 clean cards highlighting key offerings using mock content (e.g., Custom AI Agents, Workflow Automation, Internal Tooling, API & LLM Pipelines).
    
    [ ] Interactive Workflow Mockups / Use Cases:
    
    Build 2–3 visual "Before vs. After" or step-by-step automation flow mockups (using clean CSS/SVG diagrams or UI wireframes) to demonstrate how AI plugs into client operations.
    
    Include placeholder impact metrics (e.g., "~15 hrs/week saved — mock data").
    
    [ ] Tech & Integration Stack Strip:
    
    Add a minimal, styled list or marquee of placeholder/common integration tools (e.g., OpenAI, Make, n8n, Zapier, Custom APIs, Slack, Notion).
    
    [ ] Process / FAQ Snippet:
    
    Reuse the interactive accordion component from the landing page to address mock questions specific to AI security, data privacy, and deployment timelines.
    
    [ ] Bottom CTA: Direct prompt to book a workflow audit or discovery call.

### 4. "Unslop" & Content-Readiness Check

    [ ] Visual Consistency: Verify that spacing, bold/uppercase accents, animations, and color tokens match the main landing page 1:1.

    [ ] Easy Content Swapping: Ensure all placeholder text is clearly marked (e.g., [PLACEHOLDER] or centralized in the mock data file) so real copy and case studies can be dropped in effortlessly later.

    [ ] Performance & Mobile QA: Test grid responsiveness, filter interactions, mockups, and the 80% modal across mobile, tablet, and desktop viewports.