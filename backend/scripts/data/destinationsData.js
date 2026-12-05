const heritageDestinations = require('./destinationsHeritage');
const religiousDestinations = require('./destinationsReligious');
const floraFaunaDestinations = require('./destinationsFloraFauna');
const beachDestinations = require('./destinationsBeaches');
const sanctuaryDestinations = require('./destinationsSanctuaries');
const weekendDestinations = require('./destinationsWeekend');
const museumDestinations = require('./destinationsMuseums');
const wellnessDestinations = require('./destinationsWellness');
const indusValleyDestinations = require('./destinationsIndusValley');

const allDestinations = [
  ...heritageDestinations,
  ...religiousDestinations,
  ...floraFaunaDestinations,
  ...beachDestinations,
  ...sanctuaryDestinations,
  ...weekendDestinations,
  ...museumDestinations,
  ...wellnessDestinations,
  ...indusValleyDestinations
];

module.exports = allDestinations;
