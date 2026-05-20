# L'Étoile Dorée — Cinematic Luxury Restaurant Website

A premium, immersive fine dining brand website for **L'Étoile Dorée**, showcasing modern luxury gastronomy through a dark-classic cinematic aesthetic, fluid animations, and glassmorphism user interface elements.

---

## ✦ Key Features

- **Cinematic Pre-loader**: Elegant intro with a progress tracker, logo reveal, and culinary quote.
- **Glassmorphism Floating Header**: An adaptive navigation bar that scrolls away on scroll-down and reappears on scroll-up, complete with a full-screen mobile overlay menu.
- **Parallax Hero Panel**: Dynamic deep-scrolling parallax background using high-resolution candlelit restaurant visuals.
- **Storytelling Narrative**: Asymmetrical multi-column layout detailing the culinary philosophy and organic origins of the brand.
- **Signature Masterpieces**: An interactive grid showcasing premium Miyazaki Wagyu, scallops with caviar, and artisan dessert domes with ingredient highlights.
- **Interactive Tasting Menu**: A split-screen 5-course tasting menu displaying real-time Chef's notes and selected wine pairings upon hover.
- **Atmosphere Cellar Showcase**: Full-screen parallax scroll panels illustrating private dining salons and collection sizes.
- **Interactive Booking Module**: Client-side validated reservation wizard supporting guest selection, calendar dates, seating preferences, and generating a unique booking reference.
- **Accolades Carousel**: Auto-sliding review carousel highlighting critique comments from Michelin Guides and restaurant editors.
- **Masonry Visual Gallery**: A layout for kitchen and cocktail photography with a click-to-open fullscreen image lightbox.
- **Manhattan Locator Map**: Styled mock vector coordinate grid representing the Madison Ave location with interactive marker states.

---

## ✦ Tech Stack

- **Framework**: [React](https://react.dev/) + [Vite](https://vite.dev/)
- **Styling**: [Tailwind CSS v4](https://tailwindcss.com/) (using native CSS configuration)
- **Smooth Scroll**: [Lenis](https://lenis.darkroom.engineering/) (for inertia-driven smooth scrolling)
- **Animations**: [GSAP](https://gsap.com/) & ScrollTrigger + [Framer Motion](https://www.framer.com/motion/)
- **Icons**: [React Icons](https://react-icons.github.io/react-icons/)

---

## ✦ Project Structure

```text
├── public/                 # Static public files
├── src/
│   ├── assets/             # Generated premium AI-generated dining assets
│   ├── components/         # Modular React views
│   │   ├── Loader.jsx      # Cinematic pre-loader
│   │   ├── Navbar.jsx      # Adaptive glass header & mobile drawer
│   │   ├── Hero.jsx        # Parallax hero section
│   │   ├── About.jsx       # Philosophical story section
│   │   ├── Signature.jsx   # Interactive dishes display
│   │   ├── ChefSpecial.jsx # Tasting menu with live Chef notes
│   │   ├── Experience.jsx  # Atmospheric cellar stats panel
│   │   ├── Reservation.jsx # Client-validated table reservation form
│   │   ├── Testimonials.jsx# Accolades slider
│   │   ├── Gallery.jsx     # Masonry lightbox
│   │   ├── Contact.jsx     # Vector mock map and hours
│   │   └── Footer.jsx      # Policy lists & copyright
│   ├── App.jsx             # Scroll wrappers, Lenis triggers, main structure
│   ├── index.css           # Global typography, color theme tokens, scroll overrides
│   └── main.jsx            # DOM mounting entrypoint
├── index.html              # HTML shell & SEO meta configuration
├── package.json            # Script scripts & npm packages config
└── vite.config.js          # React & Tailwind v4 compiler plugins setup
```

---

## ✦ Getting Started Locally

Follow these steps to set up and run the project locally on your machine.

### Prerequisites
Make sure you have [Node.js](https://nodejs.org/) installed (v18.0.0 or higher recommended).

### Setup & Run
1. Clone the repository and navigate inside:
   ```bash
   git clone https://github.com/Hiran-Abhisheka/Luxury-Restaurant-Website.git
   cd Luxury-Restaurant-Website
   ```

2. Install the project dependencies:
   ```bash
   npm install
   ```

3. Spin up the Vite local development server:
   ```bash
   npm run dev
   ```
   Open `http://localhost:5173` in your browser.

4. Compile a production-ready optimized bundle:
   ```bash
   npm run build
   ```
