const {Sequelize, ConnectionRefusedError} = require("sequelize")  
const  assdb = new Sequelize("mydb","root","golu", {
    host:"localhost", 
    dialect:"mysql"
})

const associationDbConnetion = async () => {
     try{
        await assdb.authenticate()
        console.log("dataBase connected")

        await assdb.sync()
        console.log("database created successfully")
     }catch(err){
        console.log("assositaion data base err",err)
     }
}

module.exports = { 
    assdb, associationDbConnetion
}