const { addBus, addTrip, getBusesWithBookings } = require("../../controllers/vendor/vendorCreateBusCotroller");
const vendorAuthMiddleware = require("../../middleware/vendorMiddleware");

const router = require("express").Router();



router.post("/buses", vendorAuthMiddleware,addBus);
router.post("/trips", vendorAuthMiddleware, addTrip);
router.get("/buses/bookings", vendorAuthMiddleware,getBusesWithBookings);


module.exports =router;
