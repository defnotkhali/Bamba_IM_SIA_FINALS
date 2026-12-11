Movie Management API

This API allows you to manage movies, genres, directors, actors, movie cast and reviews.

The API is available at http://localhost:3000

Table of Contents
Endpoints
Status
Movies
List of movies
Get a single movie
Get the cast of a movie
Get the reviews of a movie
Add a movie
Update a movie
Change some fields of a movie
Delete a movie
Genres
List of genres
Get a single genre
Add a genre
Update a genre
Delete a genre
Directors and Actors
Cast
List of cast entries
Get a single cast entry
Add an actor to a movie
Update a cast entry
Delete a cast entry
Reviews
List of reviews
Get a single review
Add a review
Update a review
Delete a review
Maintenance
IDs
API Authentication
Ownership
Set the owner of movies
Responses and errors
Run the API
Endpoints
Status

GET /

Returns the status of the API and the list of available endpoints.

Example response

{
  "message": "SIA101 REST API Server is running!",
  "status": "Online",
  "endpoints": ["/api/movies", "/api/genres", "/api/directors", "/api/actors", "/api/cast", "/api/reviews"]
}
Movies
List of movies

GET /api/movies

Returns a list of movies. No authentication needed.

Optional query parameters:

title: movies whose title contains the text (not case sensitive)
genreId: only movies that have that genre (a movie can have more than one genre)
directorId: only movies of that director
search: searches the movie title, genre name, director name or any actor in the cast

Example

GET /api/movies?search=nolan
Get a single movie

GET /api/movies/:movieId

Retrieve detailed information about a movie. No authentication needed.

The response includes canEdit (true if the logged-in user owns the movie).

Get the cast of a movie

GET /api/movies/:movieId/cast

Returns the cast entries of the movie. Each entry includes the actor's details. No authentication needed.

Get the reviews of a movie

GET /api/movies/:movieId/reviews

Returns the reviews of the movie, the number of reviews (count) and the average rating. No authentication needed.

Add a movie

POST /api/movies

Allows you to add a new movie. Requires authentication.

The request body needs to be in JSON format and include the following properties:

title - String - Required
releaseYear - Integer (1888 to 2100) - Required
genreId - Integer, or a list of integers when the movie has more than one genre, for example [1, 2] - Required (every genre must exist)
directorId - Integer - Required (the director must exist)
duration - Number, in minutes (more than 0) - Required
rating - Number (0 to 10) - Required
receivedOscar - Boolean - Optional (default false)
description - String - Optional
posterURL - String (web link) - Optional
trailerUrl - String (web link) - Optional

Example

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

The response body will contain the new movie and its movieId. genreId is always returned as a list, for example [1, 2]. The response also has genreIds, a read-only copy of the same list (it is not saved in the database). The response also shows the owner: userId and userEmail.

Example with two genres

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
Update a movie

PUT /api/movies/:movieId

Replaces the data of a movie. Send all the required properties (same as Add a movie). Requires authentication. Only the user who added the movie can update it.

Change some fields of a movie

PATCH /api/movies/:movieId

Updates only the properties you send. Requires authentication. Only the user who added the movie can change it.

Example

PATCH /api/movies/1
Authorization: Bearer <YOUR TOKEN>

{
  "rating": 9.5
}
Delete a movie

DELETE /api/movies/:movieId

Delete an existing movie. Its cast entries and reviews are deleted too. Requires authentication. Only the user who added the movie can delete it.

The request body needs to be empty.

Example

DELETE /api/movies/1
Authorization: Bearer <YOUR TOKEN>
Genres
List of genres

GET /api/genres

Get a single genre

GET /api/genres/:genreId

Add a genre

POST /api/genres. Requires authentication.

genreName - String - Required (must be unique)
description - String - Optional

Example

POST /api/genres
Authorization: Bearer <YOUR TOKEN>

{
  "genreName": "Musical",
  "description": "Films with songs and dance"
}
Update a genre

PUT /api/genres/:genreId (send all properties) or PATCH /api/genres/:genreId (send only what changes). Requires authentication.

Delete a genre

DELETE /api/genres/:genreId. Requires authentication.

A genre that is still used by a movie (as one of its genres) cannot be deleted (409).

Directors and Actors

Directors and actors have the same endpoints and the same properties.

Resource	Base path
Directors	/api/directors
Actors	/api/actors
Method	Path	Authentication
GET	/api/directors or /api/actors	No
GET	/api/directors/:directorId or /api/actors/:actorId	No
POST	/api/directors or /api/actors	Yes
PUT	/api/directors/:directorId or /api/actors/:actorId	Yes
PATCH	/api/directors/:directorId or /api/actors/:actorId	Yes
DELETE	/api/directors/:directorId or /api/actors/:actorId	Yes

Properties of the request body:

firstName - String - Required
lastName - String - Required
nationality - String - Required
birthyear - Integer (1850 to 2100) - Required
photoURL - String (web link) - Optional

The same first and last name cannot be added twice (409). A person who is still used by a movie or a cast entry cannot be deleted (409).

Example

POST /api/directors
Authorization: Bearer <YOUR TOKEN>

{
  "firstName": "Damien",
  "lastName": "Chazelle",
  "nationality": "American",
  "birthyear": 1985
}
Cast

The cast links an actor to a movie, with the character the actor plays.

List of cast entries

GET /api/cast

