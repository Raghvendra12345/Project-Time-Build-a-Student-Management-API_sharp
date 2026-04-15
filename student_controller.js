const db=require('../utils/connectingdb')


const addEntry=(req,res)=>{

    if (!req.body) {
      return res.status(400).send("Request body is missing");
    }
       
    const {name,email,age}=req.body

    const addquery=`INSERT INTO Students (name,email,age) VALUES (?,?,?)`

    db.execute(addquery,[name,email,age],(err)=>{
        if(err){
            console.log(err.message)

            res.status(500).send(err.message)
            db.end()
            return;
        }
        console.log("student information added successfully")
        res.status(200).send(`student added successfully`)
    })

}

const getEntry=(req,res)=>{

      const getquery=`SELECT*FROM Students`

      db.execute(getquery,(err,result)=>{
        if(err){
            console.log(err.message)

            res.status(500).send(err.message)
            db.end();
            return;
        }
        console.log("All Students Information")
        res.status(200).json(result)
      })
      
    
}

const getidEntry=(req,res)=>{

    const idquery=`SELECT * FROM Students WHERE id =?`
    const studentid=req.params.id
    db.execute(idquery,[studentid],(err,result)=>{
        if(err){
            console.log(err.message)
            res.status(500).send(err.message)
            db.end()
            return;
        }
        if(result.length==0){
            return res.status(404).send("Students not found")
        }
        console.log("Getting student information by id")
        res.status(200).json(result[0])
    })
}

const updateEntry=(req,res)=>{
    const {name,email,age}=req.body
    const id=req.params.id

    const updatequery=`UPDATE Students SET name=?,email=?,age=? WHERE id=?`

    db.execute(updatequery,[name,email,age,id],(err,result)=>{
        if(err){
            console.log(err.message)
            res.status(500).send(err.message)
            db.end()
            return
        }
        if(result.affectedRows===0){
            console.log("Student not found")
            res.status(404).send("Student not found")
            return;
        }
        console.log(`Id number ${id} updated successfully`)
        res.status(200).json({message:"Student updated successfully"})
    })
}
const deleteEntry=(req,res)=>{
     const id=req.params.id
      const deletequery=`DELETE FROM Students WHERE id=?`
      db.execute(deletequery,(err,result)=>{
        console.log(err.message)
        res.status(500).send(err.message)
        db.end()
        return;
      })
      console.log(`The student id ${id} deleted successfully`)
      res.status(200).send(`The student id ${id} deleted successfully`)
}

module.exports={addEntry,getEntry,getidEntry,updateEntry,deleteEntry}