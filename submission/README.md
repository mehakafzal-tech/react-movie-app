# React Movie Application

Minimal React and TypeScript application powered by Vite.

## Overview

This is a movie browsing application built with React and TypeScript. It uses OMDb for movie information and Firebase for sign-in and favourites.

## Features

- Browse a randomly selected grid of movies.
- Search for movies and view their titles, years, types and posters.
- Create an account, log in and log out with Firebase Authentication.
- Save and remove favourites under the signed-in user's profile in Firebase Realtime Database.
- Navigate between Home, Favourites and Login using React Router.

## Technologies

- React, TypeScript and Vite
- CSS for the layout, movie cards and forms
- OMDb API for movie search
- Firebase Authentication and Realtime Database for accounts and favourites

## Running locally

Run these commands from the project root, where `package.json` is located.

```sh
npm install
```

Create a `.env` file in the project root. Use `.env.example` as a guide for the Firebase settings and add `VITE_OMDB_API_KEY` for OMDb. Enter the values from your own projects. Enable email and password authentication and configure Realtime Database access for signed-in users in Firebase.

Start the development server

```sh
npm run dev
```

Open the local address printed by Vite in your browser.

- `npm install` installs dependencies.
- `npm run dev` starts the development server.
- `npm run build` creates a production build.

The project also provides `npm run lint` and `npm run preview`.
