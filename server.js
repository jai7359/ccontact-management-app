// console.log (" i am in express project")

const express = require ("express");
const errorHandler = require("./middleware/errorHandler");
const dotenv = require ("dotenv").config();
const connectDB = require("./config/dbConnection");
const app = express();

const port = process.env.PORT || 5001;
app.use(express.json());
app.use(errorHandler);

connectDB();

app.use("/api/contacts", require("./routes/contactRoutes"));
app.listen(port, () => {
    console.log(`server running on the port ${port}`);
  });



  