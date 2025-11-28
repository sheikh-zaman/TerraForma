# TerraForma - Custom 3D-Printed Terrain Models

A beautiful single-page landing page for TerraForma, a service that transforms any location on Earth into a precise, tangible 3D terrain model. Perfect for education, urban planning, and artistic expression.

## 📋 Project Overview

TerraForma is a modern, responsive single-page website that showcases a service for creating custom 3D-printed terrain models. The site features an interactive location mapper, material configurator, and animated 3D model showcase. Built with a topographic theme using green and blue color schemes, the website provides an immersive experience for users to explore and configure their custom terrain models.

## ✨ Features

- **Satellite Data Accuracy**: High-resolution satellite imagery and elevation data for millimeter precision
- **Multiple Scale Options**: Choose from various scales (1:1000 to 1:10000) to fit different needs
- **Eco-Friendly Materials**: Sustainable, biodegradable printing materials
- **Interactive Location Mapper**: Click-to-select location interface with coordinate display
- **Material Selection Configurator**: Customize material type, base color, scale, model size, and vertical exaggeration
- **3D Model Showcase**: Rotating animated 3D terrain model previews
- **Responsive Design**: Fully responsive layout that works on all devices
- **Smooth Animations**: CSS animations and transitions for enhanced user experience
- **Modern UI/UX**: Clean, modern interface with topographic design elements

## 🛠️ Technologies Used

- **HTML5**: Semantic markup and structure
- **CSS3**: 
  - CSS Variables for theming
  - CSS Animations and Transitions
  - Flexbox and Grid layouts
  - Responsive design with media queries
- **JavaScript (Vanilla)**: 
  - DOM manipulation
  - Event handling
  - Intersection Observer API for scroll animations
  - Interactive map functionality
- **Bootstrap 5.3.0**: CSS framework for responsive grid system and components
- **SVG**: Scalable vector graphics for logos and icons

## 📁 Project Structure

```
TerraForma/
│
├── index.html          # Main HTML file with all page content
├── styles.css          # All CSS styles and animations
├── script.js           # JavaScript for interactivity
├── favicon.svg         # Site favicon
└── README.md           # Project documentation
```

### File Descriptions

- **index.html**: Contains the complete HTML structure including:
  - Top bar with tagline
  - Navigation header with logo
  - Hero section with animated 3D models
  - Features section
  - Interactive location mapper
  - Material configurator
  - Footer with copyright

- **styles.css**: Comprehensive styling including:
  - CSS custom properties (variables) for theming
  - Responsive design breakpoints
  - Animations and transitions
  - Component-specific styles

- **script.js**: JavaScript functionality for:
  - Rotating 3D model showcase
  - Interactive map click handling
  - Material and color configuration
  - Smooth scrolling navigation
  - Scroll animations

## 🚀 Setup Instructions

### Prerequisites

No special prerequisites required. The project uses only standard web technologies and CDN-hosted Bootstrap.

### Installation

1. **Clone or download the project** to your local machine

2. **Navigate to the project directory**:
   ```bash
   cd TerraForma
   ```

3. **Open the website**:
   
   **Option A: Direct file opening**
   - Simply double-click `index.html` to open it in your default web browser
   
   **Option B: Using a local server (recommended)**
   
   **Python 3:**
   ```bash
   python -m http.server 8000
   ```
   Then open `http://localhost:8000` in your browser
   
   **Node.js (using http-server):**
   ```bash
   npx http-server -p 8000
   ```
   Then open `http://localhost:8000` in your browser
   
   **PHP:**
   ```bash
   php -S localhost:8000
   ```
   Then open `http://localhost:8000` in your browser

4. **View the website** in your browser

### Customization

- **Colors**: Modify CSS variables in `styles.css` (lines 1-8) to change the color scheme
- **Content**: Edit text content directly in `index.html`
- **Functionality**: Extend JavaScript features in `script.js`

## 🎯 Intended Use

This project is designed for:

- **Demo purposes**: Showcase the TerraForma service concept
- **Instructional use**: Learning modern web development techniques
- **Personal projects**: Personal portfolios or non-commercial websites
- **Prototyping**: Testing and prototyping terrain model configuration interfaces

For production deployments, commercial use, or advanced customizations, a Pro license from RiverTheme is required.

## 📄 License

**License for RiverTheme**

RiverTheme makes this project available for demo, instructional, and personal use. You can ask for or buy a license from [RiverTheme.com](https://rivertheme.com) if you want a pro website, sophisticated features, or expert setup and assistance. A Pro license is needed for production deployments, customizations, and commercial use.

---

**Developed by [RiverTheme](https://rivertheme.com/)**

© 2025 TerraForma