const {
  Vendor,
  VendorRefreshToken,
  Bus,
  Trip,
  OTP,
  Sequelize,
} = require("../../models");

const { literal } = require("sequelize");

 const addBus = async (req, res) => {
  const { busNumber, totalSeats } = req.body;
  const bus = await Bus.create({
    busNumber,
    totalSeats,
    VendorId: req.vendor.id,
  });
  res.json(bus);
};

// ADD TRIP
 const addTrip = async (req, res) => {
  const { busId, from, to, startDate, price } = req.body;

  const bus = await Bus.findOne({
    where: { id: busId, VendorId: req.vendor.id },
  });
  if (!bus) return res.status(404).json({ message: "Bus not found" });

  const trip = await Trip.create({
    from,
    to,
    startDate,
    price,
    BusId: bus.id,
  });

  res.json(trip);
};

 const getBusesWithBookings = async (req, res) => {
  try {
    const buses = await Bus.findAll({
      where: { VendorId: req.vendor.id },
      attributes: [
        "id",
        "busNumber",
        "totalSeats",
       
      ],
      include: [
        {
          model: Trip,
          as: "trips",
          attributes: [
            "id",
            "from",
            "to",
            "startDate",
            "price",
            // Count bookings per trip
            [
              Sequelize.literal(`(
                SELECT COUNT(*)
                FROM "Bookings" AS b
                WHERE b."TripId" = "trips"."id"
              )`),
              "bookingsCount",
            ],
          ],
        },
      ],
    });

    res.json(buses);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Failed to fetch buses and bookings" });
  }
};



module.exports={
    getBusesWithBookings,
    addBus,
    addTrip
}