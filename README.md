# Arpon Das — Developer Portfolio

A responsive portfolio built with Next.js App Router, React, TypeScript and Tailwind CSS 4.

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Contact form setup (optional)

The contact form uses EmailJS. Create `.env.local` in the project root:

```env
NEXT_PUBLIC_SERVICE_ID=your_service_id
NEXT_PUBLIC_TEMPLATE_ID=your_template_id
NEXT_PUBLIC_KEY=your_public_key
```

The EmailJS template should accept `from_name`, `reply_to`, and `message`. Restart the dev server after adding environment variables. Until configured, visitors can use the direct email link.

## Resume

The supplied resume is available at `/resume.pdf`.

## Build

```bash
npm run lint
npm run build
```

## Notes

- Existing project screenshots and live-demo links are retained.
- Portfolio content is based on the supplied resume and existing source files.
- Replace any project demo URL if the deployment changes.
