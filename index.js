const express = require("express") 
const app = express()  
const {associationDbConnetion} = require("./utilities/assdb")

const createRouter = require('./router/assRouter')

app.use(express.json())
app.use("/ass", createRouter)
require("./modal")

const serverInilization = async () => {
     try{
        
        await associationDbConnetion()
        
        app.listen(3004, () => {
            console.log("assosiation server started")
        })

     }catch(err){
        console.log("err while server initilize",err.message)
     }
}

serverInilization()