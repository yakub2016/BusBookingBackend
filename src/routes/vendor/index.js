const vendorAuthRoute = require('./vendorAuthRoutes')
const vendorBookingRoute = require('./vendorBookingDetailRoute')

const router = require("express").Router();


router.use('/auth',vendorAuthRoute)
router.use('/booking',vendorBookingRoute)



module.exports=router;