# Rumours Luxury Villas - Design System & Architecture

This project uses a scalable, component-based architecture built with React, Vite, and Tailwind CSS.

## 🏗 Architecture

```
client/src/
├── cms/              # JSON based Content Management
│   ├── blogPosts.json
│   ├── testimonials.json
│   └── strings.json
├── components/
│   ├── layout/       # Layout system (Container, Section, Grid)
│   ├── seo/          # SEO components
│   └── ui/           # Shadcn UI primitives
├── hooks/            # Custom hooks (useTheme, useAnalytics)
├── seo/              # SEO Configuration
│   ├── seoConfig.json
│   └── redirects301.json
└── styles/
    └── tokens.css    # Design Tokens (Colors, Clamp Spacing)
```

## 🎨 Design Tokens

We use `client/src/styles/tokens.css` to define our design language.
- **Colors:** Semantic names (`--color-primary`, `--color-bg`) mapped to raw values.
- **Typography & Spacing:** Fluid scaling using `clamp()` to ensure responsiveness without excessive media queries.
- **Usage:**
  ```css
  .my-card {
    padding: var(--space-md);
    background: var(--color-surface);
    border-radius: var(--radius-md);
  }
  ```

## 🔍 SEO System

1. **Configuration:** Edit `client/src/seo/seoConfig.json` to manage Title, Meta Description, OG Tags, and JSON-LD Schema for each route.
2. **Component:** The `<SEO />` component automatically applies these tags based on the current route.
3. **Dashboard:** Visit `/seo-dashboard` to view the master table of all SEO metadata.

## 🔀 Redirects Manager

1. **Configuration:** Edit `client/src/seo/redirects301.json`.
2. **Dashboard:** Visit `/redirects-dashboard` to view active redirects and generate export snippets for Netlify/Nginx.

## 🌗 Dark Mode

Theme preference is persisted in `localStorage`.
- Toggle using the hook `useTheme()`.
- Colors automatically switch via CSS variables in `tokens.css`.

## 📝 Editing Content (CMS)

Modify files in `client/src/cms/` to update:
- Blog Posts
- Testimonials
- Global Strings (i18n ready)

## 🚀 Performance

- **Lenis:** Smooth scrolling enabled globally.
- **Lazy Loading:** Images and heavy components should be lazy loaded.
- **Fonts:** Preloaded and `font-display: swap`.

## ✅ Accessibility Checklist

- [ ] Contrast ratio > 4.5:1 (Checked via Tokens)
- [ ] Semantic HTML (Section, Article, Heading hierarchy)
- [ ] Interactive elements have visible focus states
- [ ] Images have ALT text
- [ ] Forms have associated labels
