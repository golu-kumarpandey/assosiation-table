const IdCard = require("../modal/idCard") 
const Student = require("../modal/studentModal")  
const School = require("../modal/School")

Student.hasOne(IdCard,{
    foreignKey: "student_id"
}) 
IdCard.belongsTo(Student, {
    foreignKey : "student_id"
})

// one to many

School.hasMany(Student,{
    foreignKey : "school_id"
}) 
Student.belongsTo(School,{
    foreignKey : "school_id"
})



module.exports = {
    IdCard, 
    Student, 
    School
}