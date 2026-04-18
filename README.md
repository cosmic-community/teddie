# Teddie - Ideas Worth Spreading

![App Preview](https://imgix.cosmicjs.com/022a7580-3ad8-11f1-8948-413c2f327982-autopilot-photo-1470770841072-f978cf4d019e-1776483484879.jpeg?w=1200&h=630&fit=crop&auto=format,compress)

A TED-inspired video platform built with Next.js 16 and [Cosmic](https://www.cosmicjs.com). Browse talks, speakers, topics, and curated playlists with a beautiful modern interface.

## Features

- 🎤 **Browse Talks** - Watch inspiring talks with video integration
- 👤 **Speaker Profiles** - Learn about speakers with bios and social links
- 🏷️ **Topics** - Explore content by topic categories
- 📺 **Playlists** - Curated collections of related talks
- ⭐ **Featured Content** - Highlighted talks on the homepage
- 📱 **Responsive Design** - Works beautifully on all devices
- 🎨 **TED-inspired Design** - Clean, modern aesthetic with red accents

## Clone this Project

Want to create your own version of this project with all the content and structure? Clone this Cosmic bucket and code repository to get started instantly:

[![Clone this Project](https://img.shields.io/badge/Clone%20this%20Project-29abe2?style=for-the-badge&logo=cosmic&logoColor=white)](https://app.cosmicjs.com/projects/new?clone_bucket=69e2fc33e8787a5bd2e1b2a6&clone_repository=69e2fd67e8787a5bd2e1b2e8)

## Prompts

This application was built using the following prompts to generate the content structure and code:

### Content Model Prompt

> "Create content models for: Clone the https://www.ted.com website
> 
> The user is rebuilding an existing website and provided these design notes: design it like the ted.com website. Factor these preferences into the content structure."

### Code Generation Prompt

> Build a Next.js application for a website called "Teddie". The content is managed in Cosmic CMS with the following object types: topics, speakers, talks, playlists. Create a beautiful, modern, responsive design with a homepage and pages for each content type. Clone the https://www.ted.com website design.

The app has been tailored to work with your existing Cosmic content structure and includes all the features requested above.

## Technologies

- **Next.js 16** - React framework with App Router
- **React 19** - UI library
- **TypeScript** - Type safety
- **Tailwind CSS** - Styling
- **Cosmic SDK** - Content management
- **Bun** - Package manager and runtime

## Getting Started

### Prerequisites

- Bun installed ([bun.sh](https://bun.sh))
- A Cosmic account and bucket

### Installation

1. Clone this repository
2. Install dependencies:
```bash
bun install
```

3. Create a `.env.local` file with your Cosmic credentials:
```
COSMIC_BUCKET_SLUG=your-bucket-slug
COSMIC_READ_KEY=your-read-key
COSMIC_WRITE_KEY=your-write-key
```

4. Run the development server:
```bash
bun run dev
```

## Cosmic SDK Examples

### Fetching Talks with Related Data

```typescript
const response = await cosmic.objects
  .find({ type: 'talks' })
  .props(['id', 'slug', 'title', 'metadata'])
  .depth(1)
```

### Fetching a Single Speaker with Their Talks

```typescript
const speaker = await cosmic.objects
  .findOne({ type: 'speakers', slug })
  .depth(1)
```

## Cosmic CMS Integration

This app integrates with four Cosmic object types:

- **Topics** - Category tags for talks
- **Speakers** - People giving talks
- **Talks** - Individual video talks
- **Playlists** - Curated collections

All content is fetched server-side for optimal performance and SEO. Read more at [Cosmic Docs](https://www.cosmicjs.com/docs).

## Deployment Options

Deploy to Vercel, Netlify, or any Node.js hosting platform. Set environment variables in your hosting dashboard.

<!-- README_END -->