var db= require("./db");

const sql="CREATE DATABASE belajarjs";
db.query(sql,function(err,result){
    if(err) throw err;
    console.log("Database created");
});