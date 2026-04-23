const {assdb} = require("../utilities/assdb") 
const {DataTypes} = require("sequelize")
const Course = require("./course")
const Student_Course = assdb.define("Student_Course",{
     student_id:{
        type:DataTypes.INTEGER,  
        allowNull:false,
        primaryKey: true
     },
     course_id: {
         type: DataTypes.INTEGER, 
         allowNull: false,
         primaryKey : true
     }, 
     gender : {
        type:DataTypes.STRING,  
        allowNull: false
     }
},{
    tableName:"student_course", 
    timestamps: false
})

module.exports = Student_Course 
 
