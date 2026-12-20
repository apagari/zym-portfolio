---
title: Color Identifier
description: A computer vision project that finds everyday objects and names their colors, made for people with colorblindness.
role: Model training and evaluation, in a team of four
year: 2026
order: 2
img: ../../assets/projects/color-identifier.png
img_alt: Line chart of detection accuracy over 40 epochs for three training runs. The final run scores highest and the first run lowest.
tags:
  - Python
  - YOLOv8
links:
  - label: Code
    url: https://github.com/jerlynmaki/color-identifier-cv
---

## What it does

The program detects an object through a webcam, photo or video, then names its main colors with their share of the object. The goal is to give people with colorblindness a color name they don't have to guess.

## My part

I trained and evaluated the YOLOv8s model that finds the objects. I wrote the training and evaluation scripts, ran the training on Google Colab and explained the results in our documentation. My teammates handled the dataset, the color naming and app, and the final documentation and video.

## What I learned

My first training run got worse almost immediately. I suspected the learning rate was too high, so I lowered it, then also froze the first 10 layers of the model. The validation score (mAP50) went from 0.317 in the first run to 0.577 in the final one.

The result is still moderate. The model finds a little under 6 in 10 objects, and books and handbags are its weakest classes. The original pretrained model also scored higher than mine on the same images, which it had already seen in its own training.
