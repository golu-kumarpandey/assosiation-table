const Student  = require('../modal/studentModal')
const IdCard = require('../modal/idCard') 
const School = require("../modal/school")
const Course = require("../modal/course")
const Student_Course  =  require("../modal/course-table")

const { request, response } = require('express')

const addDataToIdcard  = async (request,response) => {
     try{
        const cardDetails = request.body
         console.log(cardDetails)
        const idcard =  await IdCard.create(cardDetails)
        response.status(201).send("idcard table created success fully")
     }catch(err){ 
        response.status(401).send("id card table not created ")
     }
}

const addSchool = async (request, response) => {
     try{
        const  schollDetails  = request.body 
        await School.create(schollDetails)
        response.status(201).send("scholl created successfully")
     }catch(err){
        response.status(200).send(err.message)
     }
} 

const addStudent = async (request, response) => {
      try{
         const studentDetails = request.body
          console.log(studentDetails) 
         await  Student.create(studentDetails)
         response.status(201).send("student table created")
      }catch(error){
         response.status(400).send(error.message)
      }
}

const addCourse = async (request,response) => {  
    try{ 
     const courseDetails = request.body  
     await Course.create(courseDetails)
     response.status(201).send("course table created")
        
    }catch(err){
        response.status(400).send("course table not created",err.message) 
    }
}

const addStudentCourse = async (request, response) => { 
      try{
        const studentCourseDetails = request.body 
        await Student_Course.create(studentCourseDetails)
        response.status(201).send("student course added")
      }catch(err){
        response.status(400).send(err.message)
      }
}


module.exports = {addSchool, addDataToIdcard, addStudent,addCourse, addStudentCourse}

