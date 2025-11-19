const mysql=require("mysql")
const db=mysql.createConnection({
    host:"localhost",
    user:"root",
    password:"",
    database:"zomato"
});

db.connect((error)=>{
    if (error) {
        console.log("database not connected~~~~~~~~~~~~~~~~~")
    }else{
        console.log("database connected successfully.............")
    }
})

module.exports=db;


