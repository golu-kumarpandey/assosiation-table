const {assdb} = require("../utilities/assdb") 
const {DataTypes} = require("sequelize")
const  Course = assdb.define("Course", {
    course_id: {
         type:DataTypes.INTEGER, 
         allowNull:false,  
         primaryKey:true, 
         autoIncrement:true
    },  
    course_name: {
         type:DataTypes.STRING, 
         allowNull: false 
    } 
    
},{
    tableName:"course", 
    timestamps: false
})

module.exports = Course
