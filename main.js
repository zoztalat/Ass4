import express from "express";
import { createConnection } from "mysql2";
const app = express();
const port = 3000;
app.use(express.json());
const connection = createConnection({
  host: "localhost",
  user: "root",
  database: "retail_store",
  multipleStatements: true,
});
// 
connection.connect((err) => {
  if (err) {
    console.log(`Therr is an error❌`);
  } else {
    console.log(`Database connected✅`);
  }
});
app.post("/createTables", (req, res, next) => {
  const quires = `
   CREATE TABLE IF NOT EXISTS Suppliers(
SupplierID INT AUTO_INCREMENT PRIMARY KEY NOT null,
    SupplierName varchar(250) NOT null,
    ContactNumber varchar(250) NOT null
);

CREATE TABLE IF NOT EXISTS Products(
ProductID INT AUTO_INCREMENT PRIMARY KEY NOT null,
    ProductName varchar(200) NOT null,
    ProductPrice Decimal(10,2) NOT null,
    StockQuantity int(250) NOT null,
    SupplierID INT not null ,
    FOREIGN KEY (SupplierID) REFERENCES Suppliers (SupplierID)
);

CREATE TABLE IF NOT EXISTS Sales(
SaleID INT AUTO_INCREMENT PRIMARY KEY NOT null,
    ProductID INT NOT null,
    FOREIGN KEY (ProductID) REFERENCES Products(ProductID),
    QuantitySold int(250) NOT null,
    SaleDate Date NOT null
    
);
    `;
  connection.query(quires, (err, result) => {
    if (err) {
      console.log("The Tables not created");
      return res.status(500).json({
        sucsses: false,
        message: err.message,
      });
    } else {
      console.log("All Tables are created");
      return res.status(200).json({
        sucsses: true,
        message: "All tables are created",
      });
    }
  });
});
// add
app.post("/addCategory", (req, res, next) => {
  const query = `Alter TABLE products ADD COLUMN Category varchar(200) NOT null`;
  connection.execute(query, (err, result) => {
    if (err) {
      console.log("The column not added");
      return res.status(500).json({
        sucsses: false,
        message: err.message,
      });
    } else {
      console.log("The  Column added Sucsessfully✅");
      return res.status(200).json({
        sucsses: true,
        message: "The  Column added Sucsessfully",
      });
    }
  });
});
// drop
app.post("/DropCategory", (req, res, next) => {
  const query = `ALTER TABLE products DROP COLUMN Category`;
  connection.execute(query, (err, result) => {
    if (err) {
      console.log("The column not added");
      return res.status(500).json({
        sucsses: false,
        message: err.message,
      });
    } else {
      console.log("The  Column added Sucsessfully✅");
      return res.status(200).json({
        sucsses: true,
        message: "The  Column added Sucsessfully",
      });
    }
  });
});
// updateContactNumber
app.post("/updateContactNumber", (req, res, next) => {
  const query = `ALTER TABLE suppliers MODIFY COLUMN ContactNumber varchar(15) NOT null`;
  connection.execute(query, (err, result) => {
    if (err) {
      console.log("The  Column ContactNumber Not Updated ❌");
      return res.status(500).json({
        sucsses: false,
        message: err.message,
      });
    } else {
      console.log("The  Column ContactNumber Updated Sucsessfully✅");
      return res.status(200).json({
        sucsses: true,
        message: "The  Column ContactNumber Updated Sucsessfully",
      });
    }
  });
});
// add notnull to productName
app.post("/NullproductName", (req, res, next) => {
  const query = `ALTER TABLE products MODIFY COLUMN ProductName varchar(200) NOT null`;
  connection.execute(query, (err, result) => {
    if (err) {
      console.log("The  Column ProductName Not null cant be Updated ❌");
      return res.status(500).json({
        sucsses: false,
        message: err.message,
      });
    } else {
      console.log("The  Column ProductName Updated to Not null Sucsessfully✅");
      return res.status(200).json({
        sucsses: true,
        message: "The  Column ProductName Updated Sucsessfully",
      });
    }
  });
});

