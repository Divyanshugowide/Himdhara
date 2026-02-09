# HimDhara Favicon Setup

## Files Created

1. **`/public/favicon.svg`** - Modern SVG favicon (scalable, works in all modern browsers)
2. **`/public/apple-touch-icon.svg`** - Apple touch icon for iOS devices
3. **`/src/app/icon.svg`** - App icon for various device sizes (Next.js convention)
4. **`/src/app/favicon.ico`** - Legacy ICO format (already exists, fallback for older browsers)

## Design

The favicon features:
- **Letter "H"** - Representing HimDhara brand
- **Mountain Peaks** - Symbolizing the Himalayan source
- **Blue Gradient** - Using brand colors (#1a3a5c to #4a8baa)
- **Snow Caps** - Adding authentic mountain detail

## Browser Support

- ✅ Modern browsers (Chrome, Firefox, Safari, Edge) - Uses SVG favicon
- ✅ iOS/Apple devices - Uses apple-touch-icon.svg
- ✅ Legacy browsers - Falls back to favicon.ico
- ✅ Progressive Web Apps - Uses icon.svg

## How It Works

The favicon is automatically loaded by Next.js through the metadata configuration in `src/app/layout.tsx`. No additional setup needed!

When you load the website, you'll see the HimDhara "H" with mountain peaks in your browser tab.

## Customization

To modify the favicon:
1. Edit the SVG files in `/public/` or `/src/app/`
2. Adjust colors, sizes, or design elements
3. The changes will reflect immediately on page reload

## Converting SVG to ICO (Optional)

If you need to update the .ico file:
1. Use an online converter like https://convertio.co/svg-ico/
2. Upload `/public/favicon.svg`
3. Download and replace `/src/app/favicon.ico`
