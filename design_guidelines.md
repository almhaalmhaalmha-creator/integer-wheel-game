# Design Guidelines: Integer Addition Wheel Game

## Design Approach
**Utility-Focused Educational Game with Playful Elements**
This educational math game requires clarity and accessibility while maintaining engagement. Following principles from successful educational platforms like Khan Academy and Duolingo, we prioritize legibility, color-coded learning aids, and smooth micro-interactions that reinforce learning without distraction.

## Core Design Elements

### A. Color Palette

**Primary Colors (Educational Focus):**
- Primary Brand: 15 23% 15% (Deep slate for headers, text, wheel center)
- Interactive Accent: 217 91% 60% (Trust-inspiring blue for primary actions)
- Success Green: 142 71% 45% (For correct answers/positive feedback)
- Alert Warm: 25 95% 53% (For negative numbers/attention areas)

**Wheel Segment Palette (Pastel Differentiation):**
- Segment 1: 210 50% 92% (Soft blue)
- Segment 2: 0 43% 94% (Soft pink)
- Segment 3: 140 45% 93% (Soft green)
- Segment 4: 280 40% 94% (Soft purple)
- Segment 5: 45 100% 93% (Soft yellow)
- Segment 6: 170 48% 93% (Soft teal)
- Segment 7: 330 60% 95% (Soft rose)
- Segment 8: 230 60% 96% (Soft lavender)

**Background & Surfaces:**
- Page Background: Linear gradient from 0 0% 100% to 210 40% 98%
- Card Background: 0 0% 100% with subtle shadow
- Interactive Surface: 210 20% 98%

### B. Typography

**Font Families:**
- Primary Arabic: 'IBM Plex Sans Arabic', 'Tajawal', system-ui (RTL optimized)
- Numbers/English: 'Inter', 'SF Pro', system-ui
- Monospace (code examples): 'Fira Code', monospace

**Type Scale:**
- Hero Number (wheel values): text-2xl font-extrabold (22px in SVG)
- Equation Display: text-4xl md:text-5xl font-black
- Section Headers: text-xl font-bold
- Body Text: text-base leading-7
- Instructions: text-sm leading-relaxed
- Button Labels: text-base font-semibold

### C. Layout System

**Spacing Primitives:** Use Tailwind units of 2, 4, 6, and 8 for consistent rhythm
- Component padding: p-6
- Section gaps: gap-5 to gap-8
- Button padding: px-5 py-2.5
- Card spacing: p-6 for content areas

**Grid Structure:**
- Desktop: Two-column layout (md:grid-cols-2) - wheel on left, equation/instructions on right
- Mobile: Single column stack with wheel prioritized
- Max container: max-w-5xl centered
- Wheel fixed size: 360px × 360px

### D. Component Library

**Wheel Design:**
- 8 equal segments (45° each) with 2px white stroke separation
- Center circle: 22% radius with white fill, stroke ring, large + symbol
- Number display: Bold, centered within each segment, high contrast (slate-900)
- Outer ring: Subtle drop-shadow-xl, white/60 background with backdrop-blur
- Rotation: Smooth easing [0.2, 0.8, 0.2, 1], 2.8s duration

**Pointer System:**
- Triangle pointers: 12px × 18px solid slate-900 with drop-shadow
- Connecting stem: 3px × 16px rounded rectangle
- Positions: Top (-top-4) and Bottom (-bottom-4, rotated 180°)
- Z-index: 20 to stay above wheel

**Buttons:**
- Primary (Spin): Solid slate-900 background, white text, rounded-2xl, shadow-lg
- Secondary (Answer): White with ring-1 ring-slate-200, slate-900 text, rounded-2xl
- Tertiary (Reset): Slate-100 background, slate-700 text, rounded-2xl
- Disabled state: opacity-50
- Hover: opacity-90 or subtle background shift

**Cards & Containers:**
- Equation card: White with shadow-lg, ring-1 ring-slate-100, rounded-3xl, p-6
- Instructions card: Gradient from slate-50 to white, shadow-inner, ring-1, rounded-3xl, p-6
- Inline code: bg-slate-100 px-1.5 py-0.5 rounded
- Badge elements: px-2 py-0.5 rounded-full for button names in instructions

**Answer Reveal:**
- Question state: Slate-100 background, slate-500 text, rounded-2xl with padding
- Answer state: Slate-900 background, white text, entrance animation (scale 0.8→1, opacity fade)
- Supporting text: Appears below with slide-up animation, text-sm text-slate-600
- Transition: 350ms with AnimatePresence

### E. Animations

**Wheel Spinning:**
- Random rotation: 5-8 full turns + random offset (0-360°)
- Easing curve: Custom [0.2, 0.8, 0.2, 1] for natural deceleration
- Duration: 2.8s base, scales with rotation distance
- No continuous loop - single spin per interaction

**Micro-interactions:**
- Answer reveal: Scale and opacity fade (350ms)
- Supporting text: Slide up with opacity (y: 10→0)
- Button states: Quick opacity changes on hover/disabled
- NO decorative animations - keep focus on learning mechanics

## RTL (Right-to-Left) Considerations

- Root container: `dir="rtl"` for proper Arabic text flow
- Flex/grid layouts: Automatically reverse with RTL
- Button order: Primary actions remain visually prominent (right-to-left flow)
- Text alignment: Natural right-alignment for Arabic, centered for numbers
- Icons/graphics: Mirror horizontally where directional (arrows, etc.)

## Accessibility & Educational Focus

- High contrast numbers on pastel backgrounds (minimum 4.5:1 ratio)
- Large touch targets: Minimum 44px × 44px for mobile buttons
- Clear disabled states with visual and functional feedback
- Equation display uses semantic structure with clear operation symbols
- Color coding supports learning: Warm for negative numbers, cool for positive (when needed)
- Instructions use familiar UI metaphor (button visual examples)
- Animation duration allows for comprehension without rushing

## Responsive Behavior

**Desktop (md and up):**
- Side-by-side layout with wheel left, content right
- Full 360px wheel display
- Generous gap-8 between columns

**Mobile (base):**
- Vertical stack with wheel centered above
- Reduced padding (p-4 instead of p-6 where appropriate)
- Button wrapping with flex-wrap
- Maintained wheel size for touch interaction

## Visual Hierarchy Principles

1. **Wheel as Primary Focus:** Largest visual element, centered, with shadow depth
2. **Equation Secondary:** Large, bold typography draws eye after spin
3. **Controls Accessible:** Button group clearly separated below wheel
4. **Instructions Supportive:** Lower visual weight, lighter background, smaller text
5. **Feedback Immediate:** Answer appears with animation exactly where expected

This design creates an engaging educational experience that balances playfulness with clarity, ensuring students can focus on learning integer addition without visual distraction.