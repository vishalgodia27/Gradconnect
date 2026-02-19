const mongoose = require("mongoose")
function connectTODB() {
    mongoose.connect(process.env.MONGO_URI)
        .then(() => {
            console.log("connected to DB sucessfully")
        })
        .catch((err) => {
            console.log("DB connection error:", err.message)
        })
}
module.exports = connectTODB