import { getApps, initializeApp } from 'firebase/app'
import { getAuth } from 'firebase/auth'
import { getFirestore } from 'firebase/firestore'
import { get, getDatabase, ref, remove, set } from 'firebase/database'
import type { Movie } from '../types/Movie'

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  databaseURL: import.meta.env.VITE_FIREBASE_DATABASE_URL,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID,
}

const requiredEnvironmentVariables = [
  ['VITE_FIREBASE_API_KEY', firebaseConfig.apiKey],
  ['VITE_FIREBASE_DATABASE_URL', firebaseConfig.databaseURL],
  ['VITE_FIREBASE_PROJECT_ID', firebaseConfig.projectId],
  ['VITE_FIREBASE_APP_ID', firebaseConfig.appId],
] as const

const missingEnvironmentVariables = requiredEnvironmentVariables
  .filter(([, value]) => !value)
  .map(([name]) => name)

if (missingEnvironmentVariables.length > 0) {
  throw new Error(
    `Firebase configuration is missing: ${missingEnvironmentVariables.join(', ')}.`,
  )
}

const existingDefaultApp = getApps().find((app) => app.name === '[DEFAULT]')
const firebaseApp = existingDefaultApp ?? initializeApp(firebaseConfig)

export const auth = getAuth(firebaseApp)
export const db = getFirestore(firebaseApp)
export const database = getDatabase(firebaseApp)

function operationError(action: string, error: unknown): Error {
  const details = error instanceof Error ? error.message : 'Unknown error.'

  if (details.includes('PERMISSION_DENIED')) {
    return new Error(
      `Could not ${action}: Firebase Realtime Database denied access. Check the database Rules to allow this app to write favourites.`,
    )
  }

  return new Error(`Could not ${action}: ${details}`)
}

function validateUserId(userId: string): string {
  const cleanedUserId = userId.trim()

  if (!cleanedUserId) {
    throw new Error('A user ID is required to manage favourite movies.')
  }

  return cleanedUserId
}

export async function addFavourite(
  userId: string,
  movie: Movie,
): Promise<void> {
  const cleanedUserId = validateUserId(userId)

  if (!movie.imdbID.trim()) {
    throw new Error('Cannot add this favourite because the movie has no IMDb ID.')
  }

  try {
    await set(
      ref(database, `users/${cleanedUserId}/favourites/${movie.imdbID.trim()}`),
      movie,
    )
  } catch (error) {
    throw operationError('add the favourite movie', error)
  }
}

export async function removeFavourite(
  userId: string,
  imdbID: string,
): Promise<void> {
  const cleanedUserId = validateUserId(userId)

  if (!imdbID.trim()) {
    throw new Error('Cannot remove this favourite because the IMDb ID is empty.')
  }

  try {
    await remove(
      ref(database, `users/${cleanedUserId}/favourites/${imdbID.trim()}`),
    )
  } catch (error) {
    throw operationError('remove the favourite movie', error)
  }
}

export async function getFavourites(userId: string): Promise<Movie[]> {
  const cleanedUserId = validateUserId(userId)

  try {
    const snapshot = await get(
      ref(database, `users/${cleanedUserId}/favourites`),
    )

    if (!snapshot.exists()) {
      return []
    }

    return Object.values(snapshot.val() as Record<string, Movie>)
  } catch (error) {
    throw operationError('load favourite movies', error)
  }
}
