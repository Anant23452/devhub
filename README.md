# DevHub

A Next.js and TypeScript prototype for browsing developer profiles and saving people you would like to connect with.

[Live preview](https://devhub-annt001.vercel.app/) · [Source](https://github.com/Anant23452/devhub)

## Current scope

The developer directory uses a small static dataset in [data/developers.ts](data/developers.ts). You can browse cards, like or pass, open a profile, and view saved likes on the Connections page. Likes are stored in the current browser's local storage.

This repository is a **frontend prototype**. It does not currently implement accounts, a MongoDB database, real connection requests, chat, or shared persistence. The profile and blog sections are placeholders.

## Run locally

Use Node.js 24 and npm.

~~~sh
git clone https://github.com/Anant23452/devhub.git
cd devhub
npm ci
npm run dev
~~~

Open http://localhost:3000. No service credentials are required for the current static-data implementation.

~~~sh
npm run lint
npm run build
npm start
~~~

There is no automated test suite in this repository yet.

## Code map

| Path | Purpose |
| --- | --- |
| [app/developers](app/developers) | Developer browsing and detail pages |
| [app/connections/page.tsx](app/connections/page.tsx) | Saved developer list |
| [components/DeveloperCard.tsx](components/DeveloperCard.tsx) | Reusable developer card |
| [data/developers.ts](data/developers.ts) | Sample developer records |
| [types/developer.ts](types/developer.ts) | TypeScript data model |

**Stack:** Next.js App Router, React, TypeScript, and Tailwind CSS.

## Next work

- Restore and deduplicate saved likes when returning to the directory.
- Replace placeholder pages with a clearly defined profile flow.
- Add tests for persisted likes and empty states.
- Design authenticated server workflows before adding real accounts or connections.

This project was bootstrapped with create-next-app. For the framework, see the [Next.js documentation](https://nextjs.org/docs).
