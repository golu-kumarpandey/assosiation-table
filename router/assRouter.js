const express = require("express") 
const route = express.Router()
const {addDataToIdcard, addSchool,addStudent} = require('../controller/assController')

route.post("/", addDataToIdcard)

route.post("/school",addSchool)

route.post("/student", addStudent)

module.exports = route 