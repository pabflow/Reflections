# Rumours Luxury Villas - Project Overview

## Overview

Rumours Luxury Villas is a luxury resort booking website for beachfront villa accommodations in Rarotonga, Cook Islands. The site showcases premium villas, spa services, dining experiences, and promotional packages. Built as a modern single-page application with a component-based architecture, it emphasizes visual storytelling, smooth animations, and an elegant user experience befitting a luxury brand.

**Tech Stack:**
- **Frontend:** React 18 + TypeScript
- **Build Tool:** Vite
- **Styling:** Tailwind CSS with custom design tokens
- **UI Components:** Shadcn UI (Radix UI primitives)
- **Animations:** GSAP (with ScrollTrigger), Framer Motion
- **Routing:** Wouter
- **Backend:** Express.js (Node.js)
- **Database:** PostgreSQL (via Drizzle ORM + Neon serverless)
- **Content Management:** JSON-based CMS for villas, promotions, testimonials, blog posts

## User Preferences

**Comunicación:**
- Idioma preferido: Español
- Estilo: Directo, conciso, sin explicaciones técnicas innecesarias
- Feedback típico: Respuestas cortas ("listo", "dale", "perfecto")

**Prioridades de Diseño:**
- Consistencia visual en todas las páginas
- Animaciones uniformes (GSAP en todo el sitio)
- Estética de lujo con atención al detalle
- Cada elemento debe estar pulido antes de avanzar

**Enfoque Técnico:**
- Optimización para Lighthouse (desktop + mobile)
- Soluciones sistemáticas (minificación por tipo, code splitting por página)
- Dispuesto a hacer ediciones manuales cuando sea necesario

**Recursos de Referencia:**
- Patterns.dev: https://patternsdev.com/ (patrones de diseño y desarrollo)

---

## Proceso de Desarrollo para Nuevos Proyectos

### Fase 1 - Fundamentos
1. Definir paleta de colores y tokens CSS (`tokens.css`)
2. Configurar tipografía (fuentes, escalas fluid con `clamp()`)
3. Crear componentes base (`Layout`, `Container`, `Section`, `Grid`)
4. Establecer sistema de diseño consistente

### Fase 2 - Páginas
1. Homepage primero (establece la referencia de diseño)
2. Replicar patrones visuales a otras páginas
3. Implementar animaciones consistentes usando GSAP hooks reutilizables:
   - `useWordsRotateIn` - Para títulos/headings
   - `useLinesFadeIn` - Para párrafos
   - `useMaskRollOut` - Para imágenes (con `scale-110`)

### Fase 3 - Optimización de Rendimiento
1. **Code Splitting**: React.lazy + Suspense por rutas
2. **Imágenes**: 
   - `loading="lazy"` 
   - `decoding="async"`
   - `width` y `height` explícitos
3. **Minificación**:
   - JS: Automático por Vite (esbuild)
   - CSS: Automático por Vite
   - HTML: Plugin `vite-plugin-minify`
4. **Servidor**:
   - Compresión gzip (`compression` middleware)
   - Cache headers para assets estáticos
5. **Fuentes**:
   - Preload de fuentes críticas
   - `font-display: swap`
   - Preconnect a Google Fonts

### Fase 4 - QA y Accesibilidad
1. Probar Lighthouse (desktop + mobile, objetivo: 90+)
2. Verificar animaciones en móvil
3. Respetar `prefers-reduced-motion`
4. Revisar responsive en todos los breakpoints

### Checklist Pre-Publicación
- [ ] Todas las páginas tienen animaciones GSAP consistentes
- [ ] Imágenes con lazy loading y dimensiones
- [ ] Code splitting implementado
- [ ] Minificación activa (JS, CSS, HTML)
- [ ] Compresión del servidor habilitada
- [ ] Meta tags OG y Twitter configurados
- [ ] Lighthouse score > 90 en desktop
- [ ] Lighthouse score > 80 en mobile

---

## System Architecture

### Frontend Architecture

**Component Organization:**
- **Layout System:** Modular layout primitives (`Container`, `Section`, `Grid`) provide consistent spacing and responsive behavior across all pages
- **UI Components:** Shadcn-based component library in `client/src/components/ui/` for buttons, cards, forms, dialogs, etc.
- **Page Components:** Route-based page components in `client/src/pages/` (home, villas, spa, dining, contact, etc.)
- **Feature Components:** Domain-specific components organized by feature (booking, home sections, common elements)

**Design Token System:**
The application uses CSS custom properties defined in `client/src/styles/tokens.css` for:
- **Colors:** Semantic color variables (`--color-primary`, `--color-bg`, `--color-surface`) mapped to brand colors (teal/sand palette for luxury aesthetic)
- **Spacing:** Fluid responsive spacing using `clamp()` functions for smooth scaling across viewport sizes
- **Typography:** Custom font stack with "Butler" serif for headings and "Inter" for body text
- **Theming:** Light/dark mode support via CSS variable switching

**Animation Strategy:**
- **GSAP + ScrollTrigger:** Used for scroll-triggered reveals and sophisticated text animations (words rotate in, lines fade in, mask roll-out effects)
- **Framer Motion:** Used for component-level animations, page transitions, and interactive states
- **Custom Hooks:** `use-gsap-animations.ts` provides reusable animation hooks (`useWordsRotateIn`, `useLinesFadeIn`, `useMaskRollOut`)

**Routing:**
- Wouter for lightweight client-side routing
- Route structure: `/`, `/rumours-villas`, `/reflections-villas`, `/villas/:slug`, `/promotions/:category/:slug`, `/spa`, `/dining`, `/about-us`, etc.
- Admin routes for SEO and redirects dashboards

