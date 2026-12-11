# Movie Management API #

This API allows you to manage movies, genres, directors, actors, movie cast and reviews.

The API is available at `http://localhost:3000`

## Table of Contents ##

- [Installation](#installation)
  - [Requirements](#requirements)
  - [1. Get the project](#1-get-the-project)
  - [2. Install the packages](#2-install-the-packages)
  - [3. Set up Firebase](#3-set-up-firebase)
  - [4. Add your keys](#4-add-your-keys)
  - [5. Start the API](#5-start-the-api)
  - [6. Check the connection](#6-check-the-connection)
  - [7. Try it in Postman](#7-try-it-in-postman)
  - [Scripts](#scripts)
  - [Common problems](#common-problems)
- [Endpoints](#endpoints)
  - [Status](#status)
- [Path Parameters](#path-parameters)
- [Query Parameters](#query-parameters)
- [Movies](#movies)
  - [List of movies](#list-of-movies)
  - [Get a single movie](#get-a-single-movie)
  - [Get the cast of a movie](#get-the-cast-of-a-movie)
  - [Get the reviews of a movie](#get-the-reviews-of-a-movie)
  - [Add a movie](#add-a-movie)
  - [Update a movie](#update-a-movie)
  - [Change some fields of a movie](#change-some-fields-of-a-movie)
  - [Delete a movie](#delete-a-movie)
- [Genres](#genres)
  - [List of genres](#list-of-genres)
  - [Get a single genre](#get-a-single-genre)
  - [Add a genre](#add-a-genre)
  - [Update a genre](#update-a-genre)
  - [Delete a genre](#delete-a-genre)
- [Directors and Actors](#directors-and-actors)
- [Cast](#cast)
  - [List of cast entries](#list-of-cast-entries)
  - [Get a single cast entry](#get-a-single-cast-entry)
  - [Add an actor to a movie](#add-an-actor-to-a-movie)
  - [Update a cast entry](#update-a-cast-entry)
  - [Delete a cast entry](#delete-a-cast-entry)
- [Reviews](#reviews)
  - [List of reviews](#list-of-reviews)
  - [Get a single review](#get-a-single-review)
  - [Add a review](#add-a-review)
  - [Update a review](#update-a-review)
  - [Delete a review](#delete-a-review)
- [Maintenance](#maintenance)
- [IDs](#ids)
- [API Authentication](#api-authentication)
- [Ownership](#ownership)
  - [Set the owner of movies](#set-the-owner-of-movies)
- [Responses and errors](#responses-and-errors)

---

## Installation ##

### Requirements ###

- Node.js 20 or newer (download the LTS version at https://nodejs.org). Check with `node --version`.
- npm (it comes with Node.js). Check with `npm --version`.
- A Google account, to use Firebase (https://console.firebase.google.com).
- Postman, to test the API (https://www.postman.com/downloads).

### 1. Get the project ###

Download the project (`Bamba_IM_SIA.zip`) and extract it. Open the folder that has `server.js` and `package.json` inside (in VS Code: File > Open Folder).

Or with Git:

```
git clone https://github.com/<your-username>/Bamba_IM_SIA.git
cd Bamba_IM_SIA
```

### 2. Install the packages ###

In the terminal, inside the folder with `package.json`:

```
npm install
```

This creates the `node_modules` folder (express, cors, dotenv and firebase-admin).

### 3. Set up Firebase ###

1. Go to https://console.firebase.google.com and click **Create a project**.
2. **Build > Firestore Database > Create database** (choose a location, start in test mode).
3. **Build > Authentication > Get started > Sign-in method > Email/Password > Enable > Save**.
4. In **Authentication > Users**, click **Add user** and enter an email and a password. You will use them to log in to the API.

### 4. Add your keys ###

**Service account key (the API uses it to reach Firestore):**

1. In Firebase, click the gear icon, then **Project settings > Service accounts**.
2. Click **Generate new private key** and download the `.json` file.
3. Rename it to `serviceAccountKey.json` and put it in the `credentials` folder.

**Web API key (for login):**

1. In **Project settings > General**, copy the **Web API Key** (it starts with `AIza`).
2. Copy `.env.example` and name the copy `.env` (next to `server.js`).
3. Write your key in it, with no quotes and no spaces:

```
FIREBASE_API_KEY=your_web_api_key
```

Optional settings in `.env`: `PORT` (default 3000) and `CORS_ORIGIN` (for example `http://localhost:5173`, to allow only your website).

Never share, zip, upload or commit `serviceAccountKey.json` and `.env`. They are already listed in `.gitignore`.

### 5. Start the API ###

```
npm start
```

You should see:

```
Server running at http://localhost:3000
```

Open `http://localhost:3000` in the browser. It shows `SIA101 REST API Server is running!`. Use `npm run dev` to restart the server automatically when you change a file.

### 6. Check the connection ###

```
npm run test:firestore
```

It checks that the API can reach your Firestore database.

### 7. Try it in Postman ###

1. `POST http://localhost:3000/api/auth/login` with the body `{"email":"your-email","password":"your-password"}`. Copy the `idToken`.
2. In the next requests that add, change or delete data, open **Authorization**, choose **Bearer Token** and paste the `idToken` (it lasts 1 hour).
3. `GET http://localhost:3000/api/movies` shows the movies (no token needed).

### Scripts ###

| Command | What it does |
|---|---|
| `npm start` | Starts the API |
| `npm run dev` | Starts the API and restarts it when a file changes |
| `npm run test:firestore` | Checks the connection to Firestore |
| `npm run set-owner -- <email> --all` | Makes the user the owner of the movies (see Ownership) |

### Common problems ###

| Problem | Fix |
|---|---|
| `'git' / 'npm' is not recognized` | Install Git or Node.js, then close and open the terminal again |
| `Cannot find module 'dotenv'` (or another package) | Run `npm install` in the folder with `package.json` |
| `Cannot find module '...serviceAccountKey.json'` | The key is missing or has another name. It must be `credentials/serviceAccountKey.json` |
| `UNAUTHENTICATED` / code 16 | The key is old or deleted. Generate a new private key in Firebase |
| `EADDRINUSE` (port in use) | An old server is still running. Run `taskkill /F /IM node.exe` (Windows), then `npm start` |
| Login returns 500 | `FIREBASE_API_KEY` is missing in `.env`. Save the file and restart the server |
| Login returns 401 "Wrong email or password" | The user does not exist in Authentication > Users, or the password is wrong |
| `npm` says `package.json` was not found | The terminal is in the wrong folder. Go into the folder that has `server.js` |

---

## Endpoints ##

### Status ###

GET `/`

Returns the status of the API and the list of available endpoints.

Example response
```
{
  "message": "SIA101 REST API Server is running!",
  "status": "Online",
  "endpoints": ["/api/movies", "/api/genres", "/api/directors", "/api/actors", "/api/cast", "/api/reviews"]
}
```

---

## Path Parameters ##

A path parameter is a value inside the URL. It is the number ID of one record. There are six, one for each resource.

| Path parameter | Resource | Example | Used in |
|---|---|---|---|
| `:movieId` | Movie | `/api/movies/3` | GET, PUT, PATCH, DELETE `/api/movies/:movieId`, GET `/api/movies/:movieId/cast`, GET `/api/movies/:movieId/reviews` |
| `:genreId` | Genre | `/api/genres/1` | GET, PUT, PATCH, DELETE `/api/genres/:genreId` |
| `:directorId` | Director | `/api/directors/24` | GET, PUT, PATCH, DELETE `/api/directors/:directorId` |
| `:actorId` | Actor | `/api/actors/10` | GET, PUT, PATCH, DELETE `/api/actors/:actorId` |
| `:movieActorId` | Cast entry (an actor in a movie) | `/api/cast/5` | GET, PUT, PATCH, DELETE `/api/cast/:movieActorId` |
| `:reviewId` | Review | `/api/reviews/8` | GET, PUT, PATCH, DELETE `/api/reviews/:reviewId` |

Rules:

- The value is a whole number, the same number as `movieId`, `genreId`, `directorId`, `actorId`, `movieActorId` or `reviewId` in the record.
- To find an ID, use the list endpoint of the resource. Example: `GET /api/genres` returns every genre with its `genreId`.
- If no record has that ID, the API answers status code 404 (for example "Genre not found.").
- Path parameters are for one record only. They are not used when you add a record (POST).

Example
```
GET /api/movies/3
GET /api/movies/3/cast
PATCH /api/genres/1
DELETE /api/reviews/8
```

---

## Query Parameters ##

A query parameter is a filter written after a `?` at the end of the URL: `?name=value`. Join more than one with `&`. Query parameters are used only with GET lists, they are optional, and no token is needed.

| Endpoint | Query parameter | Type | What it does |
|---|---|---|---|
| `GET /api/movies` | `title` | Text | Movies whose title contains the text (not case sensitive) |
| `GET /api/movies` | `genreId` | Number | Movies that have that genre (a movie can have more than one genre) |
| `GET /api/movies` | `directorId` | Number | Movies of that director |
| `GET /api/movies` | `search` | Text | Movies whose title, genre name, director name or any actor in the cast contains the text (not case sensitive) |
| `GET /api/cast` | `movieId` | Number | Only the cast of that movie |
| `GET /api/cast` | `actorId` | Number | Only the movies of that actor |
| `GET /api/reviews` | `movieId` | Number | Only the reviews of that movie |

`GET /api/genres`, `GET /api/directors` and `GET /api/actors` have no query parameters. They always return the full list.

Rules:

- When you use more than one query parameter, the movie must match all of them.
- A query parameter that matches nothing returns an empty list `[]`, not an error.
- A query parameter that the endpoint does not know is ignored. Do not send an empty value (for example `?genreId=`), because it matches nothing.
- Text with spaces must be written with `%20` or `+` (Postman does this for you in the **Params** tab).

Examples
```
GET /api/movies?title=la
GET /api/movies?genreId=10
GET /api/movies?directorId=24
GET /api/movies?search=nolan
GET /api/movies?genreId=10&directorId=24
GET /api/cast?movieId=3
GET /api/cast?actorId=10
GET /api/reviews?movieId=3
```

In Postman: open the **Params** tab, write the name in **Key** (for example `genreId`) and the value in **Value** (for example `10`). The URL updates by itself.

---
Database Collections

The data is saved in Firebase Firestore. Each resource has its own collection, and each record is a document. The document ID is the number ID as text (for example the movie with movieId 3 is the document 3 in the movies collection).

Collection	Resource	ID field
movies	Movies	movieId
genres	Genres	genreId
directors	Directors	directorId
actors	Actors	actorId
movieActors	Cast (actor in a movie)	movieActorId
reviews	Reviews	reviewId
counters	Helper collection for the ID numbers	-

To see them: Firebase console > Firestore Database > Data.
## Movies ##

### List of movies ###

GET `/api/movies`

Returns a list of movies. No authentication needed.

Optional query parameters:

- title: movies whose title contains the text (not case sensitive)
- genreId: only movies that have that genre (a movie can have more than one genre)
- directorId: only movies of that director
- search: searches the movie title, genre name, director name or any actor in the cast

Example
```
GET /api/movies?search=nolan
```

### Get a single movie ###

GET `/api/movies/:movieId`

Retrieve detailed information about a movie. No authentication needed.

The response includes `canEdit` (true if the logged-in user owns the movie).

### Get the cast of a movie ###

GET `/api/movies/:movieId/cast`

Returns the cast entries of the movie. Each entry includes the actor's details. No authentication needed.

### Get the reviews of a movie ###

GET `/api/movies/:movieId/reviews`

Returns the reviews of the movie, the number of reviews (`count`) and the `average` rating. No authentication needed.

### Add a movie ###

POST `/api/movies`

Allows you to add a new movie. Requires authentication.

The request body needs to be in JSON format and include the following properties:

 - `title` - String - Required
 - `releaseYear` - Integer (1888 to 2100) - Required
 - `genreId` - Integer, or a list of integers when the movie has more than one genre, for example `[1, 2]` - Required (every genre must exist)
 - `directorId` - Integer - Required (the director must exist)
 - `duration` - Number, in minutes (more than 0) - Required
 - `rating` - Number (0 to 10) - Required
 - `receivedOscar` - Boolean - Optional (default `false`)
 - `description` - String - Optional
 - `posterURL` - String (web link) - Optional
 - `trailerUrl` - String (web link) - Optional

Example
```
POST /api/movies
Authorization: Bearer <YOUR TOKEN>

{
  "title": "La La Land",
  "releaseYear": 2016,
  "genreId": 1,
  "directorId": 1,
  "duration": 128,
  "rating": 8,
  "receivedOscar": true,
  "description": "A jazz musician and an actress chase their dreams."
}
```

The response body will contain the new movie and its `movieId`. `genreId` is always returned as a list, for example `[1, 2]`. The response also has `genreIds`, a read-only copy of the same list (it is not saved in the database). The response also shows the owner: `userId` and `userEmail`.

Example with two genres
```
POST /api/movies
Authorization: Bearer <YOUR TOKEN>

{
  "title": "La La Land",
  "releaseYear": 2016,
  "genreId": [1, 2],
  "directorId": 1,
  "duration": 128,
  "rating": 8
}
```

### Update a movie ###

PUT `/api/movies/:movieId`

Replaces the data of a movie. Send all the required properties (same as Add a movie). Requires authentication. Only the user who added the movie can update it.

### Change some fields of a movie ###

PATCH `/api/movies/:movieId`

Updates only the properties you send. Requires authentication. Only the user who added the movie can change it.

Example
```
PATCH /api/movies/1
Authorization: Bearer <YOUR TOKEN>

{
  "rating": 9.5
}
```

### Delete a movie ###

DELETE `/api/movies/:movieId`

Delete an existing movie. Its cast entries and reviews are deleted too. Requires authentication. Only the user who added the movie can delete it.

The request body needs to be empty.

Example
```
DELETE /api/movies/1
Authorization: Bearer <YOUR TOKEN>
```

---

## Genres ##

### List of genres ###

GET `/api/genres`

### Get a single genre ###

GET `/api/genres/:genreId`

### Add a genre ###

POST `/api/genres`. Requires authentication.

 - `genreName` - String - Required (must be unique)
 - `description` - String - Optional

Example
```
POST /api/genres
Authorization: Bearer <YOUR TOKEN>

{
  "genreName": "Musical",
  "description": "Films with songs and dance"
}
```

### Update a genre ###

PUT `/api/genres/:genreId` (send all properties) or PATCH `/api/genres/:genreId` (send only what changes). Requires authentication.

### Delete a genre ###

DELETE `/api/genres/:genreId`. Requires authentication.

A genre that is still used by a movie (as one of its genres) cannot be deleted (409).

---

## Directors and Actors ##

Directors and actors have the same endpoints and the same properties.

| Resource | Base path |
|---|---|
| Directors | `/api/directors` |
| Actors | `/api/actors` |

| Method | Path | Authentication |
|---|---|---|
| GET | `/api/directors` or `/api/actors` | No |
| GET | `/api/directors/:directorId` or `/api/actors/:actorId` | No |
| POST | `/api/directors` or `/api/actors` | Yes |
| PUT | `/api/directors/:directorId` or `/api/actors/:actorId` | Yes |
| PATCH | `/api/directors/:directorId` or `/api/actors/:actorId` | Yes |
| DELETE | `/api/directors/:directorId` or `/api/actors/:actorId` | Yes |

Properties of the request body:

 - `firstName` - String - Required
 - `lastName` - String - Required
 - `nationality` - String - Required
 - `birthyear` - Integer (1850 to 2100) - Required
 - `photoURL` - String (web link) - Optional

The same first and last name cannot be added twice (409). A person who is still used by a movie or a cast entry cannot be deleted (409).

Example
```
POST /api/directors
Authorization: Bearer <YOUR TOKEN>

{
  "firstName": "Damien",
  "lastName": "Chazelle",
  "nationality": "American",
  "birthyear": 1985
}
```

---

## Cast ##

The cast links an actor to a movie, with the character the actor plays.

### List of cast entries ###

GET `/api/cast`

Optional query parameters:

- movieId: only the cast of that movie
- actorId: only the movies of that actor

### Get a single cast entry ###

GET `/api/cast/:movieActorId`

### Add an actor to a movie ###

POST `/api/cast`. Requires authentication. Only the user who added the movie can add cast.

 - `movieId` - Integer - Required (the movie must exist)
 - `actorId` - Integer - Required (the actor must exist)
 - `characterName` - String - Required

Example
```
POST /api/cast
Authorization: Bearer <YOUR TOKEN>

{
  "movieId": 1,
  "actorId": 1,
  "characterName": "Sebastian"
}
```

The same actor cannot be added to the same movie twice (409).

### Update a cast entry ###

PUT or PATCH `/api/cast/:movieActorId`. Requires authentication. Only `characterName` can change.

Example
```
PATCH /api/cast/1
Authorization: Bearer <YOUR TOKEN>

{
  "characterName": "Seb"
}
```

### Delete a cast entry ###

DELETE `/api/cast/:movieActorId`. Requires authentication.

---

## Reviews ##

### List of reviews ###

GET `/api/reviews`

Optional query parameter:

- movieId: only the reviews of that movie

### Get a single review ###

GET `/api/reviews/:reviewId`

### Add a review ###

POST `/api/reviews`. Requires authentication.

 - `movieId` - Integer - Required (the movie must exist)
 - `reviewerName` - String - Required
 - `rating` - Integer (1 to 10) - Required
 - `comment` - String - Optional

The review date is set by the server.

Example
```
POST /api/reviews
Authorization: Bearer <YOUR TOKEN>

{
  "movieId": 1,
  "reviewerName": "Juan",
  "rating": 9,
  "comment": "Great movie!"
}
```

### Update a review ###

PUT or PATCH `/api/reviews/:reviewId`. Requires authentication. `reviewerName`, `rating` and `comment` can change. The movie of a review cannot change.

### Delete a review ###

DELETE `/api/reviews/:reviewId`. Requires authentication.

---

## Maintenance ##

Both endpoints need authentication and an empty request body.

POST `/api/admin/migrate-legacy`

Updates old movie records to the current format.

POST `/api/admin/remove-duplicates`

Removes duplicate records. It never deletes a movie owned by another user.

---

## IDs ##

Every record has a number ID (`movieId`, `genreId`, `directorId`, `actorId`, `movieActorId`, `reviewId`). You never send it when you add a record, because the API gives it:

- The new ID is the highest ID that exists now + 1.
- If you delete the last records, their numbers are used again. Example: the last movie is 23, you add one more, it gets 24 (even if you deleted 24 to 30 before).
- Gaps in the middle are not filled. If 22 is missing but 23 exists, the next ID is 24.
- If you send an ID in the body, it is ignored.

---

## API Authentication ##

To add, change or delete data, you need an access token. Reading data (GET) does not need a token.

This API does not register new accounts. First create a user in the Firebase console (Authentication > Users > Add user, with an email and a password), then log in:

POST `/api/auth/login`

The request body needs to be in JSON format and include the following properties:

 - `email` - String - Required
 - `password` - String - Required

Example

```
{
  "email": "user@example.com",
  "password": "your-password"
}
```

The response body will contain the access token (`idToken`). The access token is valid for 1 hour. After that, log in again.

Example response
```
{
  "message": "Login successful",
  "email": "user@example.com",
  "idToken": "eyJhbGciOi...",
  "refreshToken": "...",
  "expiresIn": 3600
}
```

Send the token in every request that needs authentication:
```
Authorization: Bearer <YOUR TOKEN>
```

## Ownership ##

Every movie remembers the user who added it. The API saves `createdBy` and `userId` (the Firebase uid of the user) and `userEmail` (the email of the user).

- Only that user can update or delete the movie, or add, change or remove its cast.
- Anyone else gets status code 403.
- A movie with no owner (an old movie) can be changed by any logged-in user. The first user who saves it becomes its owner.
- The response of every movie has `canEdit`: `true` if the user who sent the request can change the movie.

### Set the owner of movies ###

To make a user the owner of old movies, run this in the project folder (the one with `server.js`):

```
npm run set-owner -- <email> --all
npm run set-owner -- <email> --unowned
npm run set-owner -- <email> 3 5 12
```

- `--all`: every movie
- `--unowned`: only movies with no owner
- `3 5 12`: only the movies with these IDs

The email must already exist in Firebase (Authentication > Users).

## Responses and errors ##

Successful changes answer with a `message` and the saved record. The key is `movie`, `genre`, `director`, `actor`, `cast` or `review`.

Example
```
{
  "message": "Genre created successfully",
  "genre": { "genreId": 1, "genreName": "Musical", "description": "Films with songs and dance" }
}
```

Errors answer with `{ "message": "..." }`

**Possible errors**

- Status code 400 - Bad input (a required field is missing, a value is out of range, or a referenced genre, director, movie or actor does not exist).
- Status code 401 - "Please log in to make changes." or "Your login is invalid or has expired. Please log in again." Get a new token with `/api/auth/login`.
- Status code 403 - You are not the owner of the movie.
- Status code 404 - The record was not found, or "Route not found".
- Status code 409 - Conflict: a duplicate genre or person, a duplicate cast entry, or the record is still used by another record and cannot be deleted.
- Status code 500 - Something went wrong on the server. Check the terminal where `npm start` runs for the real error. If it says `UNAUTHENTICATED` (code 16), the `credentials/serviceAccountKey.json` is old or wrong: generate a new key in Firebase (Project settings > Service accounts).
