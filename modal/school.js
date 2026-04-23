const {assdb} = require("../utilities/assdb")
const  {DataTypes} = require("sequelize")

const School =  assdb.define("School", {
     school_id : {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey : true,  
        allowNull: false
     }, 
     school_name: {
        type: DataTypes.STRING, 
        allowNull:false                                                 
     }, 
     
},{
    tableName: "scholl",  
    timestamps: false
})

module.exports = School