### Backend Architecture

**Server Structure:**
- **Express.js Application:** Standard Express setup with middleware for JSON parsing, static file serving
- **Route Registration:** Modular route system via `server/routes.ts` (currently minimal, ready for API expansion)
- **Storage Interface:** Abstracted storage layer (`server/storage.ts`) with interface for CRUD operations
  - Current implementation: In-memory storage (`MemStorage`)
  - Designed for easy swap to database-backed storage

**Development vs Production:**
- **Development:** Vite dev server middleware for HMR (Hot Module Replacement)
- **Production:** Static file serving from `dist/public` directory
- Build script bundles server code with esbuild, client with Vite

### Data Management

**JSON-based CMS:**
Content stored in `client/src/cms/` as JSON files:
- `villas.json` - Villa listings with features, pricing, images, descriptions
- `promotions.json` - Promotional packages and special offers
- `testimonials.json` - Guest reviews and testimonials
- `blogPosts.json` - Blog content (structure in place)
- `strings.json` - Localized/configurable UI strings

**SEO Configuration:**
- `client/src/seo/seoConfig.json` - Per-route meta tags, Open Graph data, JSON-LD schema
- `client/src/seo/redirects301.json` - 301 redirect mappings for URL management
- SEO component automatically applies meta tags based on current route
- Admin dashboards at `/seo-dashboard` and `/redirects-dashboard` for content management

### Database Schema

**Drizzle ORM Configuration:**
- PostgreSQL database via Neon serverless connection (`@neondatabase/serverless`)
- Schema defined in `shared/schema.ts`
- Current schema includes basic `users` table (username, password)
- Migration system via `drizzle-kit` with migrations stored in `./migrations`
- Database URL configured via `DATABASE_URL` environment variable

**Design Notes:**
- Schema is minimal by design - ready for expansion with booking, reservation, guest, and payment tables
- Uses Drizzle-Zod for schema validation and type safety
- Shared schema between client and server via `shared/` directory

### Responsive Design

**Breakpoint Strategy:**
- Mobile-first approach with Tailwind's responsive utilities
- Custom hook `use-mobile.tsx` for programmatic mobile detection (768px breakpoint)
- Fluid typography and spacing via clamp() eliminates need for excessive media queries
- Grid system adapts automatically (1 col mobile, 2-3 cols tablet, 3-4 cols desktop)

**Image Strategy:**
- Assets stored in `client/public/attached_assets/`
- Organized by feature (villas, promotions, spa, dining, etc.)
- Lazy loading and aspect ratio preservation for performance
- Lightbox component for gallery viewing

## External Dependencies

### Third-Party Services

**Content Delivery:**
- **Google Fonts:** Inter (body), Butler (headings) loaded via CDN
- **Font Files:** Butler OTF hosted locally in `/public/fonts/`

**Booking Integration:**
- External booking system via PrenoHQ (`bookdirect.prenohq.com`)
- Links directly to third-party booking portal
- Property ID: `881IH4FWjMFAE8LFaziTCcqy51klgX1osiSqQycAr9F3gIDajUwNzAxMSI=`

**Replit-Specific Plugins:**
- `@replit/vite-plugin-runtime-error-modal` - Development error overlay
- `@replit/vite-plugin-cartographer` - Code exploration in development
- `@replit/vite-plugin-dev-banner` - Development environment banner
- Custom `vite-plugin-meta-images.ts` - Auto-updates OG images with Replit domain

### UI Libraries

**Radix UI Primitives:** Comprehensive set of headless UI components
- Accordion, Alert Dialog, Avatar, Checkbox, Dialog, Dropdown Menu, etc.
- Provides accessibility and keyboard navigation out of the box

**Animation Libraries:**
- `@gsap/react` + `gsap` - Professional-grade animation engine
- `framer-motion` - React animation library for declarative animations
- `split-type` - Text splitting for advanced typography animations

**Form Management:**
- `react-hook-form` - Form state management
- `@hookform/resolvers` + `zod` - Schema validation
- Integration with Shadcn form components

### Database & ORM

**Database Connection:**
- `@neondatabase/serverless` - Serverless PostgreSQL connection
- `drizzle-orm` - TypeScript ORM with type-safe queries
- `drizzle-kit` - Migration management and schema push

**Session Management:**
- `express-session` - Session middleware
- `connect-pg-simple` - PostgreSQL session store
- `memorystore` - Alternative in-memory session store

### Utilities

**Date Handling:** `date-fns` for date formatting and manipulation

**Validation:** `zod` for runtime type validation, `zod-validation-error` for better error messages

**Class Management:** `clsx` + `tailwind-merge` (via `cn()` utility) for conditional Tailwind classes

**Routing:** `wouter` - Minimalist React router (~1.5kb)

**State Management:** `@tanstack/react-query` for server state caching and synchronization

**Icons:** `lucide-react` - Consistent icon set throughout the application

### Development Tools

**Build Tools:**
- `vite` - Fast build tool and dev server
- `esbuild` - Server code bundling for production
- `@vitejs/plugin-react` - React Fast Refresh support
- `@tailwindcss/vite` - Tailwind v4 integration

**TypeScript:**
- Strict mode enabled
- Path aliases configured: `@/` → `client/src/`, `@shared/` → `shared/`
- Shared types between client and server

**Quality Assurance:**
- Type checking via `tsc --noEmit`
- ESM module system throughout
- Incremental builds for faster development