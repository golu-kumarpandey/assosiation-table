const {DataTypes} = require("sequelize") 
const {assdb} = require("../utilities/assdb") 

const Student  = assdb.define("Student",{
    id:{
        type: DataTypes.INTEGER, 
        autoIncrement: true, 
        allowNull: false,  
        primaryKey:true
    }, 
    name: { 
        type:DataTypes.STRING, 
        allowNull: false
    }, 
    age:{
        type:DataTypes.INTEGER, 
        allowNull:false,  
    }, 
    email: {
        type: DataTypes.STRING,  
        allowNull: false
    }, 
    school_id: {
         type: DataTypes.INTEGER, 
         allowNull: false
    }
    
},{
    tableName: "student", 
    timestamps : false
}) 

module.exports = Student 

