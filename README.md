# Oghuz Hasanli – AI & Machine Learning Portfolio

This repository contains the source code for my personal portfolio website.

The portfolio presents my projects, experience, and technical interests in artificial intelligence, machine learning, and computer vision.

## 🌐 Live Portfolio
You can view the deployed portfolio here: https://oghuz20.vercel.app

## 🧠 Featured Projects

### Landslide Detection Using Deep Learning

A graduation thesis on pixel-level landslide segmentation using U-Net++ on
14-channel Landslide4Sense imagery and terrain data. The recorded test F1 is 0.6937.

GitHub Repository:
https://github.com/Oghuz20/Landslide-Detection-Satellite-AI

### CrisisAlign — Multimodal Crisis Analysis

Collaborative research using BERTweet and CLIP for humanitarian category classification
and text–image disagreement ranking on crisis-related posts.

[CrisisAlign repository](https://github.com/Oghuz20/CrisisAlign)

### PDF Document Intelligence

RAG-powered PDF question answering with page-level source citations. The complete
Next.js/FastAPI application runs locally with Docker Compose. Its portfolio page
includes the real application screenshot, a recorded walkthrough, and a clearly labeled
precomputed example that needs no RAG backend or API key.

GitHub: https://github.com/Oghuz20/energy-environment-rag

### GeoVision AI — Satellite Image Analysis & Change Detection

Land-cover segmentation and analysis of estimated change between 2021 and 2026 using
Sentinel-2 imagery and ESA WorldCover labels. The project received the Azercosmos Best
AI Model category award in 2026.

[GeoVision AI repository](https://github.com/Oghuz20/geovision-ai) · [Streamlit dashboard](https://geovision-ai-baku.streamlit.app/)

## Additional projects

### Handwritten Alphabet Recognition (A–Z)

TensorFlow CNN handwriting recognition with TensorFlow.js browser inference, canvas input, and top-three case-insensitive predictions.

GitHub: https://github.com/Oghuz20/alphabet-ai

Live demo: https://alphabet-ai-mu.vercel.app/

## ⚙️ Technologies Used

* Python
* Machine Learning
* Deep Learning
* Computer Vision
* Next.js
* React
* MDX
* Vercel Deployment

## 📌 About Me

I am an AI & Machine Learning Engineer with a background in Process Automation Engineering.
My work includes computer vision, geospatial analysis, multimodal AI, and retrieval-augmented generation.

## 📬 Contact

LinkedIn
https://linkedin.com/in/oghuzhasanli

GitHub
https://github.com/Oghuz20

Portfolio
https://oghuz20.vercel.app

## Local development and checks

Use the existing pnpm lockfile and installed dependencies. From the repository root:

```powershell
pnpm dev
pnpm typecheck
pnpm lint
pnpm test
pnpm validate:content
pnpm build
```

Primary case studies come from local MDX; GitHub statistics are optional and fail
independently. Public page content is server-rendered. The existing password mechanism
is checked by the server before protected page content is returned; it is not a complete
production authentication system. Gallery is hidden while it has no content.

Metadata supports legacy `description`, `image`, and `date` fields. Current pages use
`summary` and `publishedAt`; an absent date remains absent. Existing publication dates
are retained and do not represent thesis completion dates. Previous project narratives
are preserved in `docs/archive/stage-1-project-content.md`.

The PDF example imports the unchanged synthetic Q&A data into a small client component.
It displays one authored question/answer/citation and makes no AI or backend calls.
Approved screenshot/video assets and the synthetic PDF are copied byte-for-byte from
the RAG repository. Project ordering is explicit and does not invent publication dates.
