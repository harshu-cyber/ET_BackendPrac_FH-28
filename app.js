const express = require("express");
const app = express();
const routes = require("./src/routes/studentroutes");

app.use(express.json());
app.use("/students", routes);

app.listen(3000);





