const express = require("express");
const mysql = require("mysql2");

const app = express();
app.use(express.json());

let Connection = mysql.createConnection({
  host: "localhost",
  user: "Jafar",
  password: "Password@12",
  database: "mydb",
  port: "3307",
});

Connection.connect((err) => {
  if (err) throw err;
  else {
    console.log("DB Connected.");
  }
});

app.get("/create-table", (req, res) => {
  let table1 = `CREATE TABLE IF NOT EXISTS customer (
    customer_id INT AUTO_INCREMENT,
    name VARCHAR(255) NOT NULL,
    PRIMARY KEY(customer_id)
)`;



  Connection.query(table1, (err, data, fields) => {
    if (err) console.log("Error Found", err.message);
    else {
      res.end("<h1>Table Created</h1>");
      console.table(data);
    }
  });



  Connection.query(`CREATE TABLE IF NOT EXISTS address(
        address_id INT AUTO_INCREMENT,
        customer_id INT(11) NOT NULL,
        address VARCHAR(255) NOT NULL,
        PRIMARY KEY(address_id),
        FOREIGN KEY(customer_id) REFERENCES customer(customer_id)
    )`, (err, data)=>{
        if(err){
            console.log("Error Found", err.message);
        }
    });

    Connection.query(`CREATE TABLE IF NOT EXISTS company(
        company_id INT AUTO_INCREMENT,
        customer_id INT(11) NOT NULL,
        company_name VARCHAR(255) NOT NULL,
        PRIMARY KEY(company_id),
        FOREIGN KEY(customer_id) REFERENCES customer(customer_id)
        )`, (err, data)=>{
            if(err){
                console.log("Error Found", err.message);
            }
        })

});


app.post('/addInfo', (req, res)=>{
    const {name, address, company} = req.body;

    Connection.query(`INSERT INTO customer(name) VALUES (?)`,[name],(err, data)=>{
        if(err){
            console.log("Error Found", err.message);
        }else{
            console.table(data);
        }

        const id = data.insertId;
        Connection.query(`INSERT INTO address(customer_id, address) VALUES (?, ?)`,[id, address],(err, data)=>{
            if(err) throw err.message;
            console.table(data);
        });


        Connection.query(`INSERT INTO company(customer_id, company_name) VALUES (?, ?)`, [id, company],(err, data)=>{
            if(err) throw err.message;
            console.log(data);
        })
    })

    res.end("Data Inserted Successfully.");
});


app.get('/data', (req, res)=>{
    Connection.query(`SELECT customer.customer_id, customer.name, address.address, company.company_name FROM customer JOIN address JOIN company ON customer.customer_id = company.customer_id AND customer.customer_id = address.customer_id `,(err, data, fields)=>{
        if(err) throw err.message;
        console.table(data);
        console.log(fields)
    });
})

app.delete('/delete/:id',(req, res)=>{
    const {id} = req.params;
    Connection.query(`DELETE FROM address WHERE customer_id = ?`,[id],(err, data)=>{
        if(err) throw err.message;
        console.table(data);
    });
    Connection.query(`DELETE FROM company WHERE customer_id = ?`,[id],(err, data)=>{
        if(err) throw err.message;
        console.table(data);
    });
    Connection.query(`DELETE FROM customer WHERE customer_id = ?`,[id],(err, data)=>{
        if(err) throw err.message;
        console.table(data);
    });

    res.end("Data Deleted.");
});

app.put('/update/:id',(req, res)=>{
    const {id} = req.params;
    const {newName} = req.body;
    console.log(id, newName);


    Connection.query(`UPDATE customer SET name = ? WHERE customer_id = ?`,[newName, id], (err, data)=>{
        if(err) throw err.message;
        console.table(data);
        res.end("Data Updated.")
    })

})

app.listen(1234, () => {
  console.log("Server is running.");
});
