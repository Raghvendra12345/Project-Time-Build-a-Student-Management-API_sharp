const express=require("express")

const app=express()

const studentTable=require('./utils/connectingdb')
const studentTabledb=require('./models/db_model')
const studentroute=require('./route/student_route')


app.use(express.json())
// studentTable()

app.get('/',(req,res)=>{
    res.send("Hey working fine")
})

app.use('/data',studentroute)

studentTable.sync({force:false}).then(()=>{
      app.listen(4500,()=>{
    console.log("Server is running fine")
    })
})
.catch((err)=>{
    console.log(err);
})


