const express = require("express");
const mysql = require("mysql2");

const app = express();

app.use(express.json());

let connection = mysql.createConnection({
    host:"localhost",
    user:"group3",
    password:"Password@12",
    database:"group3",
    port:"3307"
});

app.get('/create-table',(req, res)=>{
    let studentsTable = `CREATE TABLE IF NOT EXISTS students(
    id INT AUTO_INCREMENT,
    fname VARCHAR(100) NOT NULL,
    lname VARCHAR(100) NOT NULL,
    age INT NOT NULL,
    PRIMARY KEY(id)
    )`

    connection.query(studentsTable,(err, data)=>{
        if(err) throw err;
        console.table(data);
        res.end("Table created");
    });
});




app.post('/addUser',(req, res)=>{
    // console.log(req.body);
    const {fname, lname, age} = req.body;

    let insertData = `INSERT INTO students(fname, lname, age) VALUES(?,?,?)`;
    connection.query(insertData,[fname, lname, age],(err, results)=>{
        if(err) throw err.message;
        console.table(results);
        res.end("Data Inserted.")
    })
})

app.get('/data',(req,res)=>{
    connection.query(`SELECT * FROM students`,(err, results)=>{
        if(err) throw err.message;
        console.table(results);
        res.send(results);
    })
})

app.put('/update/:id',(req, res)=>{
    const {id} = req.params;
    const {age} = req.body;

    connection.query(`UPDATE students SET age = ? WHERE id = ?`,[age, id],(err,results)=>{
        if(err) throw err.message;
        console.log(results);
        res.end("DATA UPDATED");
    })
});

app.delete('/delete/:id', (req, res)=>{
    const {id} = req.params;
    connection.query(`DELETE FROM students WHERE id = ?`, [id],(err, results)=>{
        if(err) throw err.message;
        console.table(results);
        res.end("DATA DELETED");
    })
})




connection.connect((err)=>{
    if(err){
        console.log("DB Error", err);
    }else{
        console.log("DB Connected")
    }
});


app.listen(1234, ()=>{
    console.log("Server is running.")
});