const { DataTypes } = require("sequelize")
const {assdb} = require("../utilities/assdb") 
const Student = require("./studentModal")
const IdCard = assdb.define("IdCard",{
     id:{
        type: DataTypes.INTEGER, 
        allowNull: false,
        primaryKey:true, 
        autoIncrement:true 
     }, 
     card_number:{
        type : DataTypes.INTEGER,
        allowNull:false 
     }, 
     student_id:{
        type : DataTypes.INTEGER, 
        references: {
          model: Student, 
          key: "id"
          
        },
        allowNull:false
     }
},{
   tableName:"idcard", 
   timestamps:false 
})


module.exports = IdCard