Optional query parameters:

movieId: only the cast of that movie
actorId: only the movies of that actor
Get a single cast entry

GET /api/cast/:id

Add an actor to a movie

POST /api/cast. Requires authentication. Only the user who added the movie can add cast.

movieId - Integer - Required (the movie must exist)
actorId - Integer - Required (the actor must exist)
characterName - String - Required

Example

POST /api/cast
Authorization: Bearer <YOUR TOKEN>

{
  "movieId": 1,
  "actorId": 1,
  "characterName": "Sebastian"
}

The same actor cannot be added to the same movie twice (409).

Update a cast entry

PUT or PATCH /api/cast/:id. Requires authentication. Only characterName can change.

Example

PATCH /api/cast/1
Authorization: Bearer <YOUR TOKEN>

{
  "characterName": "Seb"
}
Delete a cast entry

DELETE /api/cast/:id. Requires authentication.

Reviews
List of reviews

GET /api/reviews

Optional query parameter:

movieId: only the reviews of that movie
Get a single review

GET /api/reviews/:reviewId

Add a review

POST /api/reviews. Requires authentication.

movieId - Integer - Required (the movie must exist)
reviewerName - String - Required
rating - Integer (1 to 10) - Required
comment - String - Optional

The review date is set by the server.

Example

POST /api/reviews
Authorization: Bearer <YOUR TOKEN>

{
  "movieId": 1,
  "reviewerName": "Juan",
  "rating": 9,
  "comment": "Great movie!"
}
Update a review

PUT or PATCH /api/reviews/:reviewId. Requires authentication. reviewerName, rating and comment can change. The movie of a review cannot change.

Delete a review

DELETE /api/reviews/:reviewId. Requires authentication.

Maintenance

Both endpoints need authentication and an empty request body.

POST /api/admin/migrate-legacy

Updates old movie records to the current format.

POST /api/admin/remove-duplicates

Removes duplicate records. It never deletes a movie owned by another user.

IDs

Every record has a number ID (movieId, genreId, directorId, actorId, movieActorId, reviewId). You never send it when you add a record, because the API gives it:

The new ID is the highest ID that exists now + 1.
If you delete the last records, their numbers are used again. Example: the last movie is 23, you add one more, it gets 24 (even if you deleted 24 to 30 before).
Gaps in the middle are not filled. If 22 is missing but 23 exists, the next ID is 24.
If you send an ID in the body, it is ignored.
API Authentication

To add, change or delete data, you need an access token. Reading data (GET) does not need a token.

This API does not register new accounts. First create a user in the Firebase console (Authentication > Users > Add user, with an email and a password), then log in:

POST /api/auth/login

The request body needs to be in JSON format and include the following properties:

email - String - Required
password - String - Required

Example

{
  "email": "user@example.com",
  "password": "your-password"
}

The response body will contain the access token (idToken). The access token is valid for 1 hour. After that, log in again.

Example response

{
  "message": "Login successful",
  "email": "user@example.com",
  "idToken": "eyJhbGciOi...",
  "refreshToken": "...",
  "expiresIn": 3600
}

Send the token in every request that needs authentication:

Authorization: Bearer <YOUR TOKEN>
Ownership

Every movie remembers the user who added it. The API saves createdBy and userId (the Firebase uid of the user) and userEmail (the email of the user).

Only that user can update or delete the movie, or add, change or remove its cast.
Anyone else gets status code 403.
A movie with no owner (an old movie) can be changed by any logged-in user. The first user who saves it becomes its owner.
The response of every movie has canEdit: true if the user who sent the request can change the movie.
Set the owner of movies

To make a user the owner of old movies, run this in the project folder (the one with server.js):

npm run set-owner -- <email> --all
npm run set-owner -- <email> --unowned
npm run set-owner -- <email> 3 5 12
--all: every movie
--unowned: only movies with no owner
3 5 12: only the movies with these IDs

The email must already exist in Firebase (Authentication > Users).

Responses and errors

Successful changes answer with a message and the saved record. The key is movie, genre, director, actor, cast or review.

Example

{
  "message": "Genre created successfully",
  "genre": { "genreId": 1, "genreName": "Musical", "description": "Films with songs and dance" }
}

Errors answer with { "message": "..." }

Possible errors

Status code 400 - Bad input (a required field is missing, a value is out of range, or a referenced genre, director, movie or actor does not exist).
Status code 401 - "Please log in to make changes." or "Your login is invalid or has expired. Please log in again." Get a new token with /api/auth/login.
Status code 403 - You are not the owner of the movie.
Status code 404 - The record was not found, or "Route not found".
Status code 409 - Conflict: a duplicate genre or person, a duplicate cast entry, or the record is still used by another record and cannot be deleted.
Status code 500 - Something went wrong on the server. Check the terminal where npm start runs for the real error. If it says UNAUTHENTICATED (code 16), the credentials/serviceAccountKey.json is old or wrong: generate a new key in Firebase (Project settings > Service accounts).
Run the API
Put your Firebase service account key in credentials/serviceAccountKey.json (Firebase console > Project settings > Service accounts > Generate new private key). Never share or upload this file.
Create a .env file next to server.js with your Web API key:
FIREBASE_API_KEY=your_api_key
Install and start:
npm install
npm start

The API runs at http://localhost:3000.

Optional: npm run test:firestore checks the connection to Firestore.
