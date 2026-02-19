/* 
this is for declaration of the new schema and here we are defining the schema 
*/
const mongoose=require("mongoose")
const notesSchema =new mongoose.Schema({
    tittle:String,
    desc:String
})
// we got the infoeges name in the because we define in the last and it will create the folder inside the schema 🗂️ like this tis resposible for defining  the name of the node
const notemodal=mongoose.model("rto",notesSchema)
module.exports=notemodal;