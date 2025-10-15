# Design Guidelines: Vision Next Learning Platform

## Design Approach

**Selected Approach:** Reference-Based (Udemy + Coursera + Skillshare)  
**Justification:** Educational marketplace requiring visual-rich course discovery, trustworthy instructor presentation, and engaging content display. The platform balances marketing appeal with utility-focused learning tools.

**Core Design Principles:**
1. **Trust Through Clarity:** Professional aesthetic that conveys educational credibility
2. **Visual Course Discovery:** Rich imagery and previews to aid course selection
3. **Instructor Prominence:** Faculty profiles as trust anchors
4. **Learning Focus:** Distraction-free video player and content consumption

## Color Palette

**Light Mode:**
- Primary: 220 90% 50% (Professional blue for CTAs and trust)
- Secondary: 280 60% 55% (Deep purple for premium/featured content)
- Background: 0 0% 100% (Pure white)
- Surface: 220 15% 97% (Light gray cards)
- Border: 220 13% 88%
- Text Primary: 220 15% 20%
- Text Secondary: 220 10% 45%
- Success: 145 65% 42% (Course completion)
- Accent: 15 85% 55% (Live class indicators, notifications)

**Dark Mode:**
- Primary: 220 90% 60%
- Secondary: 280 60% 65%
- Background: 220 15% 10%
- Surface: 220 15% 14%
- Border: 220 13% 22%
- Text Primary: 220 13% 97%
- Text Secondary: 220 9% 62%

## Typography

**Font Families:**
- Primary: 'Inter' via Google Fonts (UI, body, navigation)
- Headings: 'Plus Jakarta Sans' via Google Fonts (course titles, hero headlines)

**Hierarchy:**
- Hero Headlines: font-bold text-5xl lg:text-7xl (Plus Jakarta Sans)
- Course Titles: font-semibold text-xl lg:text-2xl (Plus Jakarta Sans)
- Section Headers: font-bold text-3xl lg:text-4xl
- Body Text: font-normal text-base leading-relaxed (Inter)
- Instructor Names: font-medium text-lg
- Metadata: font-normal text-sm text-secondary
- Stats/Numbers: font-bold text-2xl lg:text-3xl

## Layout System

**Spacing Primitives:** Tailwind units: 4, 6, 8, 12, 16, 20, 24, 32  
Section padding: py-16 lg:py-24, card padding: p-6

**Grid Patterns:**
- Container: max-w-7xl mx-auto px-6
- Course Grid: grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6
- Featured Section: 2-column (lg:grid-cols-2) with image + content split
- Instructor Grid: grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8
- Category Navigation: Horizontal scroll on mobile, multi-column on desktop

## Component Library

**Navigation:**
- Sticky top navbar with search prominence (central search bar, width: w-full max-w-2xl)
- Left: Logo and category mega-menu dropdown
- Right: Notifications, cart, user avatar
- Secondary nav bar: Course categories with horizontal scroll (no arrows, touch/scroll friendly)

**Hero Section:**
- Full-width background image (1920x800px) with gradient overlay (from transparent to background color)
- Content positioned left or center: headline, subheadline, dual CTAs ("Explore Courses" primary + "Become Instructor" secondary with backdrop-blur-md bg-white/10)
- Trust indicators below CTAs: "50,000+ Students" "2,000+ Courses" "Expert Faculty"

**Course Cards:**
- Aspect ratio 16:9 thumbnail with hover zoom effect
- Category badge overlay (top-left, small, rounded-full)
- Content: Title (2 lines max), instructor name with avatar, rating stars + count, price, enrollment count
- Bestseller/New ribbon (top-right diagonal)
- Hover: Lift with shadow-xl, show quick preview info

**Category Browse:**
- Large icon cards (w-20 h-20) with category name and course count
- 4-6 columns on desktop, 2 on tablet, scrollable on mobile
- Icons from Heroicons (outline style)

**Instructor Profiles:**
- Circular avatar (w-32 h-32 lg:w-40 lg:h-40)
- Name, title, expertise tags
- Student count, course count, rating
- Short bio (3 lines with read more)
- "View Profile" CTA

**Video Player Interface:**
- 16:9 aspect ratio container with custom controls
- Progress bar with chapter markers
- Playlist sidebar (collapsible on mobile)
- Speed controls, quality selector, transcript toggle
- Next lesson auto-queue UI

**Learning Dashboard:**
- Progress overview cards with circular progress indicators
- Continue learning section with resume timestamps
- Recommended courses based on history
- Achievement badges and milestones

**Search & Filters:**
- Prominent search with autocomplete (shows courses, instructors, categories)
- Filter sidebar: Level, Duration, Rating, Price, Language
- Sort options: Relevance, Newest, Highest Rated, Price
- Active filters as removable chips

**Forms & Inputs:**
- Clean borders with focus:ring-2 ring-primary/20
- Large touch targets (h-12 minimum)
- Inline validation with clear error states
- Multi-step enrollment forms with progress indicator

**Buttons:**
- Primary: Solid primary color (h-12 rounded-lg font-semibold)
- Secondary: Outline with hover fill
- Ghost: For tertiary actions
- CTA buttons on images: backdrop-blur-md bg-white/10 border-white/20 text-white

**Stats & Social Proof:**
- Large numbers with descriptive labels
- Student testimonial cards with photos and ratings
- Company logos for "Students from" section (grayscale, hover color)
- Live class counters with pulsing indicator

## Images

**Hero Section:**  
Wide hero image (1920x800px) showing diverse students in learning environment or abstract education imagery. Gradient overlay for text readability: from transparent at top to 40% background color at bottom.

**Course Thumbnails:**  
16:9 aspect ratio (400x225px minimum). Professional photography or designed graphics. Consistent quality and style across platform.

**Instructor Photos:**  
Professional headshots, circular crop (400x400px source). Warm, approachable expressions. Consistent lighting and background style.

**Category Icons:**  
Use Heroicons for consistency. Large display (w-16 h-16) with primary color.

**Learning Illustrations:**  
Spot illustrations for empty states, completion screens. Clean, modern style with primary color palette. Max 300px width.

**Background Patterns:**  
Subtle geometric patterns in surface color for section variety. Very low opacity (5-10%).

## Key Page Layouts

**Homepage:** Hero > Trust Indicators > Featured Courses (3-4 cols) > Categories (6 cols) > Top Instructors (4 cols) > Student Testimonials (3 cols) > Live Classes Widget > Final CTA Section

**Course Catalog:** Filter Sidebar + Course Grid (3-4 cols) with sorting controls and load more

**Course Detail:** Hero with video preview + Enroll CTA > Tabs (Overview, Curriculum, Instructor, Reviews) > Related Courses

**Instructor Profile:** Header with stats > About > Courses Grid (3 cols) > Reviews > Contact

**Learning Interface:** Video Player (main) + Sidebar (playlist/resources) + Progress Bar (sticky top)

**Dashboard:** Welcome header > Continue Learning (carousel) > My Courses (grid) > Progress Overview > Recommendations

## Animations

Minimal, purposeful motion:
- Course card hover: transform scale-[1.02] with shadow transition (200ms)
- Tab switching: fade content (150ms)
- Video player: smooth control fade in/out
- Loading: Simple spinner for async content
- NO page transitions, parallax, or complex choreography

This creates a polished educational marketplace that balances discovery, trust, and focused learning experiences.