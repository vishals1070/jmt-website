# JMT Website Setup Instructions

## Quick Setup

1. **Fix npm permissions** (run in terminal):
```bash
sudo chown -R $(whoami) ~/.npm
```

2. **Install dependencies**:
```bash
cd /Users/2414461/Documents/Personal/JMT
npm install
```

3. **Start development server**:
```bash
npm run dev
```

4. **Open browser**: http://localhost:3000

## Alternative Setup (if npm issues persist)

Use yarn instead:
```bash
npm install -g yarn
yarn install
yarn dev
```

## Project Structure Created

```
JMT/
├── package.json                 # Dependencies and scripts
├── next.config.js              # Next.js configuration
├── README.md                   # Project documentation
├── setup.md                    # This setup guide
└── src/
    ├── styles/
    │   └── globals.css         # Global styles and CSS variables
    ├── components/
    │   ├── Layout.js           # Main layout with SEO
    │   ├── Header.js           # Responsive navigation
    │   ├── Footer.js           # Footer with links and contact
    │   ├── Hero.js             # Homepage hero section
    │   └── Services.js         # Services overview component
    └── pages/
        ├── _app.js             # Next.js app wrapper
        ├── index.js            # Homepage
        ├── about.js            # About Us page
        ├── services.js         # Services page
        ├── contact.js          # Contact page
        └── quote.js            # Get Quote page
```

## Features Implemented

✅ **Responsive Design**: Mobile-first approach
✅ **Modern React**: Hooks, functional components
✅ **SEO Optimized**: Meta tags, semantic HTML
✅ **Fast Loading**: Minimal dependencies
✅ **Professional UI**: Transport industry colors
✅ **Interactive Elements**: Hover effects, forms
✅ **Accessibility**: Semantic markup, ARIA labels

## Content Included

- **Hero Section**: Compelling tagline with CTAs
- **Services**: 6 main service categories with details
- **About**: Company story, mission, vision, team
- **Contact**: Multiple contact methods, form, branches
- **Quote**: Comprehensive quote request form
- **Testimonials**: Customer feedback section
- **Statistics**: Company achievements and metrics

## Next Steps

1. Replace placeholder content with actual JMT information
2. Add real images (fleet photos, team photos, facilities)
3. Integrate with actual contact forms/email service
4. Add Google Maps integration for office locations
5. Implement tracking system integration
6. Add blog/news section for SEO
7. Set up analytics and monitoring