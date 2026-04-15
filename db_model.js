const {Sequelize,DataTypes}=require("sequelize") 
const sequelize=require('../utils/connectingdb')

const Students=sequelize.define('Students',{
    id:{
        type:DataTypes.INTEGER,
        primaryKey:true,
        autoIncrement:true,
        allowNull:false
    },
    name:{
        type:DataTypes.STRING,
        allowNull:false
    },
    email:{
        type:DataTypes.STRING,
        allowNull:false
    },
    age:{
        type:DataTypes.INTEGER,
        allowNull:false
    }
})
module.exports=Students







// const db=require("../utils/connectingdb")


// const createTable=()=>{
//     const studentdata=`CREATE TABLE IF NOT EXISTS Students(
//          id INT AUTO_INCREMENT PRIMARY KEY,
//          name VARCHAR(255) NOT NULL,
//          email VARCHAR(255) NOT NULL UNIQUE,
//          age INT NOT NULL
//     );`
//     ;
//     db.query(studentdata,err=>err && console.log(err.message))

//     console.log("Table is Created")
// }

// module.exports=createTable