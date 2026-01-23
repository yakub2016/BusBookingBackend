const {
  searchTrips,
  bookTrip,
  history,
} = require("../../controllers/user/userBookingController");
const userAuthMiddleware = require("../../middleware/userMiddleware");

const router = require("express").Router();

router.get("/search", userAuthMiddleware, searchTrips);
router.post("/book", userAuthMiddleware, bookTrip);
router.get("/history", userAuthMiddleware, history);

module.exports = router;