// add supplier
app.post("/Addsupplier", (req, res, next) => {
  const { SupplierName, ContactNumber } = req.body;
  const query = `INSERT INTO suppliers (SupplierName,ContactNumber) VALUES (?,?) `;
  connection.execute(query, [SupplierName, ContactNumber], (err, result) => {
    if (err) {
      console.log("The  Column suppliers  cant be Updated ❌");
      return res.status(500).json({
        sucsses: false,
        message: err.message,
      });
    } else {
      console.log("The  Column suppliers Updated  Sucsessfully✅");
      return res.status(200).json({
        sucsses: true,
        message: "The  Column suppliers Updated Sucsessfully",
      });
    }
  });
});
//addProducts
app.post("/addProducts", (req, res, next) => {
  const { SupplierID, StockQuantity, ProductPrice, ProductName } = req.body;
  const query = `INSERT into products (SupplierID,StockQuantity,ProductPrice,ProductName) VALUES (?,?,?,?) `;
  connection.execute(
    query,
    [SupplierID, StockQuantity, ProductPrice, ProductName],
    (err, result) => {
      if (err) {
        console.log("The   Products   cant be added ❌");
        return res.status(500).json({
          sucsses: false,
          message: err.message,
        });
      } else {
        console.log("The  Products  added  Sucsessfully✅");
        return res.status(200).json({
          sucsses: true,
          message: "The  Products  added Sucsessfully",
        });
      }
    },
  );
});
// addsale
app.post("/addsale", (req, res, next) => {
  const { ProductID, QuantitySold, SaleDate } = req.body;
  const query = `INSERT into sales (ProductID, QuantitySold, SaleDate) VALUES (?,?,?) `;
  connection.execute(
    query,
    [ProductID, QuantitySold, SaleDate],
    (err, result) => {
      if (err) {
        console.log("The  record for the sale  cant be added ❌");
        return res.status(500).json({
          sucsses: false,
          message: err.message,
        });
      } else {
        console.log("record for the sale  added  Sucsessfully✅");
        return res.status(200).json({
          sucsses: true,
          message: "record for the sale  added Sucsessfully",
        });
      }
    },
  );
});
// updatePrice
app.post("/updatePrice", (req, res, next) => {
  const { ProductPrice, ProductID } = req.body;
  const query = `UPDATE products SET ProductPrice=? WHERE ProductID=?`;
  connection.execute(query, [ProductPrice, ProductID], (err, result) => {
    if (err) {
      console.log("The  price of  the bread  cant be updated ❌");
      return res.status(500).json({
        sucsses: false,
        message: err.message,
      });
    } else {
      console.log("The  price of  the bread  updated  Sucsessfully✅");
      return res.status(200).json({
        sucsses: true,
        message: "The  price of  the bread  updated  Sucsessfully",
      });
    }
  });
});
// DeleteEggs
app.post("/DeleteEggs", (req, res, next) => {
  const { ProductName } = req.body;
  const query = `DELETE FROM products WHERE ProductName=?`;
  connection.execute(query, [ProductName], (err, result) => {
    if (err) {
      console.log("The  Eggs product   cant be Deleted ❌");
      return res.status(500).json({
        sucsses: false,
        message: err.message,
      });
    } else {
      console.log("The Eggs product  Deleted  Sucsessfully✅");
      return res.status(200).json({
        sucsses: true,
        message: "The Eggs product  Deleted  Sucsessfully",
      });
    }
  });
});
// retrive totalquantitySold
app.post("/totalquantitySold", (req, res, next) => {
  const query = `SELECT p.ProductName ,SUM(s.QuantitySold) AS TotalQuantitySold
FROM products p
LEFT JOIN sales s
ON p.ProductID=s.ProductID
group by p.ProductID,p.ProductName`;
  connection.execute(query, (err, result) => {
    if (err) {
      console.log("The  Eggs product   cant be Deleted ❌");
      return res.status(500).json({
        sucsses: false,
        message: err.message,
      });
    } else {
      console.log("The Eggs product  Deleted  Sucsessfully✅");
      return res.status(200).json({
        sucsses: true,
        data: result,
      });
    }
  });
});
// heighe ststock
app.post("/heighestStock", (req, res, next) => {
  const query = `SELECT ProductName,StockQuantity FROM products ORDER BY StockQuantity DESC LIMIT 1`;
  connection.execute(query, (err, result) => {
    if (err) {
      console.log("The   heigheststock   cant be Defined ❌");
      return res.status(500).json({
        sucsses: false,
        message: err.message,
      });
    } else {
      console.log("The  heigheststock  Defined  Sucsessfully✅");
      return res.status(200).json({
        sucsses: true,
        data: result,
      });
    }
  });
});
//StartingwithLetterF
app.post("/StartingwithLetterF", (req, res, next) => {
  const { letter } = req.body;
  const query = `SELECT SupplierName FROM suppliers WHERE SupplierName LIKE ? `;
  connection.execute(query, [`${letter}%`], (err, result) => {
    if (err) {
      console.log("The   StartingwithLetterF serach   cant be Defined ❌");
      return res.status(500).json({
        sucsses: false,
        message: err.message,
      });
    } else {
      console.log("The  StartingwithLetterF serach   Sucsessfully✅");
      return res.status(200).json({
        sucsses: true,
        data: result,
      });
    }
  });
});
// TheProductwithSaleNull
app.post("/TheProductwithSaleNull", (req, res, next) => {
  const query = `SELECT p.ProductName,p.ProductPrice,p.StockQuantity
FROM products p
LEFT JOIN sales s
ON p.ProductID=s.ProductID
WHERE s.SaleID IS NULL`;
  connection.execute(query, (err, result) => {
    if (err) {
      console.log(
        "The   product that not saled didnot sale canot be defined  ❌",
      );
      return res.status(500).json({
        sucsses: false,
        message: err.message,
      });
    } else {
      console.log(
        "The   product that not saled didnot sale has been defined✅",
      );
      return res.status(200).json({
        sucsses: true,
        data: result,
      });
    }
  });
});
// getAllSales
app.post("/getAllSales", (req, res, next) => {
  const query = `SELECT s.* ,p.ProductName FROM sales s
JOIN products p
ON p.ProductID=s.SaleID
`;
  connection.execute(query, (err, result) => {
    if (err) {
      console.log("All Sales canot be defined  ❌");
      return res.status(500).json({
        sucsses: false,
        message: err.message,
      });
    } else {
      console.log("All Sales has been defined✅");
      return res.status(200).json({
        sucsses: true,
        data: result,
      });
    }
  });
});
// CreateUser
app.post("/CreateUser", (req, res, next) => {
  const query = `
    CREATE USER IF NOT EXISTS 'store_manager'@'localhost' IDENTIFIED BY 'manager_pass';
    GRANT SELECT, INSERT, UPDATE ON retail_store.* TO 'store_manager'@'localhost';
    FLUSH PRIVILEGES;
  `;

  connection.query(query, (err, result) => {
    if (err) {
      console.log("Create User not saved ❌");
      return res.status(500).json({
        success: false,
        message: err.message,
      });
    } else {
      console.log("Create user done ✅");
      return res.status(200).json({
        success: true,
        data: result,
      });
    }
  });
});
// RevokeUpdate
app.post("/RevokeUpdate", (req, res, next) => {
  const query = `
    REVOKE UPDATE ON retail_store.* FROM 'store_manager'@'localhost'
  `;

  connection.query(query, (err, result) => {
    if (err) {
      console.log("Revoked update not saved ❌");
      return res.status(500).json({
        success: false,
        message: err.message,
      });
    } else {
      console.log("Revoked update ✅");
      return res.status(200).json({
        success: true,
        data: result,
      });
    }
  });

});
// GrantDelete
app.post("/GrantDelete", (req, res, next) => {
  const query = `
    GRANT DELETE ON retail_store.sales TO 'store_manager'@'localhost'
  `;

  connection.query(query, (err, result) => {
    if (err) {
      console.log("Grant Delete not saved ❌");
      return res.status(500).json({
        success: false,
        message: err.message,
      });
    } else {
      console.log("Grant Delete saved ✅");
      return res.status(200).json({
        success: true,
        data: result,
      });
    }
  });

});
app.listen(port, () => {
  console.log(`Server is Runinnig on port........${port}🚀`);
});
