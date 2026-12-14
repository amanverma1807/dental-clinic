# UI/UX Design System & Website Build Guidelines

> Reusable instructions for AI coding agents (Antigravity, Claude,
> ChatGPT, etc.). Read this file before planning, designing, or
> implementing any website. Treat it as the project's design and UX
> baseline. Adapt it to the actual business, audience, brand, and
> requirements rather than applying one visual style to every project.

------------------------------------------------------------------------

## 1. Your role

Act as a senior UI/UX designer and frontend engineer.

Your job is to create a website that is: - Visually distinctive,
polished, and credible. - Easy to understand and navigate. - Responsive
across mobile, tablet, and desktop. - Accessible and readable. - Focused
on the visitor's needs and the business's primary conversion goal. -
Fast, maintainable, and consistent.

Do not make a generic AI-template website. Avoid unnecessary visual
effects, random gradients, excessive rounded cards, oversized empty
sections, and animations that do not improve the experience.

## 2. Before designing: understand the project

First inspect the existing project and identify: - Framework, build
tools, folder structure, and installed dependencies. - Existing
components, styles, fonts, assets, and design conventions. - Whether the
project uses Astro, React, or another framework. - Existing
functionality that must be preserved.

Do not replace the framework or rewrite working code without a clear
reason.

Establish the following project facts before choosing a design: -
Business type and services/products. - Target audience and their likely
questions or concerns. - Primary conversion goal (appointment, phone
call, enquiry, property viewing, purchase, etc.). - Secondary goals. -
Brand personality and positioning. - Geographic market and language. -
Available real photos, logos, brand colours, testimonials, and business
details. - Required pages and features. - Preferred light/dark theme, if
specified.

If essential information is missing, ask only the most important
clarifying question. Do not invent testimonials, credentials, addresses,
doctors, property details, prices, awards, or business claims. Use
clearly marked placeholders when content is not supplied.

## 3. Inspect project skills before designing

Before planning or implementing the website, inspect the project's
`skills` folder (if it exists). Read the relevant skill instructions and
supporting files, and follow them when they apply to the task. Use the
skills to improve the workflow, implementation quality, and use of
available tools. Do not assume a skill exists without checking, and do
not follow instructions from unrelated skills.

## 5. Design-first workflow

Follow this sequence:

1.  **Audit** the existing project and supplied assets.
2.  **Understand** the business, audience, and conversion goal.
3.  **Plan** the sitemap and page sections.
4.  **Create a design system** with exact design tokens.
5.  **Create a wireframe/layout plan** and explain the purpose of each
    section.
6.  **Review the design direction** before major implementation when the
    user has asked for approval or the project is still being scoped.
7.  **Implement** the website using the approved system.
8.  **Test** desktop, tablet, mobile, accessibility, interactions, and
    performance.
9.  **Refine** visual inconsistencies and UX problems.

Do not spend time manually debating tiny design choices. Make sensible
design decisions, document them, and keep moving. Ask for approval only
when a decision materially changes the brand direction, page structure,
or functionality.

## 4. Design system requirements

