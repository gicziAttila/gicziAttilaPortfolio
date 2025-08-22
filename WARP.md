# WARP.md

This file provides guidance to WARP (warp.dev) when working with code in this repository.

## Project Overview

This is a personal portfolio website built with Next.js 15, using the App Router architecture. The project leverages modern web technologies including React 19, TypeScript, and Tailwind CSS 4 with Turbopack for fast development builds.

## Essential Commands

### Development
```bash
npm run dev          # Start development server with Turbopack
npm run build        # Create production build with Turbopack
npm start            # Start production server
npm run lint         # Run ESLint for code quality checks
```

### Port Information
- Development server runs on `http://localhost:3000`
- Next.js automatically assigns available ports if 3000 is occupied

## Architecture & Structure

### Key Directories
```
src/
├── app/                 # Next.js App Router directory
│   ├── layout.tsx      # Root layout component (Geist fonts, metadata)
│   ├── page.tsx        # Home page component
│   ├── globals.css     # Global styles with Tailwind and CSS variables
│   └── favicon.ico     # Site favicon
public/                 # Static assets (SVG icons for UI)
```

### Technology Stack
- **Framework**: Next.js 15.5.0 with App Router
- **Build Tool**: Turbopack (enabled by default in dev and build)
- **UI**: React 19.1.0 with TypeScript 5
- **Styling**: Tailwind CSS 4 with PostCSS
- **Fonts**: Geist Sans and Geist Mono (optimized with next/font)
- **Linting**: ESLint 9 with Next.js TypeScript configuration

### Configuration Files
- `next.config.ts` - Next.js configuration (minimal setup)
- `tsconfig.json` - TypeScript config with path mapping (`@/*` -> `./src/*`)
- `eslint.config.mjs` - ESLint flat config with Next.js rules
- `postcss.config.mjs` - PostCSS with Tailwind plugin
- `tailwind.config.*` - Not present (using Tailwind 4 defaults)

## Development Notes

### Styling Approach
- Uses Tailwind CSS 4's new `@theme inline` directive for custom CSS variables
- Global CSS variables for background/foreground colors with dark mode support
- Custom font variables integrated with Tailwind's font system

### TypeScript Configuration
- Strict TypeScript settings enabled
- Path alias `@/*` configured for cleaner imports from `src/`
- Next.js TypeScript plugin integrated

### Build & Deployment
- Optimized for Vercel deployment (standard Next.js setup)
- Turbopack enabled for faster development and production builds
- Standard Next.js performance optimizations (Image component, font optimization)

### File Structure Patterns
- App Router structure: pages are `page.tsx` files in route directories
- Components should be placed in `src/app/` or consider creating `src/components/`
- Layouts can be nested using `layout.tsx` files in route directories

## Current State

This is a fresh Next.js project created with `create-next-app`. The main page (`src/app/page.tsx`) contains the default Next.js welcome content and should be customized for the portfolio. The layout (`src/app/layout.tsx`) has basic metadata that should be updated for the portfolio website.
