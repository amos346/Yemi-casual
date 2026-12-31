# Yemi Casual Fashion World

Minimalist luxury casual apparel and bespoke African senator wear brand based in Gwarinpa Estate, Abuja with express fulfillment across Port Harcourt and nationwide in Nigeria.

## Technology Stack
- **Framework**: React 19 with Vite
- **Language**: TypeScript
- **Styling**: Tailwind CSS v4
- **Icons**: Lucide React
- **Deployment**: Vercel Ready (`vercel.json`)

## Project Structure
```text
├── public/
│   └── images/                # Product, hero and editorial images
├── src/
│   ├── assets/                # Static source assets
│   ├── App.tsx                # Main React landing page (7 sections)
│   ├── index.css              # Global Tailwind CSS entry
│   └── main.tsx               # React application entry point
├── .env.example               # Environment variables template
├── .gitignore                 # Git ignore rules
├── index.html                 # HTML entry point with meta tags
├── package.json               # Dependencies and scripts
├── package-lock.json          # Locked dependency tree
├── tsconfig.json              # TypeScript configuration
├── vercel.json                # Vercel deployment routing config
└── README.md                  # Project documentation
```

## Local Development Instructions

1. **Clone the repository and install dependencies**:
   ```bash
   npm install
   ```

2. **Run development server**:
   ```bash
   npm run dev
   ```

3. **Build for production**:
   ```bash
   npm run build
   ```

4. **Preview production build locally**:
   ```bash
   npm run preview
   ```

## Vercel Deployment Guide

1. Push this complete project repository to **GitHub**.
2. Log in to [Vercel](https://vercel.com) and click **Add New > Project**.
3. Import your GitHub repository.
4. Vercel will automatically detect the **Vite** preset:
   - **Root Directory**: `./`
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
   - **Install Command**: `npm install`
5. Click **Deploy**.
