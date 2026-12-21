const express = require("express");
const mysql = require("mysql2");
require("dotenv").config();

const app = express();
app.use(express.json());

app.use(express.urlencoded({
  extended:true,
}));


// todo: Q1 Creating connection setup.

let DBconnection = mysql.createConnection({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  port: process.env.PORT,
});

// todo: Q2 Creating table.

app.get("/install", (req, res) => {
  let productTable = `CREATE TABLE IF NOT EXISTS product(
    product_id INT AUTO_INCREMENT,
    product_url VARCHAR(255) NOT NULL,
    product_name VARCHAR(255) NOT NULL,
    PRIMARY KEY(product_id)
    )`;

let description = `CREATE TABLE IF NOT EXISTS description (
     description_id INT AUTO_INCREMENT,
     product_id INT(11) NOT NULL,
     product_brief_description VARCHAR(255) NOT NULL,
     product_description TEXT,
     product_img TEXT,
     product_link VARCHAR(255),
     PRIMARY KEY(description_id),
     FOREIGN KEY(product_id) REFERENCES product(product_id)
    )`;

  let price = `CREATE TABLE IF NOT EXISTS price(
     price_id INT AUTO_INCREMENT,
     product_id INT(11) NOT NULL,
     starting_price VARCHAR(100) NOT NULL,
     price_range VARCHAR(255) NOT NULL,
     PRIMARY KEY(price_id),
     FOREIGN KEY(product_id) REFERENCES product(product_id)
    )`;

  let user = `CREATE TABLE IF NOT EXISTS user(
     user_id INT AUTO_INCREMENT,
     user_name VARCHAR(100) NOT NULL,
     user_password VARCHAR(255) NOT NULL,
     PRIMARY KEY(user_id)
    )`;

  let orders = `CREATE TABLE IF NOT EXISTS orders(
    order_id INT AUTO_INCREMENT,
    product_id INT(11) NOT NULL,
    user_id INT(11) NOT NULL,
    PRIMARY KEY(order_id),
    FOREIGN KEY(product_id) REFERENCES product(product_id),
    FOREIGN KEY(user_id) REFERENCES user(user_id)
    )`;

  DBconnection.query(productTable, (err, results) => {
    if (err) throw err;
    console.table(results);
  });
  DBconnection.query(description, (err, results) => {
    if (err) throw err;
    console.table(results);
  });
  DBconnection.query(price, (err, results) => {
    if (err) throw err;
    console.table(results);
  });
  DBconnection.query(user, (err, results) => {
    if (err) throw err;
    console.table(results);
  });
  DBconnection.query(orders, (err, results) => {
    if (err) throw err;
    console.table(results);
  });

  res.end("Table created Successfully");
});

// todo: Q3 Inserting data.
app.post("/addiphones", (req, res) => {
  // console.log(req.body);
  const {
    product_name,
    product_url,
    product_brief_desc,
    product_desc,
    product_img,
    product_link,
    starting_price,
    price_range,
    user_name,
    password
  } = req.body;


  DBconnection.query(
    `INSERT INTO product(product_name, Product_url) VALUES(?, ?)`,
    [product_name, product_url],
    (err, results) => {
      if (err) throw err.message;
      console.table(results);

      // console.log(results.insertId);
      let product_id = results.insertId;
      DBconnection.query(
        `INSERT INTO description(product_id, product_brief_description,product_description, product_img, product_link) VALUES(?, ?, ?, ?,?)`,
        [
          product_id,
          product_brief_desc,
          product_desc,
          product_img,
          product_link
        ],
        (err, results) => {
          if (err) throw err.message;
          console.table(results);
        },
      );


      //* Price 

            DBconnection.query(`INSERT INTO price(product_id, starting_price, price_range) VALUES (?, ?, ?)`, [product_id, starting_price, price_range], (err, results)=>{
                if(err) throw err.message;
                console.table(results);
            });

        //* user
            DBconnection.query(`INSERT INTO user(user_name, user_password) VALUES(?, ?)`,[user_name, password], (err, results)=>{
                if(err) throw err.message;
                console.table(results)

                // console.log(results.insertId);
                const userId = results.insertId;

                //* Orders
                DBconnection.query(`INSERT INTO orders(product_id, user_id) VALUES(?, ?)`, [product_id, userId], (err, results)=>{
                    if(err) throw err.message;
                    console.table(results);
                });
            });
    },
  );

  res.send("Data Inserted successfully");
  
});


app.get('/data',(req, res)=>{
  DBconnection.query(`SELECT product.product_id AS id, product_name AS Name, description.product_brief_description AS description, price.price_range AS monthly_price from product Join description Join price ON product.product_id = description.product_id AND product.product_id = price.product_id`,(err, results)=>{
    if(err) throw err.message;
    console.table(results);
  })
})

// todo: Q1 Connecting to DB.
DBconnection.connect((err) => {
  if (err) {
    console.log("Error Found", err);
  } else {
    console.log("DB Connected");
  }
});

app.listen(3000, () => {
  console.log("Server is running.");
});
