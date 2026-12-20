---
title: Baklay Butuan
description: A travel directory, review and booking platform for Butuan City. Visitors can browse places, save them, book, and leave reviews.
role: Backend developer and repository owner, in a team of two
year: 2026
order: 1
img: ../../assets/projects/baklay-butuan.png
img_alt: Login page of Baklay Butuan, with its boat logo on a light green background
tags:
  - TypeScript
  - NestJS
  - Prisma
  - PostgreSQL
links:
  - label: Live site
    url: https://baklay-butuan-snowy.vercel.app
  - label: Code
    url: https://github.com/apagari/baklay-butuan
---

## What it does

Baklay Butuan lists tourist spots, hotels, cafes and restaurants in Butuan City. Clients can search the listings, save places, book, send inquiries and write reviews with photos. Establishments manage their own listings and answer the bookings and messages they receive.

## My part

Two of us built the backend, and each of us owned different modules. Mine were:

- the project setup, database schema and first migration
- image storage, including a check that an uploaded file really is an image
- categories, establishment listings and cover photos
- reviews, with their photos and rating labels

I also owned the GitHub repository and looked after the deployment on Render and Supabase. My teammate built login, saved places, bookings, inquiries and user profiles.

![API documentation listing the first health, auth and users endpoints](../../assets/projects/baklay-butuan-api.png)

## How it fits together

A Nuxt website sends requests to the NestJS API. The API checks who is asking, then reads or writes a PostgreSQL database through Prisma. Images are kept in Supabase Storage.
