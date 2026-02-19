/* 
server ko start karna 
databse se connet karna 
for using the databse uri from the env folder we have to use the config file  before using we have to config that file 
*/
const app = require("./src/app")
const cors=require("cors")
app.use(cors())
require('dotenv').config()
const connectTODB=require('./src/config/database')
connectTODB()
app.listen(3000, () => {
    console.log("server is running on port no 3000")    
}) 