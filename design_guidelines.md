# Design Guidelines: Monetization Dashboard Platform

## Design Approach
**Selected System**: Modern SaaS Dashboard Pattern (inspired by Linear, Stripe Dashboard, and Vercel)
- Clean, data-focused interface prioritizing clarity and efficiency
- Professional aesthetic balancing functionality with contemporary visual design
- Emphasis on data hierarchy and scannable information architecture

## Typography System
**Font Stack**: Inter (primary), SF Mono (code/numbers)
- **Headings**: 
  - H1: 2xl/3xl, font-bold (page titles)
  - H2: xl/2xl, font-bold (section headers)
  - H3: lg/xl, font-semibold (card titles)
- **Body**: Base/sm, font-normal (descriptions, labels)
- **Data/Numbers**: lg/3xl, font-extrabold (KPI values, balances)
- **Code**: xs/sm, font-mono (integration snippets)
- **Labels**: xs/sm, font-medium, uppercase (field labels, tags)

## Layout System
**Spacing Primitives**: Tailwind units of 2, 4, 6, 8, 12, 16, 20, 24
- Container: max-w-7xl with px-4 sm:px-6 lg:px-8
- Section padding: py-8 lg:py-12
- Card padding: p-4 sm:p-6
- Form spacing: space-y-4
- Grid gaps: gap-4 sm:gap-6

**Responsive Breakpoints**:
- Mobile: Single column, stacked navigation
- Tablet (md:): 2-column grids for cards
- Desktop (lg:): Full sidebar navigation, 3-4 column grids for KPIs

## Component Library

### Navigation
**Desktop Sidebar** (left, fixed):
- Width: w-64
- Vertical list with icons + labels
- Active state: subtle background treatment with border accent
- Icon size: 20px, aligned left with text

**Mobile Navigation**:
- Bottom fixed navigation bar with 4-5 primary items
- Hamburger menu for overflow items
- Icon-only with labels on tap/active

### Dashboard Layout
**KPI Cards Grid** (4-column on desktop, 2-col tablet, 1-col mobile):
- Cards with left-side accent border (4px)
- Icon in rounded container (48px) with opacity background treatment
- Large number display with small descriptive text below
- Subtle shadow and hover lift effect (scale-[1.02])

### Ad Unit Cards
**Layout**: Stacked grid (1-col mobile, 2-col tablet, 2-3 col desktop)
- Card structure: Header with title + delete button, metadata grid, expandable code section
- Status badge: Small rounded pill with appropriate styling
- Integration code: Monospace text in inset panel with copy button (positioned absolute top-right)
- Border treatment: Subtle outline with shadow

### Forms & Modals
**Modal Structure**:
- Fixed overlay with centered modal (max-w-md)
- Header with title + close button
- Content padding: p-6
- Form fields with consistent spacing (space-y-4)

**Form Inputs**:
- Full-width by default
- Rounded corners: rounded-lg
- Padding: p-3
- Labels above inputs: font-medium, text-sm
- Grid layout for multi-field rows: grid sm:grid-cols-2 gap-4

### Payment Section
**Balance Display**: Large centered number with descriptive text
**Action Buttons**: Two prominent CTAs side-by-side (Deposit/Withdraw)
- Icon + label combination
- Full-width on mobile, inline on desktop

### Data Tables (for transaction history if needed)
- Striped rows for readability
- Compact text (text-sm)
- Right-aligned numbers
- Sticky header on scroll

## Visual Hierarchy Principles
1. **Card-based architecture**: All content organized in elevated cards with consistent shadow/border treatment
2. **Icon + text pairing**: Every navigation item and KPI uses icon for quick recognition
3. **Number prominence**: Financial data and metrics displayed at 2-3x size of supporting text
4. **Three-tier hierarchy**: Page title → Section headers → Card titles
5. **Breathing room**: Generous whitespace between major sections (24-32px)

## Interaction Patterns
- **Hover states**: Subtle scale transform (1.02) on cards, opacity changes on buttons
- **Loading states**: Spinner icon (Loader2) with animation-spin
- **Expandable sections**: Smooth height transition for code display panels
- **Modals**: Overlay with backdrop blur, scale/fade entrance animation

## Responsive Strategy
- **Mobile-first**: Base styles for mobile, enhanced at breakpoints
- **Navigation transformation**: Sidebar → Bottom bar + hamburger menu
- **Grid collapse**: 4-col → 2-col → 1-col for cards
- **Form adaptation**: Stacked inputs on mobile, grid layout on tablet+
- **Touch targets**: Minimum 44px for mobile interactive elements

## Accessibility
- Semantic HTML structure (nav, main, section, article)
- Aria labels for icon-only buttons
- Focus states with ring utilities
- Sufficient contrast for all text (enforced by design system)
- Keyboard navigation support for all interactive elements

## Special Considerations
- **Code snippets**: Dark/monospace treatment with copy functionality
- **Status indicators**: Colored badges (rounded-full pills) for Active/Inactive states
- **Empty states**: Centered messaging with icon when no ad units exist
- **Error messaging**: Small text below inputs, prominent color treatment
- **Success feedback**: Toast notifications for actions (add unit, transaction complete)