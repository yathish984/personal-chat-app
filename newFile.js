const mongoose = require("mongoose");

mongoose.connect(process.env.mongodb + srv,
    then(() => console.log("MongoDB connected"))
    .catch(err => console.log(err)));