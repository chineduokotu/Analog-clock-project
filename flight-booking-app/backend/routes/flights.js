const router = require('express').Router();
let Flight = require('../models/flight.model');

router.route('/').get((req, res) => {
  const { departureAirport, arrivalAirport, departureDate } = req.query;
  const query = {};

  if (departureAirport) {
    query.departureAirport = departureAirport;
  }
  if (arrivalAirport) {
    query.arrivalAirport = arrivalAirport;
  }
  if (departureDate) {
    const startDate = new Date(departureDate);
    startDate.setUTCHours(0, 0, 0, 0);
    const endDate = new Date(departureDate);
    endDate.setUTCHours(23, 59, 59, 999);
    query.departureDateTime = { $gte: startDate, $lt: endDate };
  }

  Flight.find(query)
    .then(flights => res.json(flights))
    .catch(err => res.status(400).json('Error: ' + err));
});

router.route('/add').post((req, res) => {
  const newFlight = new Flight({
    flightNumber: req.body.flightNumber,
    airline: req.body.airline,
    departureAirport: req.body.departureAirport,
    arrivalAirport: req.body.arrivalAirport,
    departureDateTime: Date.parse(req.body.departureDateTime),
    arrivalDateTime: Date.parse(req.body.arrivalDateTime),
    price: Number(req.body.price),
    seatsAvailable: Number(req.body.seatsAvailable),
  });

  newFlight.save()
    .then(() => res.json('Flight added!'))
    .catch(err => res.status(400).json('Error: ' + err));
});

router.route('/:id').get((req, res) => {
  Flight.findById(req.params.id)
    .then(flight => res.json(flight))
    .catch(err => res.status(400).json('Error: ' + err));
});

router.route('/:id').delete((req, res) => {
  Flight.findByIdAndDelete(req.params.id)
    .then(() => res.json('Flight deleted.'))
    .catch(err => res.status(400).json('Error: ' + err));
});

router.route('/update/:id').post((req, res) => {
  Flight.findById(req.params.id)
    .then(flight => {
      flight.flightNumber = req.body.flightNumber;
      flight.airline = req.body.airline;
      flight.departureAirport = req.body.departureAirport;
      flight.arrivalAirport = req.body.arrivalAirport;
      flight.departureDateTime = Date.parse(req.body.departureDateTime);
      flight.arrivalDateTime = Date.parse(req.body.arrivalDateTime);
      flight.price = Number(req.body.price);
      flight.seatsAvailable = Number(req.body.seatsAvailable);

      flight.save()
        .then(() => res.json('Flight updated!'))
        .catch(err => res.status(400).json('Error: ' + err));
    })
    .catch(err => res.status(400).json('Error: ' + err));
});

module.exports = router;
