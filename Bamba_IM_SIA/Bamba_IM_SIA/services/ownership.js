const HttpError = require('../utils/HttpError');

// A movie can be changed or deleted only by the user who added it.
// Movies added before owners were recorded have no owner: any logged-in user may edit them,
// and the first person who saves one becomes its owner.
// The website saves the owner as userId / userEmail, the API as createdBy: both count as the owner
const ownerOf = (movie) => movie.createdBy || movie.userId;
const canEditMovie = (movie, user) => Boolean(user) && (!ownerOf(movie) || ownerOf(movie) === user.uid);
// What gets saved when a user becomes the owner (same fields the website uses)
const ownerData = (user) => ({ createdBy: user.uid, userId: user.uid, userEmail: user.email || '' });

const assertCanEditMovie = (movie, user) => {
  if (canEditMovie(movie, user)) return;
  throw user
    ? new HttpError(403, 'Only the user who added this movie can change or delete it.')
    : new HttpError(401, 'Please log in to make changes.');
};

module.exports = { canEditMovie, assertCanEditMovie, ownerOf, ownerData };
