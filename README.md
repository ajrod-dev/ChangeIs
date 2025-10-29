# React + TypeScript + Vite Dog API Project

This project is a minimal React application built with TypeScript and Vite.

## Overview

- Displays a random dog image fetched from the [Dog CEO API](https://dog.ceo/dog-api/).
- Each time you click the dog image, a new random dog photo loads.
- The breed name is extracted from the image URL and displayed prominently.
- Uses Axios for API requests.
- Environment variable is used to securely store the API URL

## Setup

1. Clone the repository
2. Create a `.env.local` file in the root directory with the following content:
VITE_DOG_API_URL=https://dog.ceo/api/breeds/image/random

3. Run `npm install` to install dependencies
4. Run `npm run dev` to start the local development server

## Features

- React functional components with hooks (`useState` and `useEffect`)
- TypeScript interface to define the API response type
- Clickable image to fetch new image on demand
- Simple environment variable management via Vite



