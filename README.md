# Project

This Project is  a small React + Vite application for viewing PDFs and interacting with a synchronized analysis panel.

## Idea to be Implemented

- Display a PDF on the left and an analysis panel on the right.(pdf stored in public folder)
- Clicking a numbered item in the analysis panel highlights the corresponding text in the PDF and vice versa.

## Tech stack

- React (v19)
- Vite (dev tooling)
- Tailwind CSS (styling helpers)
- react-pdf (PDF rendering)

## Project structure (important files)

- `src/` — application source
  - `components/AnalysisPanel.jsx` — shows analysis items (numbers); clicking an item focuses/highlights the corresponding text region.
  - `components/PdfPanel.jsx` — renders the PDF and exposes highlight logic so the analysis panel and PDF view stay in sync.

## Getting started

### Prerequisites

- Node.js 
- pnpm 

### Install

```bash
pnpm install
```

### To Run

```bash
pnpm run dev
```

## Working

- The `PdfPanel` component uses `react-pdf` to render pages and uses functions/props for highlighting text.

- The `AnalysisPanel` lists numeric items in text. When you click a number, the panel communicates the associated text range or page/coordinate to `PdfPanel`, which then highlights and optionally scrolls the PDF.

- Communication between the two panels is handled through shared state (lifting state to a common parent) or callbacks passed as props — check `src/main.jsx` / `App.jsx` for how state is wired.
