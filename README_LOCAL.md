# StudyInk

**Turn any Android phone into a premium digital writing tablet.**

StudyInk lets students watch videos, PDFs, or online courses on a laptop while writing naturally on an Android phone. Handwritten strokes are streamed in real‑time to the laptop, providing an iPad‑like experience without expensive hardware.

## Quick Start

```bash
# Clone the repository
git clone https://github.com/amitkumarbharti-1234/studyink.git
cd studyink

# Install dependencies (root + apps)
npm ci
cd frontend && npm ci && cd ..
cd backend && npm ci && cd ..

# Set up environment variables (copy .env.example → .env)
cp .env.example .env

# Run locally with Docker Compose
docker compose -f docker-compose.yml up --build
```

For detailed setup instructions, see `docs/installation.md`.

## License

MIT © 2026 Amit Kumar Bharti
