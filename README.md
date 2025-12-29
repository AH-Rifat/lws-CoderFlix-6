# CoderFlix

A simple video streaming application built with Next.js. Users can watch videos and see a list of similar videos.

## Product Features

- Watch a video.
- See a list of similar videos.
- Responsive design.

## Tech Stack

- Next.js 14.2.35
- React 18
- Tailwind CSS 3.4.1

## Running Locally

1.  Clone the repository.
2.  Install dependencies:
    ```bash
    npm install
    ```
3.  Run the development server:
    ```bash
    npm run dev
    ```
4.  Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## Component Tree Structure

```
app/
├── layout.js
├── page.js
├── components/
│   ├── Header.js
│   ├── SimilarVideos.js
│   └── VideoCard.js
└── video/
    └── [slug]/
        └── page.js
```

## Live Demo Link Here

[Link to Live Demo](https://lws-coderflix-6.netlify.app/)
