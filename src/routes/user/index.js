const userAuthRoute = require('./userAuthRoutes')
const userBookingRoute = require('./userBookDetails')

const router = require("express").Router();


router.use('/auth',userAuthRoute)
router.use('/booking',userBookingRoute)



module.exports=router;