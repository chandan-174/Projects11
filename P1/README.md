# DriveEase - Premium Car Rental Landing Page

A modern, professional landing page for a car rental service featuring three primary vehicles: Maruti Dzire, Mahindra Scorpio, and Mahindra Bolero. Built with HTML5, CSS3, and vanilla JavaScript.

## 🎯 Features

### Core Sections
1. **Navigation Bar** - Sticky navigation with smooth scrolling to sections
2. **Hero Section** - Eye-catching banner with trust statistics and CTA button
3. **Fleet Showcase** - Detailed cards for all three vehicles with features and pricing
4. **Booking Form** - Comprehensive form with validation for reservations
5. **Pricing Section** - Transparent pricing with included features for each vehicle
6. **Testimonials** - Customer reviews with 5-star ratings and trust badges
7. **Contact Section** - Contact information and message form
8. **Footer** - Links, policies, newsletter subscription, and social media

### Design Features
- **Modern UI**: Clean, professional design with generous spacing
- **Trust-Focused**: Security indicators, verified badges, and customer testimonials
- **Responsive Design**: Fully mobile-friendly with adaptive layouts
- **Color Scheme**: Professional blue primary color (#2563eb) with neutral complementary colors
- **Accessibility**: Semantic HTML, proper contrast ratios, keyboard navigation support

### Interactive Features
- ✅ Form validation with error messages
- ✅ Booking confirmation with price calculation
- ✅ Contact form submission handling
- ✅ Newsletter subscription
- ✅ Smooth scroll animations
- ✅ Scroll-triggered fade-in animations for elements
- ✅ Responsive mobile menu toggle
- ✅ Toast notifications for user feedback

## 📋 Vehicle Details

### Maruti Dzire (Sedan)
- **Price**: ₹899/day
- **Capacity**: 5 Passengers
- **Features**: Excellent mileage, Air conditioning, Well maintained

### Mahindra Scorpio (SUV)
- **Price**: ₹1,299/day
- **Capacity**: 7 Passengers
- **Features**: Off-road ready, Climate control, Advanced safety

### Mahindra Bolero (MUV)
- **Price**: ₹1,099/day
- **Capacity**: 8 Passengers
- **Features**: Maximum space, Cooling system, Durable build

## 🚀 Getting Started

### Installation
1. Download all three files to your local machine:
   - `index.html` - Main HTML file
   - `styles.css` - Styling and layout
   - `script.js` - Interactive functionality

2. Open `index.html` in any modern web browser

### No Installation Required
- No build process needed
- No dependencies to install
- Works offline
- Compatible with all modern browsers

## 📱 Browser Compatibility
- ✅ Chrome/Chromium (latest)
- ✅ Firefox (latest)
- ✅ Safari (latest)
- ✅ Edge (latest)
- ✅ Mobile browsers (iOS Safari, Chrome Mobile)

## 🎨 Design System

### Color Palette
- **Primary**: #2563eb (Professional Blue)
- **Primary Dark**: #1e40af (Darker Blue)
- **Success**: #10b981 (Green)
- **Warning**: #f59e0b (Amber)
- **Light Background**: #f8fafc
- **Text**: #334155 (Dark Gray)

### Typography
- **Font Family**: Segoe UI, Tahoma, Geneva, Verdana, sans-serif
- **Font Sizes**: Responsive scaling (3rem to 0.85rem)
- **Font Weights**: 400 (regular), 500 (medium), 600 (semibold), 700 (bold)

### Spacing System
- Consistent margin and padding throughout
- Mobile-first responsive design
- Grid-based layout with 1200px max-width container

## 📝 Form Validation

### Booking Form Validation
- ✅ Name: Minimum 3 characters
- ✅ Email: Valid email format
- ✅ Phone: 10-digit number
- ✅ License: Minimum 5 characters
- ✅ Vehicle: Must select a vehicle
- ✅ Dates: Pickup must be future date, return after pickup
- ✅ Duration: 1-90 days
- ✅ Agreement: Must accept terms

### Pricing Calculation
The form automatically calculates total price based on:
- Dzire: ₹899/day
- Scorpio: ₹1,299/day
- Bolero: ₹1,099/day

## 🔒 Trust Features

### Trust Indicators
- **10,000+ Happy Customers** - Social proof
- **24/7 Support Available** - Always available
- **100% Verified Fleet** - Quality assurance
- **ISO Certified** - Professional certification
- **Award Winning** - Industry recognition
- **10+ Years Experience** - Established business
- **Licensed & Insured** - Legal compliance
- **Free Cancellation** - Risk-free booking
- **Secure Booking** - Data protection
- **Instant Support** - Always available

### Testimonials
Four 5-star customer reviews with:
- Verified customer badges
- Authentic review text
- Customer names and avatars
- Specific vehicle mentions

## 📞 Contact Information

**DriveEase**
- Address: 123 Business District, Commercial Hub, City 400001
- Phone: +91 98765 43210, +91 22 1234 5678
- Email: support@driveease.com, bookings@driveease.com
- Hours: 24/7 Available

## 🎯 Key Features Implemented

### Booking System
- Multi-step form with clear sections
- Real-time date validation
- Automatic price calculation
- Booking confirmation notification

### Testimonials Section
- 4 verified customer reviews
- 5-star ratings display
- Professional avatar badges
- Trust certification badges

### Pricing Transparency
- No hidden charges policy
- Clear breakdown of included services
- Special offers (15% discount for 30+ days)
- Corporate booking options

### Responsive Sections
1. **Mobile-first design**: Optimized for small screens first
2. **Breakpoints**:
   - Mobile: < 480px
   - Tablet: 480px - 768px
   - Desktop: > 768px

## 🛠️ Customization

### Updating Vehicle Information
Edit the vehicle cards in `index.html` under the Fleet section:
```html
<div class="fleet-card">
    <div class="vehicle-image">...</div>
    <div class="vehicle-info">
        <h3>Vehicle Name</h3>
        <p class="vehicle-type">Type</p>
        <!-- Update features here -->
    </div>
</div>
```

### Changing Colors
Update the CSS variables in `styles.css`:
```css
:root {
    --primary: #2563eb;
    --primary-dark: #1e40af;
    /* ... other colors ... */
}
```

### Adding/Removing Sections
1. Add new HTML section in `index.html`
2. Create corresponding CSS styling in `styles.css`
3. Add JavaScript functionality in `script.js` if needed

## 📊 Performance

- **Lightweight**: ~50KB combined file size
- **Fast Loading**: No external dependencies (except Font Awesome CDN for icons)
- **Optimized CSS**: Minimal and efficient styling
- **Clean JavaScript**: Vanilla JS, no frameworks

## 🔐 Data Privacy

The form submissions are logged to the browser console for demonstration purposes. In production:
- Integrate with backend API for form processing
- Implement SSL/TLS encryption
- Add server-side validation
- Follow GDPR/privacy regulations

## 📄 Included Files

1. **index.html** - Main HTML structure (680+ lines)
   - Semantic HTML5 markup
   - All sections and forms
   - Font Awesome icons integration

2. **styles.css** - Complete styling (750+ lines)
   - Mobile-responsive design
   - CSS Grid and Flexbox layouts
   - Smooth animations and transitions
   - Media queries for responsive design

3. **script.js** - Interactive functionality (350+ lines)
   - Form validation
   - Event handling
   - Notification system
   - Scroll animations
   - Mobile menu functionality

## 🚀 Deployment

To deploy this landing page:
1. Upload all three files to your web hosting
2. Set `index.html` as the main file
3. Configure contact/booking forms to connect to your backend
4. Update contact information and links
5. Add your domain to any service configurations

## 📞 Support

For modifications or customizations:
- Update vehicle information in `index.html`
- Modify pricing in both HTML and JavaScript
- Customize contact details
- Add your own testimonials
- Update social media links in footer

## 📜 License

This landing page is provided as-is for educational and commercial use.

---

**Version**: 1.0  
**Last Updated**: April 2026  
**Built with**: HTML5, CSS3, Vanilla JavaScript
