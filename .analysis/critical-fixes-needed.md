# Critical Fixes Required

## Issues Identified from Screenshots:

1. **SVG Bottle in Hero** - Needs to be removed completely
2. **Text Positioning** - Text is cramped in corners, needs centering
3. **Bottle Image** - Not properly framed/positioned
4. **Mobile Responsiveness** - Not optimized for mobile devices
5. **Spacing** - Still looks compact despite previous changes

## Solution Plan:

### 1. Hero Section Redesign
- ❌ Remove entire SVG bottle code (lines 58-105)
- ✅ Center all text properly
- ✅ Add responsive padding: `px-4 sm:px-6 md:px-10 lg:px-12`
- ✅ Add responsive text sizes with proper breakpoints
- ✅ Use `min-h-screen` with flex centering
- ✅ Add responsive button widths: `w-full sm:w-auto`

### 2. Bottle Showcase Section
- ✅ Better image framing with `object-contain` instead of `object-cover`
- ✅ Add max-width container for image
- ✅ Responsive padding throughout
- ✅ Responsive grid gaps
- ✅ Responsive card padding

### 3. All Sections - Mobile Responsive
- ✅ Add responsive padding: `py-16 sm:py-24 md:py-32`
- ✅ Add responsive text sizes for all headings
- ✅ Add responsive margins and gaps
- ✅ Proper mobile-first approach

## Files to Modify:
1. src/app/page.tsx - Main page with all sections
2. All section components need responsive classes

## Key Responsive Patterns:
```tsx
// Padding
className="px-4 sm:px-6 md:px-10 lg:px-12"
className="py-16 sm:py-24 md:py-32"

// Text Sizes
className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl"
className="text-base sm:text-lg md:text-xl lg:text-2xl"

// Buttons
className="w-full sm:w-auto px-8 sm:px-10 md:px-12"

// Gaps
className="gap-4 sm:gap-6 md:gap-8"

// Margins
className="mb-6 sm:mb-8 md:mb-10"
```
