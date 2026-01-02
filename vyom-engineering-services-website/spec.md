# Vyom Engineering Services Website

## Overview
A professional website for Vyom Engineering Services showcasing their comprehensive engineering solutions including drone services and specialized engineering services. The website is deployed live on the Internet Computer and publicly accessible.

## Core Features

### Homepage
- Hero section with company logo as the main visual focus using the circular transparent logo (`generated/vyom-logo-circular-transparent.dim_200x200.png`) enlarged to be prominently displayed
- All hero text including "Engineering Excellence" tagline and subtext displayed in white color for optimal contrast
- Navigation to main service sections with proper scroll functionality
- Professional layout with modern design maintaining balanced spacing and visual hierarchy
- Logo blends seamlessly with white background while serving as the primary visual element

### Header and Footer
- Company logo using the transparent version (`generated/vyom-logo-new-transparent.dim_200x200.png`) that blends seamlessly with white background
- Header displays "Vyom Engineering Services" as the main title
- Navigation menu with functional scroll links:
  - "Home" button scrolls to Hero section
  - "Engineering Services" button scrolls to Engineering Services section
- Simplified navigation with only essential links maintained
- Responsive navigation that works smoothly across all devices (desktop, tablet, and mobile)
- Navigation buttons remain clear and accessible on all screen sizes with balanced layout after removal of additional buttons
- Contact information in footer with correct details:
  - Phone number: +91 93456 22330
  - Email: info@vyonindia.com
  - Address: Indira Gandhi Nagar, 217A, Sankarankovil Rd, Rajapalayam, TN 626117

### Engineering & Drone Solutions Section
- Comprehensive display of engineering service offerings
- Service subsections with professional imagery and descriptions:
  - **Drone Services**: Aerial survey capabilities and windmill inspection services with prominent display of drone windmill inspection image (`generated/drone-windmill-inspection.dim_800x600.jpg`) alongside service descriptions, maintaining consistent sizing and responsive display across all devices
  - **EV Charging Installation**: Electric vehicle charging station setup and installation
  - **Solar Inspection and LED Street Light Installation**: LED street lighting solutions (without references to solar plant inspection)
  - **Solar Plant Inspection**: Comprehensive solar plant inspection using drones and AI technology for solar panel analysis and maintenance efficiency optimization
  - **IR Thermography**: Thermal imaging inspection services for industrial applications
  - **Electrical Systems O&M**: Operations and maintenance of electrical systems and panels
  - **Data Centers**: Server room and data center infrastructure services
- Modern service cards with consistent aesthetic
- Responsive layout balancing all service offerings visually
- Professional service descriptions and benefits for each subsection
- Optimized image display maintaining consistent aspect ratios across all service images

### Contact Section
- Display correct contact information:
  - Phone number: +91 93456 22330
  - Email: info@vyonindia.com
  - Address: Indira Gandhi Nagar, 217A, Sankarankovil Rd, Rajapalayam, TN 626117
- Consistent contact details across all sections of the website

### Canister URL Display
- Display the current Internet Computer canister URL prominently for DNS configuration
- Backend endpoint to retrieve the current canister URL
- Frontend component to fetch and display the live canister URL
- Copy-to-clipboard functionality for easy DNS setup
- Clear labeling as "Current Live URL" or "Canister URL for DNS"

### Project Export
- Backend endpoint to generate and serve a downloadable ZIP archive containing the complete project source code
- ZIP archive includes:
  - Complete frontend source code (React components, styles, assets)
  - Complete backend source code (Motoko files, configuration)
  - All project assets (images, logos, generated files)
  - Project configuration files (package.json, dfx.json, etc.)
  - README file with setup instructions
- Frontend download button to trigger ZIP generation and download
- Progress indicator during ZIP generation
- Error handling for download failures

## Deployment
- Website is deployed live on the Internet Computer as the production version
- Publicly accessible via the provided canister URL
- Live URL is provided to the user after successful deployment
- Current version serves as the official live production website
- Canister URL is retrievable for DNS configuration purposes

## Technical Requirements
- Responsive design for all device sizes with proper button visibility and alignment
- Optimized image loading and display for web performance including drone service imagery
- Professional color scheme and typography
- Fast loading times
- Mobile-friendly navigation with smooth scroll functionality for remaining navigation buttons
- Consistent modern aesthetic across all service cards
- Proper navigation scroll behavior to designated sections
- Transparent logo implementation that blends seamlessly with white background
- Hero section features enlarged company logo as main visual focus with white text overlay
- Header navigation maintains balanced layout and consistent styling across all screen sizes after button removal
- Responsive image display for drone services section maintaining professional appearance on both desktop and mobile devices
- Backend API to provide current canister URL information
- Frontend functionality to display and copy canister URL
- Backend ZIP generation capability for complete project export
- Frontend download functionality with user feedback

## Content
- All content in English
- Professional tone and messaging
- Clear service descriptions for all engineering solutions
- Contact information and business details consistently displayed
- White text styling for hero section including tagline and subtext for optimal contrast
- Clear display of canister URL for DNS configuration
- Download option for complete project source code
