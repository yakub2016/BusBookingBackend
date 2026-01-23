const {Trip,Booking}=require('../../models')

 const searchTrips = async (req, res) => {
  const { from, to } = req.query;
  const trips = await Trip.findAll({
    where: { from, to },
    include: "bus",
  });
  res.json(trips);
};

 const  bookTrip = async (req, res) => {
  const { tripId, seats } = req.body;
  const booking = await Booking.create({
    UserId: req.user.id,
    TripId: tripId,
    seats,
    status: "BOOKED",
  });
  res.json(booking);
};

 const  history = async (req, res) => {
  const bookings = await Booking.findAll({
    where: { UserId: req.user.id },
    include: "trip",
  });
  res.json(bookings);
};


module.exports={
  bookTrip,
  history,searchTrips
}