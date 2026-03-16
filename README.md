# 🌐 Tanvi Bhatt — Frontend Developer Portfolio

A modern, responsive personal portfolio website built with React, TypeScript, Tailwind CSS, and Framer Motion.

## 🔗 Live Demo

[https://hcd-homepage-git-main-tanvi-bhatts-projects.vercel.app/](https://hcd-homepage-git-main-tanvi-bhatts-projects.vercel.app/)

---

## 🛠️ Tech Stack

| Technology | Purpose |
|---|---|
| React + TypeScript | Component-based UI |
| Tailwind CSS | Utility-first styling |
| Framer Motion | Animations & transitions |
| Vite | Fast dev build tool |
| Vercel | Deployment |

---

## ✨ Features

- ⌨️ **Typing animation** on hero heading and subtitle
- 🎞️ **Scroll-triggered animations** on all sections
- 🧭 **Experience timeline** in About section
- 📊 **Progress bar skills** grid with teal theme
- 🗂️ **Project cards** with images, tech chips, live & GitHub links
- 📱 **Fully responsive** across all screen sizes
- 🌑 **Consistent dark theme** — `#0a0a0a` background with teal accents

---

## 📁 Project Structure

```
src/
├── components/
│   ├── Section.tsx         # Reusable section wrapper
│   ├── Card.tsx            # Project/skill card
│   ├── Button.tsx          # CTA buttons
│   ├── Badge.tsx           # Skill percentage badge
│   ├── Chip.tsx            # Tech stack chip
│   ├── Container.tsx       # Max-width layout wrapper
│   └── GradientText.tsx    # Gradient colored text
├── sections/
│   ├── Hero.tsx            # Landing hero with typing animation
│   ├── AboutMe.tsx         # About + experience timeline
│   ├── Skills.tsx          # Skills grid with progress bars
│   ├── Projects.tsx        # Projects grid with images
│   └── Contact.tsx         # Contact section
├── data/
│   ├── projects.ts         # Projects data
│   └── constant.ts         # Socials and constants
├── motion.ts               # Shared Framer Motion variants
└── main.tsx                # App entry point
```

---

## 🏃 Getting Started

### Prerequisites
- Node.js 18+
- npm or yarn

### Installation

```bash
# Clone the repository
git clone https://github.com/tanvi1107/TANVI-BHATT-PORTFOLIO.git

# Navigate to project directory
cd TANVI-BHATT-PORTFOLIO

# Install dependencies
npm install

# Start development server
npm run dev
```

### Build for Production

```bash
npm run build
```

---

## 🎨 Theme

| Element | Value |
|---|---|
| Page Background | `#0a0a0a` |
| Card Background | `#111` |
| Accent Color | `teal-400` (#2dd4bf) |
| Heading Font | Syne |
| Body Font | DM Sans |

---

## 📬 Contact

- **LinkedIn** — www.linkedin.com/in/tanvi-bhatt-120b53321
- **GitHub** — [github.com/tanvi1107](https://github.com/tanvi1107)
- **Email** — tanvi19062005@gmail.com

---

## 📄 License

This project is open source and available under the [MIT License](LICENSE).
