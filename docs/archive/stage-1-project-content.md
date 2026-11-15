# Historical project content before Stage 1

Preserved for engineering history. These earlier descriptions contain superseded technology and evaluation claims; current project and blog pages are authoritative.

## src/app/work/projects/landslide-detection.mdx

````mdx
---
title: "Landslide Detection Using Deep Learning"
description: Deep learning–based semantic segmentation model for detecting landslides from multispectral satellite imagery using UNet++ with an EfficientNet-b5 encoder.
date: "2025-02-01"
image: "/images/projects/landslide.png"
tags: ["Deep Learning", "Computer Vision", "Semantic Segmentation"]
---

## Overview

This project focuses on detecting landslides from satellite imagery using deep learning-based semantic segmentation.

Due to extreme class imbalance (landslide pixels ≈ 1.9%), the primary evaluation metrics were F1-score and Recall instead of overall Accuracy.

---

## Model Architecture

- UNet++ with EfficientNet-b5 encoder
- Binary segmentation (landslide vs non-landslide)
- Data preprocessing and augmentation applied
- Loss function adjusted for class imbalance

---

## Results

- Accuracy: 0.98+
- High Recall for minority landslide class
- Improved F1-score compared to baseline UNet

---

## Technologies Used

- Python
- TensorFlow / Keras
- NumPy & Pandas
- Matplotlib
- Satellite image datasets

---

## What I Learned

This project improved my understanding of:

- Handling imbalanced datasets
- Semantic segmentation evaluation metrics
- Model optimization strategies
- Real-world AI application in environmental monitoring
````

## src/app/work/projects/alphabet-ai.mdx

````mdx
---
title: Handwritten Alphabet Predictor (A–Z)
description: Browser-based AI system that recognizes handwritten English letters using TensorFlow.js and the EMNIST dataset.
image: /images/projects/alphabet-ai.png
publishedAt: "2026-03-06"
tag: Machine Learning
---

## Live Application

**Live Demo:**  
https://alphabet-ai-mu.vercel.app/

**GitHub Repository:**  
https://github.com/Oghuz20/alphabet-ai

## Overview

The **Handwritten Alphabet Predictor** is a browser-based machine learning application that recognizes handwritten English letters.

Users draw a character on a canvas and the system predicts the corresponding letter using a neural network trained on the **EMNIST ByClass dataset**.

The entire model runs directly in the browser using **TensorFlow.js**, enabling real-time predictions without requiring a backend server.

---

## Key Features

- Interactive canvas for drawing handwritten letters
- Real-time AI-powered predictions
- Case-insensitive recognition (handles uppercase and lowercase)
- Top-3 prediction probabilities
- Debug visualization of the 28×28 input image
- Fully client-side inference using TensorFlow.js

---

## Technical Approach

The model was trained on the **EMNIST ByClass dataset**, which contains both uppercase and lowercase handwritten characters.

The dataset produces **52 classes (A–Z and a–z)**.

To build a case-insensitive classifier, the application merges probabilities:


P(letter) = P(uppercase) + P(lowercase)


This results in **26 final output classes**.

---

## Preprocessing Pipeline

User drawings from a browser canvas differ from EMNIST images, so several preprocessing steps are applied before inference:

- Centering and resizing drawings to **28×28 pixels**
- Grayscale conversion and pixel inversion
- Binarization to remove noise
- Center-of-mass alignment
- Orientation correction to match EMNIST formatting

These transformations ensure that user drawings match the training data distribution.

---

## Technology Stack

- Next.js (App Router)
- TypeScript
- TensorFlow.js
- HTML Canvas API
- Vercel Deployment

---


````

## src/app/blog/posts/landslide-ai.mdx

````mdx
---
title: "Landslide Detection Using Deep Learning"
description: "How I built a semantic segmentation model for landslide detection from satellite imagery."
publishedAt: "2025-02-15"
image: "/images/projects/landslide.png"
tag: "Computer Vision"
---
## Introduction

Landslides are dangerous natural disasters that cause environmental and economic damage. Early detection can help reduce risk and improve disaster response planning.

In this project, I developed a deep learning model to detect landslides from satellite imagery using semantic segmentation.

---

## Problem

The main challenge was extreme class imbalance.

Only about 1.9% of pixels represented landslides, while the rest were background. Because of this, accuracy was not a reliable metric.

Instead, I focused on:

- F1 Score
- Recall
- Precision

---

## Model Architecture

I used:

- **UNet++** architecture  
- EfficientNet-b5 encoder  
- Binary segmentation output  
- Data augmentation  
- Loss function adjusted for imbalance  

---

## Results

The model achieved:

- Accuracy: ~0.98  
- Improved F1-score compared to baseline UNet  
- Strong recall performance for minority class  

---

## What I Learned

This project helped me understand:

- Handling imbalanced datasets  
- Evaluation metrics in segmentation  
- Deep learning optimization  
- Real-world environmental AI applications  

---

## Conclusion

AI-based satellite monitoring can significantly improve natural disaster detection systems.

This project represents my interest in combining deep learning with environmental sustainability challenges.
````

## src/app/blog/posts/alphabet-ai.mdx

````mdx
---
title: "Building a Handwritten Alphabet AI with TensorFlow.js"
description: "Deploying a neural network in the browser to recognize handwritten letters using EMNIST and TensorFlow.js."
image: "/images/projects/alphabet-ai.png"
publishedAt: "2026-03-06"
tag: "Machine Learning"
---

## Introduction

Deploying machine learning models directly in the browser is becoming increasingly practical thanks to **TensorFlow.js**.

In this project, I built a handwritten alphabet recognition system that runs entirely on the client side.

Users draw a character on a canvas, and the model predicts the corresponding letter in real time.

---
## Try the Application

Live Demo:  
https://alphabet-ai-mu.vercel.app/

GitHub Repository:  
https://github.com/Oghuz20/alphabet-ai

## Dataset

The model was trained on the **EMNIST ByClass dataset**, which contains handwritten characters from A–Z and a–z.

Because the dataset produces **52 classes**, the application merges uppercase and lowercase probabilities to produce a **case-insensitive classifier with 26 outputs**.

---

## Real-World Challenge: Canvas vs Dataset

User drawings differ significantly from the dataset images.

To solve this, a preprocessing pipeline was implemented:

- Center-of-mass alignment
- Binarization
- Rescaling to 28×28
- Pixel inversion
- Orientation correction

These steps ensure that the input distribution matches the training data.

---

## Deployment

The model runs entirely in the browser using **TensorFlow.js**, eliminating the need for a backend server.

The application is deployed using **Vercel** and automatically updates whenever changes are pushed to GitHub.


````

