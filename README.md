# Onkar Patil's Personal Portfolio 🚀

A modern, high-performance personal portfolio built with **Next.js 15**, **Tailwind CSS**, and **Framer Motion**. This project features a clean "sleek-portfolio" aesthetic with a custom 3D grid background, smooth theme transitions, and a dedicated resume experience.

![Portfolio Screenshot](https://raw.githubusercontent.com/Onkar9022/Portfolio/main/public/og-image.png) *(Note: Add your actual OG image link here)*

## ✨ Key Features

- **3D Background Grid**: A fixed, full-viewport background grid with a "stretching" effect from corner to corner.
- **Smooth Theme Transitions**: Buttery-smooth 500ms cross-fade between Light, Dark, and System themes.
- **Premium Typography**: Uses `Inter` for clarity, `Newsreader` for elegant headers/quotes, and `JetBrains Mono` for metadata.
- **Dynamic Quotes**: An auto-rotating section that cycles through curated developer quotes with fade animations.
- **Skill Documentation Links**: 18+ technologies integrated with official brand logos from `react-icons`, each linking directly to its documentation.
- **Dedicated Resume Page**: A standalone `/resume` route for a clean PDF download and experience overview.
- **Responsive Navigation**: Fully optimized for mobile, tablet, and desktop viewports with a smart-wrapping navbar.
- **Real-time Local Clock**: Displays the actual current time in Solapur, Maharashtra IND.

## 🛠️ Tech Stack

- **Framework**: [Next.js 15 (App Router)](https://nextjs.org/)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)
- **Icons**: [Lucide React](https://lucide.dev/) & [React Icons (Simple Icons)](https://react-icons.github.io/react-icons/)
- **Theme Management**: [next-themes](https://github.com/pacocoursey/next-themes)
- **Deployment**: [Vercel](https://vercel.com/) (Recommended)

## 📂 Project Structure

```bash
├── app/
│   ├── components/    # Reusable UI components (Hero, Navbar, Quotes, etc.)
│   ├── resume/        # Dedicated resume page
│   ├── projects/      # Standalone projects page
│   ├── blogs/         # Blog placeholder page
│   ├── globals.css    # Tailwind v4 globals & custom design tokens
│   └── layout.tsx     # Root layout with 3D background & ThemeProvider
├── public/            # Static assets (avatar.png, resume.pdf)
└── data.ts            # Centralized portfolio data (Update this for easy customization)
```

## 🚀 Getting Started

1. **Clone the repository**:
   ```bash
   git clone https://github.com/Onkar9022/Portfolio.git
   cd Portfolio
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Run the development server**:
   ```bash
   npm run dev
   ```

4. **Open in browser**:
   Navigate to [http://localhost:3000](http://localhost:3000) to see the live site.

## 📝 Customization

To personalize the portfolio with your own data, simply edit the `app/data.ts` file. You can update your name, bio, social links, projects, and skills without touching the component code!

## 📜 License

This project is open-source and available under the [MIT License](LICENSE).

---
Built with ❤️ by [Onkar Patil](https://github.com/Onkar9022)
