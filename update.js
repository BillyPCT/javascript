var db= require("./db");

const sql=
`UPDATE User SET name='John Updated',
 email='john.updated@example.com', 
 password='newpassword123' WHERE id=2`;



db.query(sql,function(err,result){
    if(err) throw err;
    console.log("Data berhasil diupdate");
});