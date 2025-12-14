# Drujensen.com - Personal Blog & Portfolio

A modern blogging website built with Next.js 16, showcasing professional capabilities and open-source projects.

## Features

- **Markdown Blog System**: Write posts in markdown with frontmatter support
- **Projects Showcase**: Highlighting pinned GitHub repositories including the Amber Framework
- **Responsive Design**: Clean, professional layout that works on all devices
- **Static Export**: Optimized for deployment on any web server

## Static Site Deployment

This site is configured for static export, making it easy to deploy on any web server including nginx.

### Prerequisites

- Node.js 18+ installed on your system
- npm or yarn package manager

### Build Instructions

1. **Install dependencies**:
   \`\`\`bash
   npm install
   \`\`\`

2. **Build the static site**:
   \`\`\`bash
   npm run build
   \`\`\`
   
   This will generate a static export in the `out` directory.

### Nginx Configuration

Configure nginx to serve the static files:

\`\`\`nginx
server {
    listen 80;
    server_name drujensen.com;
    root /path/to/your/project/out;
    
    location / {
        try_files $uri $uri.html $uri/ =404;
    }
    
    # Optional: Enable gzip compression
    gzip on;
    gzip_types text/plain text/css application/json application/javascript text/xml application/xml application/xml+rss text/javascript;
}
\`\`\`

### Deployment Steps

1. Download or clone the project to your Linux server
2. Run `npm install` to install dependencies
3. Run `npm run build` to generate the static site
4. Point your nginx configuration to the `out` directory
5. Reload nginx: `sudo systemctl reload nginx`

## Adding Blog Posts

Create markdown files in the `posts/` directory with the following frontmatter:

\`\`\`markdown
---
title: "Your Post Title"
date: "2025-01-15"
description: "A brief description of your post"
---

Your markdown content here...
\`\`\`

The blog system automatically discovers and displays all posts in the `posts/` directory.

## Project Structure

- `app/` - Next.js app router pages and layouts
- `components/` - Reusable React components
- `posts/` - Markdown blog posts
- `public/` - Static assets (images, etc.)
- `lib/` - Utility functions and helpers

## Development

To run the development server locally:

\`\`\`bash
npm run dev
\`\`\`

Visit `http://localhost:3000` to see your changes.

## Technologies

- Next.js 16
- React 19
- TypeScript
- Tailwind CSS v4
- Marked (Markdown parser)

## License

Personal website for Dru Jensen. All rights reserved.
