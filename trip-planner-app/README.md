# 🌍 Travel Trip Planner Website

A modern, responsive, multi-page travel website built with ReactJS. This professional travel agency website allows users to explore destinations, view packages, read blogs, and contact the agency.

## ✨ Features

- **🏠 Home Page**
  - Hero section with background image
  - Trip search bar (destination, date, price filter)
  - Most visited destinations showcase
  - Testimonials slider
  - Blog preview section
  - Newsletter subscription

- **📦 Packages Page**
  - Grid of travel destination cards
  - Advanced filtering (search, price range, category)
  - Dynamic package display
  - Detailed package information

- **📄 Package Details Page**
  - Dynamic routing for each destination
  - Large hero image with overlay
  - Comprehensive tour information
  - Booking sidebar with form
  - Related packages suggestions

- **📰 Blogs Page**
  - Featured blog slider
  - Category-based filtering
  - Responsive blog grid
  - Newsletter subscription CTA

- **📞 Contact Page**
  - Contact information cards
  - Interactive contact form
  - Google Maps integration
  - Social media links

- **🎨 Global Components**
  - Responsive Navbar (with mobile menu)
  - Footer with multiple sections
  - Smooth animations (AOS)
  - Swiper sliders for testimonials and blogs

## 🛠️ Technology Stack

- **React JS** - Frontend framework
- **React Router DOM** - Multi-page navigation
- **CSS3** (Flexbox & Grid) - Responsive layouts
- **SwiperJS** - Touch sliders
- **AOS (Animate On Scroll)** - Scroll animations
- **ES6+** - Modern JavaScript

## 📁 Project Structure

```
trip-planner-app/
│
├── public/
│   ├── index.html
│   └── ...
│
├── src/
│   ├── components/           # Reusable UI components
│   │   ├── Navbar.jsx
│   │   ├── Navbar.css
│   │   ├── Footer.jsx
│   │   └── Footer.css
│   │
│   ├── pages/               # Full page components
│   │   ├── Home.jsx
│   │   ├── Home.css
│   │   ├── Packages.jsx
│   │   ├── Packages.css
│   │   ├── PackageDetails.jsx
│   │   ├── PackageDetails.css
│   │   ├── Blogs.jsx
│   │   ├── Blogs.css
│   │   ├── Contact.jsx
│   │   └── Contact.css
│   │
│   ├── data/                # Static data files
│   │   ├── destinations.js
│   │   ├── blogs.js
│   │   └── testimonials.js
│   │
│   ├── styles/              # Global styles
│   │   └── global.css
│   │
│   ├── App.jsx              # Main app with routing
│   ├── index.js             # Entry point
│   └── index.css            # Root styles
│
└── package.json
```

## 🚀 Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn

### Installation

1. **Navigate to the project directory:**
   ```bash
   cd trip-planner-app
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start the development server:**
   ```bash
   npm start
   ```

4. **Open your browser:**
   - Navigate to `http://localhost:3000`
   - The app will automatically reload when you make changes

### Build for Production

```bash
npm run build
```

This creates an optimized production build in the `build` folder.

## 🎯 Key Features Implementation

### Routing
- Implemented using React Router DOM v6
- Dynamic routes for package details (`/packages/:id`)
- Smooth navigation between pages

### Responsive Design
- Mobile-first approach
- Breakpoints: 480px, 768px, 1024px
- Hamburger menu for mobile devices
- Grid and Flexbox layouts

### Animations
- AOS (Animate On Scroll) for smooth entry animations
- CSS transitions for hover effects
- Swiper for touch-friendly sliders

### Data Management
- Static data stored in separate files
- Easy to extend and modify
- Simulates backend data structure

## 📱 Pages Overview

### 1. Home (`/`)
Main landing page with hero section, search functionality, featured destinations, testimonials, and blog previews.

### 2. Packages (`/packages`)
Browse all travel packages with filtering options for destination, price, and category.

### 3. Package Details (`/packages/:id`)
Detailed view of individual packages with booking options and related suggestions.

### 4. Blogs (`/blogs`)
Travel blog articles with category filtering and featured story slider.

### 5. Contact (`/contact`)
Contact form, agency information, and map location.

## 🎨 Design Highlights

- **Color Scheme:**
  - Primary: Linear gradient (#ff6b6b to #ff8e53)
  - Secondary: Blue gradient (#1e3c72 to #2a5298)
  - Neutral: Grays and whites

- **Typography:**
  - System fonts for optimal performance
  - Responsive font sizes
  - Clear hierarchy

- **UI/UX:**
  - Card-based layouts
  - Hover effects for interactivity
  - Smooth transitions
  - Accessibility-friendly

## 📦 Dependencies

```json
{
  "react": "^18.x",
  "react-dom": "^18.x",
  "react-router-dom": "^6.x",
  "swiper": "^11.x",
  "aos": "^2.x"
}
```

## 🔧 Customization

### Adding New Destinations
Edit `src/data/destinations.js`:
```javascript
{
  id: 9,
  country: "Your Country",
  title: "Your Title",
  image: "image-url",
  price: 1000,
  duration: "7 Days",
  tags: ["Tag1", "Tag2"],
  description: "Your description...",
  highlights: [...],
  includes: [...]
}
```

### Adding New Blogs
Edit `src/data/blogs.js`:
```javascript
{
  id: 7,
  title: "Your Blog Title",
  author: "Author Name",
  date: "Date",
  image: "image-url",
  excerpt: "Short description...",
  category: "Category"
}
```

### Styling
- Global styles: `src/styles/global.css`
- Component-specific: Individual CSS files
- Colors and themes: Update CSS variables

## 🌐 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers

## 📈 Future Enhancements

- [ ] Backend integration (Node.js/Express)
- [ ] User authentication
- [ ] Real booking system
- [ ] Payment gateway integration
- [ ] Admin dashboard
- [ ] Search functionality implementation
- [ ] Blog detail pages
- [ ] User reviews and ratings
- [ ] Multi-language support

## 🤝 Contributing

This is a learning project. Feel free to fork and customize for your own use!

## 📝 License

This project is open source and available under the MIT License.

## 👨‍💻 Developer

Built as a portfolio project to demonstrate React skills and modern web development practices.

## 🙏 Acknowledgments

- Images from Unsplash
- Icons using Unicode emojis
- Swiper.js for sliders
- AOS library for animations

---

**Note:** This is a frontend-only project (Phase 1). Backend functionality and database integration can be added in future phases.

## 📞 Contact

For questions or suggestions, feel free to reach out!

---

**Happy Coding! ✈️🌍**
