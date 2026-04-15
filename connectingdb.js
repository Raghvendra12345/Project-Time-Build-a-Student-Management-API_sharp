
const {Sequelize}=require("sequelize")

const sequelizedata=new Sequelize('student_management_api1','root','Raghav@123',{
    host:'localhost',
    dialect:'mysql'
});

(async ()=>{try{
    await sequelizedata.authenticate()
    console.log("Sql sequelizedata has been initialized")
}
catch(err){
      console.log(err.message)
}})();


module.exports=sequelizedata

// const mysql=require("mysql2")


// const connection=mysql.createConnection({
//     "host":"localhost",
//     "user":"root",
//     "password":"Raghav@123",
//     "database":"student_management_api"

// })

// connection.connect((err)=>{
//     if(err){
//         console.log("Connection Failed",err.message)
//         return;
//     }
//     console.log("Connection has been Created")
// })

// module.exports=connection