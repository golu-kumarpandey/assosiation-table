const express = require("express") 
const route = express.Router()
const {addDataToIdcard, addSchool,addStudent,addCourse, addStudentCourse} = require('../controller/assController')

route.post("/", addDataToIdcard)

route.post("/school",addSchool)

route.post("/student", addStudent)

route.post("/course", addCourse)
route.post("/studentCourse", addStudentCourse)

module.exports = route 