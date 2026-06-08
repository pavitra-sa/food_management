const express = require("express");
const cors = require("cors");
const db = require("./db");

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.static("../client"));

require("./routes/auth")(app);
require("./routes/foods")(app);


app.listen(5000, () => {
    console.log("Server running on port 5000");
});