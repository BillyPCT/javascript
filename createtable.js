var db= require("./db");

const sql=
`CREATE TABLE User(
id INT AUTO_INCREMENT PRIMARY KEY,
name VARCHAR(255),eamail VARCHAR(255),
password VARCHAR(255)
)`;



db.query(sql,function(err,result){
    if(err) throw err;
    console.log("Table berhasil dibuat");
});