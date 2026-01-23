const userRoute = require('./user/index')
const vendorRoute = require('./vendor/index')

const router = require("express").Router();


router.use('/user',userRoute)
router.use('/vendor',vendorRoute)



module.exports=router;