const express=require("express")
const studentController=require('../controller/student_controller')

const router=express.Router()


router.post('/add',studentController.addEntry)

router.get('/students',studentController.getEntry)

router.get('/student/:id',studentController.getidEntry)

router.put('/updatestudent/:id',studentController.updateEntry)

router.delete('/delete/:id',studentController.deleteEntry)

module.exports=router