# Manual Improvements

## What I can verify

The local Git history has only an initial commit. The development conversation shows changes I requested and changes AI made. I cannot verify that I personally edited the code for those changes, so I have not counted them as manual improvements.

## Improvements made with AI

### Search on the Home page

- The first Home view request included a search input, while the Header already had one.
- I noticed the duplicate input and asked to keep the search in the Header.
- AI updated the implementation to use the Header search.
- This made the interface simpler and gave users one place to search.

### Favourites navigation

- The Favourites view existed, but the app did not have a route to display it.
- I reported that saved movies were not appearing when I selected Favourites.
- AI added the route in `App.tsx`.
- This allowed the app to open the Favourites screen and load the saved movies.

### Login navigation

- The Header did not initially show a Login link.
- I asked for Login to appear beside Home and Favourites.
- AI added the link for signed-out visitors.
- This made the login form easier to find.

## Manual improvements to complete

These are suggestions only. They are pending until I make and review the changes myself. After completing each one, I can record what I changed and how I checked it.

### 1. Improve the movie card poster fallback — Pending

- **Original issue:** The card shows a placeholder for `N/A` posters, but an image link can also fail to load.
- **What to review:** Open a movie with an unavailable image and look at the card.
- **Manual change to make:** Update `MovieCard.tsx` to show the existing placeholder when an image fails to load.
- **Expected benefit:** Cards remain readable when a poster link breaks.

### 2. Improve the empty search message — Pending

- **Original issue:** The Home page uses a general message when there are no movies to display.
- **What to review:** Read the message after a search with no results and decide whether it helps the user.
- **Manual change to make:** Update the Home view and its state as needed to show a clear message for an empty search result.
- **Expected benefit:** Users can tell when a search has finished without finding a match.

### 3. Adjust navigation for small screens — Pending

- **Original issue:** The Header has a row of links and a search form, which may feel crowded on a narrow screen.
- **What to review:** Resize the browser and check the navigation and search form.
- **Manual change to make:** Adjust the spacing or wrapping in `Header.css` based on what I see.
- **Expected benefit:** Navigation is easier to use on smaller screens.
