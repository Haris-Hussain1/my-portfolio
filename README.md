# 3D Portfolio Website

A modern, futuristic portfolio website built with React, Vite, and Three.js featuring interactive 3D visuals and smooth animations.

## 🚀 Features

- **3D Interactive Background**: Animated geometric shapes using React Three Fiber
- **Modern UI**: Glassmorphism design with neon glow effects
- **Smooth Animations**: Framer Motion powered transitions and scroll animations
- **Responsive Design**: Fully responsive across all devices
- **Dark Theme**: Futuristic dark theme with purple, cyan, and blue accents
- **Contact Form**: Functional contact form with validation
- **Social Links**: Integrated social media links

## 🛠️ Tech Stack

- **Frontend**: React 18, Vite
- **3D Graphics**: Three.js, @react-three/fiber, @react-three/drei
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **Build Tools**: Vite, PostCSS, Autoprefixer

## 📦 Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd 3d-portfolio
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   Navigate to `http://localhost:5173`

## 🏗️ Project Structure

```
my portfolio/
├── README.md
├── index.html
├── netlify.toml
├── node_modules/
├── package-lock.json
├── package.json
├── postcss.config.js
├── public/
│   ├── haris-profile.jpg
│   ├── profile-test.jpg
│   ├── profile.jpg
│   └── test-image.html
├── src/
│   ├── App.jsx
│   ├── assets/
│   │   └── haris-profile.jpg
│   ├── components/
│   │   ├── About.jsx
│   │   ├── CanvasScene.jsx
│   │   ├── Contact.jsx
│   │   ├── Hero.jsx
│   │   ├── Loader.jsx
│   │   ├── Navbar.jsx
│   │   ├── Projects.jsx
│   │   └── Skills.jsx
│   ├── constants/
│   │   └── index.js
│   ├── main.jsx
│   └── styles/
│       └── index.css
├── tailwind.config.js
└── vite.config.js
```

**Folder Details:**

- **`public/`** - Static assets served directly from root (profile images, test files)
- **`src/`** - Source code directory
  - **`assets/`** - Project assets (profile images)
  - **`components/`** - React components (Navbar, Hero, About, Skills, Projects, Contact, Loader, CanvasScene)
  - **`constants/`** - App constants and data (navigation links, skills, projects, social links)
  - **`styles/`** - Global styles and Tailwind CSS configuration
  - **`App.jsx`** - Main app component
  - **`main.jsx`** - Application entry point
- **`netlify.toml`** - Netlify deployment configuration
- **`package.json`** - Dependencies and project scripts
- **`tailwind.config.js`** - Tailwind CSS configuration with custom colors
- **`vite.config.js`** - Vite build tool configuration

## 🎨 Customization

### Personal Information

Edit the following files to customize the portfolio:

1. **Personal Details**: Update `src/components/Hero.jsx` with your name and title
2. **Skills**: Modify `src/constants/index.js` in the `skills` object
3. **Projects**: Update the `projects` array in `src/constants/index.js`
4. **Social Links**: Add your social media URLs in `src/constants/index.js`

### Styling

- **Colors**: Modify the color scheme in `tailwind.config.js`
- **Animations**: Adjust animation keyframes in `src/styles/index.css`
- **3D Scene**: Customize shapes and colors in `src/components/CanvasScene.jsx`

### Contact Form

The contact form currently logs to console. To make it functional:

1. Replace the `handleSubmit` function in `src/components/Contact.jsx`
2. Integrate with a backend service (Formspree, Netlify Forms, etc.)
3. Add email functionality using services like EmailJS or a custom backend

## 🚀 Build & Deploy

1. **Build for production**
   ```bash
   npm run build
   ```

2. **Preview production build**
   ```bash
   npm run preview
   ```

3. **Deploy to Vercel/Netlify**
   - Connect your repository to Vercel or Netlify
   - The build command is `npm run build`
   - The output directory is `dist`

## 🎯 Sections

### Hero Section
- Full-screen 3D animated background
- Name and title with neon text effect
- Call-to-action buttons
- Smooth scroll indicator

### About Section
- Personal introduction
- Animated cards showing key attributes
- Journey and values showcase

### Skills Section
- Categorized skills (Frontend, Backend, Tools)
- Animated skill bars
- Additional technologies tags

### Projects Section
- Project cards with hover effects
- Tech stack labels
- GitHub and demo links
- Responsive grid layout

### Contact Section
- Functional contact form
- Social media links
- Contact information
- Availability status

## 🎭 Animations

- **Page Load**: Smooth fade-in animations
- **Scroll**: Elements animate in when scrolled into view
- **Hover**: Interactive hover effects on buttons and cards
- **3D**: Continuous rotation and floating animations
- **Form**: Smooth focus states and transitions

## 🔧 Configuration Files

- `vite.config.js`: Vite configuration
- `tailwind.config.js`: Tailwind CSS configuration with custom colors and animations
- `postcss.config.js`: PostCSS configuration
- `package.json`: Dependencies and scripts

## 🌟 Features Overview

- ✅ Modern React 18 with hooks
- ✅ Three.js 3D graphics
- ✅ Tailwind CSS styling
- ✅ Framer Motion animations
- ✅ Responsive design
- ✅ Glassmorphism UI
- ✅ Neon glow effects
- ✅ Smooth scrolling
- ✅ Contact form
- ✅ Social links
- ✅ Loading screen
- ✅ Sticky navigation
- ✅ Production ready

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 📞 Support

If you have any questions or need help with customization, feel free to open an issue or reach out through the contact form in the portfolio.

---

**Built with ❤️ using React, Three.js, and modern web technologies**