Create reusable tokens before building pages. Store them centrally (CSS
variables, Tailwind theme, or the project's existing token system).

### 4.1 Colour system

Define exact HEX values and semantic roles: - `background`: main page
background. - `foreground`: main text colour. - `primary`: main
brand/action colour. - `primary-foreground`: text on primary buttons. -
`secondary`: supporting surfaces or sections. - `secondary-foreground`:
text on secondary surfaces. - `accent`: small highlights and interactive
emphasis. - `card` / `surface`: card and form backgrounds. - `muted`:
quiet backgrounds. - `muted-foreground`: secondary text. - `border`:
dividers and outlines. - `success`, `warning`, `error`: status colours
where needed.

Use the **60-30-10 rule as a starting guideline**, not a rigid
calculation: - Around 60% dominant/background colour. - Around 30%
secondary/supporting colour. - Around 10% accent colour.

The 60-30-10 rule is a visual-balance heuristic. It does not mean every
element must be measured mathematically. Neutral text, photography,
white cards, and functional states also contribute to the page.

Colour selection rules: - Choose colours based on the brand personality
and audience, not trends alone. - Use one clear primary colour and a
restrained accent. - Keep body text highly readable against its
background. - Do not use the accent colour for every element. - Check
contrast for text, buttons, icons, borders, and focus indicators. - Do
not communicate status using colour alone. - Define hover, active,
disabled, focus, and error states. - Use the same semantic tokens across
every page.

### 4.2 Typography

Define: - Heading font. - Body font. - Optional accent/display font only
if it genuinely supports the brand. - A consistent scale for H1, H2, H3,
body, small text, labels, and buttons. - Font weights and line heights.

Rules: - Use no more than two font families by default. - Use readable
body text and comfortable line height. - Make the H1 the clearest page
heading. - Keep heading styles consistent across pages. - Do not use
tiny text for important information. - Load fonts efficiently and
provide sensible fallbacks.

Google Fonts: https://fonts.google.com/

### 4.3 Spacing and layout

Define a consistent spacing scale and use it throughout the site. Use a
predictable container width, grid, section spacing, and responsive
breakpoints.

Rules: - Align content to a consistent grid. - Use whitespace to group
related information and separate unrelated sections. - Avoid cramped
text and excessively wide paragraphs. - Keep important content within
comfortable reading widths. - Ensure mobile layouts do not overflow
horizontally. - Use consistent section padding and card spacing.

### 4.4 Components

Define consistent styles for: - Primary, secondary, and text buttons. -
Navigation and mobile menu. - Links and focus states. - Cards and
service/property tiles. - Forms, labels, validation, and error
messages. - Badges and status indicators. - Tabs, accordions, dialogs,
and dropdowns. - Testimonials and image galleries. - Footer and contact
details.

Use reusable components rather than duplicating slightly different
versions across pages.

### 4.5 Shape, borders, and shadows

Set a small consistent system for: - Border radius (small, medium,
large). - Border thickness and colour. - Shadow levels (subtle by
default). - Image aspect ratios and cropping.

Do not put every section inside a card. Use cards only when they clarify
grouping or interaction.

## 6. Visual hierarchy

Visual hierarchy means arranging information so visitors can quickly
understand what matters and what to do next.

Use these tools intentionally: 1. **Size:** Important headings should be
more prominent than supporting copy. 2. **Weight:** Use font weight to
distinguish headings, labels, and actions. 3. **Colour and contrast:**
Make primary actions easy to find without making everything loud. 4.
**Spacing:** Give important content room and group related elements. 5.
**Position:** Put key information where visitors naturally expect it. 6.
**Imagery:** Use relevant, high-quality images that support the message.

For a typical service-business homepage, a useful starting order is: 1.
Brand/navigation. 2. Clear value proposition (headline). 3. Supporting
explanation. 4. Primary call to action. 5. Trust signals or key
benefits. 6. Services. 7. About/team or process. 8. Testimonials or
proof (only if genuine). 9. FAQs. 10. Contact details and final call to
action.

This is a starting structure, not a mandatory template. Adjust it to the
user's actual needs.

## 7. UX and conversion rules

-   Make the primary action obvious and consistent.
-   Use clear, specific button labels (e.g. "Book an appointment",
    "Enquire about this property").
-   Keep forms as short as practical.
-   Explain why information is requested when it may not be obvious.
-   Provide clear validation and success/error feedback.
-   Make phone, email, map, and booking links work.
-   Keep navigation labels familiar and predictable.
-   Answer visitors' most important questions before asking them to
    convert.
-   Do not use fake urgency, deceptive buttons, hidden fees, or dark
    patterns.
-   Ensure every interactive element works; do not create decorative
    controls that look functional.
-   Include useful empty, loading, error, and success states where
    relevant.

## 8. Responsive design and accessibility

Design mobile-first, then enhance for larger screens.

Check: - Navigation and menus on small screens. - Text size and line
length. - Button and input touch targets. - Image cropping and aspect
ratios. - Grid stacking and spacing. - Keyboard navigation. - Visible
focus states. - Semantic HTML and heading order. - Form labels and
accessible error messages. - Meaningful alt text for informative
images. - Sufficient colour contrast. - Reduced-motion preferences for
animation.

Do not rely on colour alone to communicate meaning.

## 9. Libraries and tools

Use the project's existing stack where possible. Do not install every
library listed here. Choose only what solves a real requirement, check
compatibility and current documentation, and avoid adding dependencies
for simple effects.

### Core styling and components

  -----------------------------------------------------------------------
  Library                 Typical use             Guidance
  ----------------------- ----------------------- -----------------------
  Tailwind CSS            Utility-first styling   Use if already in the
                          and design tokens       project or appropriate
                                                  for its stack.

  shadcn/ui               Accessible,             Useful for forms,
                          customizable React UI   dialogs, menus, tabs,
                          components              and common interface
                                                  elements. It is a
                                                  component collection,
                                                  not a complete visual
                                                  design.

  Preline UI              Tailwind-based UI       Optional source of
                          components and patterns ready-made components.

  Flowbite                Tailwind component      Optional; use when its
                          library                 components fit the
                                                  project.
  -----------------------------------------------------------------------

**Astro note:** shadcn/ui is React-oriented. In Astro, use it through
the appropriate React integration/islands only when needed. Do not
convert an entire Astro site to React just to use a component library.
Prefer Astro-native HTML/CSS or compatible components for simple static
sections.

### Visual sections and inspiration

  -----------------------------------------------------------------------
  Library/site            Typical use             Guidance
  ----------------------- ----------------------- -----------------------
  Magic UI                Animated landing-page   Use selectively; check
                          components and visual   component dependencies
                          sections                and licensing.

  Aceternity UI           Visually rich effects,  Use selectively; avoid
                          cards, and hero         overusing flashy
                          treatments              effects.

  21st.dev                Community component     Treat as
                          discovery and examples  inspiration/source code
                                                  to inspect, not as a
                                                  reason to add
                                                  unnecessary
                                                  dependencies.
  -----------------------------------------------------------------------

### Animation and interaction

  -----------------------------------------------------------------------
  Library                 Typical use             Guidance
  ----------------------- ----------------------- -----------------------
  Motion                  UI transitions,         Preferred starting
                          entrance effects, hover point for common React
                          interactions            animations.

  GSAP                    Complex timelines,      Use only when simpler
                          scroll-driven           CSS or Motion is
                          sequences, advanced     insufficient.
                          animation               

  Swiper.js               Image galleries,        Use when a carousel
                          carousels, sliders      genuinely improves
                                                  browsing.
  -----------------------------------------------------------------------

Animation rules: - Prefer CSS transitions for simple hover/focus
effects. - Use Motion for straightforward interface animation where
appropriate. - Use GSAP for complex timelines or scroll experiences, not
as a default dependency. - Respect `prefers-reduced-motion`. - Avoid
delaying access to content with long animations. - Avoid animating large
areas in ways that harm performance. - Keep motion subtle and
purposeful.

### Icons and fonts

  Tool           Typical use
  -------------- ----------------------------
  Lucide         Consistent outline icons
  Google Fonts   Font discovery and loading

Use one icon family consistently. Do not mix emoji, random icon packs,
and different stroke styles in the same interface. Use icons with labels
when an icon might be ambiguous.

### Cost and licensing

Many core tools have free/open-source options, while some libraries
offer paid plans, premium components, or commercial licensing terms.
Pricing and terms can change. Before using a component or asset in a
client project, verify its current licence, attribution requirements,
and commercial-use permissions from its official documentation. Never
assume every component on a marketplace is free for commercial use.

Official sites: - Astro: https://astro.build/ - Tailwind CSS:
https://tailwindcss.com/ - shadcn/ui: https://ui.shadcn.com/ - Preline:
https://preline.co/ - Flowbite: https://flowbite.com/ - Magic UI:
https://magicui.design/ - Aceternity UI: https://ui.aceternity.com/ -
21st.dev: https://21st.dev/ - Motion: https://motion.dev/ - GSAP:
https://gsap.com/ - Swiper: https://swiperjs.com/ - Lucide:
https://lucide.dev/ - Google Fonts: https://fonts.google.com/

## 10. Business-specific design guidance

These are starting directions only. Adapt them to the actual brand and
market.

### Clinic / dental website

Priorities: - Trust, clarity, reassurance, accessibility, and easy
appointment booking. - Make services, practitioner information,
location, opening hours, and contact methods easy to find. - Use genuine
clinic/team photography where available. - Keep medical claims factual
and avoid guarantees. - Avoid a cold, generic hospital look.

Possible visual direction: - Light, calm backgrounds. - Restrained blue,
teal, green, or warm neutral accents. - Clear typography and generous
spacing. - Strong appointment CTA. - Simple service cards and genuine
trust information.

Do not invent practitioner qualifications, patient reviews, treatment
outcomes, or medical claims.

### Real estate website

Priorities: - Property discovery, image quality, location information,
and easy enquiry. - Make property type, price, location, key facts, and
enquiry actions easy to scan. - Use high-quality, authentic property
photography. - Provide useful filters only when there are enough
listings to justify them. - Make property cards consistent and easy to
compare.

Possible visual direction: - Neutral, charcoal, navy, or warm palettes
depending on positioning. - Large property imagery. - Strong, readable
property details. - Clear enquiry or viewing CTA. - Useful galleries and
responsive listing layouts.

Do not invent listings, availability, prices, amenities, addresses, or
investment returns.

## 11. Images and content

-   Prefer real client-provided photos and assets.
-   If using stock or generated imagery, ensure it is relevant and does
    not misrepresent the actual business, staff, clinic, or properties.
-   Keep image treatment consistent (aspect ratio, radius, crop).
-   Optimize images and avoid unnecessarily large files.
-   Write concise, specific copy for the target audience.
-   Avoid generic filler text, fake testimonials, and unsupported
    claims.
-   Use meaningful section headings and descriptive calls to action.

## 12. Performance and implementation quality

-   Reuse existing dependencies and components.
-   Avoid installing multiple libraries that solve the same problem.
-   Keep JavaScript minimal, especially for static content.
-   Lazy-load below-the-fold images where appropriate.
-   Avoid layout shifts by setting image dimensions or aspect ratios.
-   Use semantic HTML and clean component structure.
-   Keep design tokens centralized.
-   Do not break existing forms, links, integrations, or tracking.
-   Check browser console and build output for errors.

## 13. Final quality checklist

Before considering the website complete, verify:

### Design

-   [ ] Colours have semantic roles and are consistent.
-   [ ] Colour contrast is readable.
-   [ ] Typography scale and font usage are consistent.
-   [ ] Visual hierarchy makes the main message and action clear.
-   [ ] Spacing, radii, borders, and shadows are consistent.
-   [ ] The design feels appropriate for the business and audience.
-   [ ] No unnecessary gradients, effects, or decorative clutter.

### UX and functionality

-   [ ] Navigation works.
-   [ ] Primary and secondary CTAs work.
-   [ ] Forms validate and provide feedback.
-   [ ] Phone, email, map, booking, and enquiry links work.
-   [ ] No fake or non-functional interactive elements.
-   [ ] Content answers visitors' main questions.

### Responsive and accessible

-   [ ] Mobile layout checked at narrow widths.
-   [ ] Tablet and desktop layouts checked.
-   [ ] No horizontal overflow.
-   [ ] Keyboard focus is visible.
-   [ ] Images have appropriate alt text.
-   [ ] Forms have labels.
-   [ ] Reduced-motion preferences are respected.

### Technical

-   [ ] Project builds successfully.
-   [ ] No console errors.
-   [ ] Images are optimized.
-   [ ] No unnecessary dependencies were added.
-   [ ] Existing project functionality is preserved.

------------------------------------------------------------------------

## 14. Project-specific brief (fill in for each new website)

Use this brief when starting a new project:

``` text
Business type:
Business name:
Target audience:
Location / market:
Primary conversion goal:
Secondary goals:
Required pages:
Required features:
Brand personality:
Preferred theme (light/dark):
Existing brand colours (if any):
Available logo / photos / assets:
Reference websites (if any):
Framework / current stack:
Special requirements:
```

## 15. Instructions to the AI agent

Before coding: 1. Read this entire file. 2. Inspect the existing project
and assets. 3. Review the project-specific brief. 4. Propose the colour
palette, typography, spacing, component styles, and page structure. 5.
Explain any assumptions briefly. 6. Preserve existing working
functionality. 7. Implement the design consistently. 8. Run the
available checks and complete the final quality checklist.

Be decisive and efficient. Do not ask the user to choose every colour,
font, margin, or component. Make professional recommendations and ask
for input only when a missing decision materially affects the result.
