/* 
server ko create karna
*/
const express = require("express")
const app = express()
const notemodal = require('./models/note.model')
const cors = require("cors")
const path = require("path")

/* 

post/api/notes 
create new notes and save data in mongobd 
 */
// when we are go any wild card api that does not exist so we return the files what we define or made previously 
//that make the wild card api to make our defined app.jsx files 
//this is used make the default path or that when the rest api path is undefined we have to use this
// when out page reload then the query run on it and try to get the find the index.js .css,.html pages and we desined out pages so rather than the by default page rendering we make the specially our pages should be reload for this we use the this method app.static and there we specify our path to reload that we are extacly want to reload there  and as we know we make the crsip of our code useing npm run build make the extact summary file we placed inside the public folder so we give the path of the public folder for loading the file as once 
// this line share the request to the line number 65 where we deine what to with the wild card apis
app.use(cors())
app.use(express.json());
app.use(express.static(path.join(__dirname, "../public/dist")))//serve built frontend from Backend/public/dist// after inserting the name of the user can acces the folder path make the all the resouces and assets are accesible withe user 
app.post('/api/notes', async (req, res) => {

    const { tittle, desc } = req.body;
    //this thing is called the deconstrunction of the 
    const note = await notemodal.create({
        tittle, desc
    })
    res.status(201).json({
        message: "note created successfully"
    })
})
// we will fetech all the data from mongodb and send console
app.get('/api/info', async (req, res) => {
    const notes = await notemodal.find()
    res.status(200).json({
        message: "notes feteched successfully",
        notes
    })

    // console.log(notes)
})

app.delete('/api/delnot/:id', async (req, res) => {
    const id = req.params.id;
    await notemodal.findByIdAndDelete(id)
    console.log("we have to delete this node" + id)
    res.status(200).json({
        message: "note deleted successfully"
    })
})
app.patch('/api/upnotes/:id', async (req, res) => {
    const id = req.params.id;
    const { desc } = req.body;
    await notemodal.findByIdAndUpdate(id, { desc })
    res.status(200).json({
        message: "note updated scucessfully"
    })
})
//this will handle those api which we are not created or we can say they are used for handle the wildcard of the by  defult enterd respt api
//__dirname = is used to find the path of the folder that are used to find out the folder in which the we make the our folder of the project that only Ex :this can gice the location of till there where app.js file placed 
app.use('*name', (req, res) => {
    // Send the built index.html for any unknown route (SPA fallback)
    res.sendFile(path.join(__dirname, "../public/dist/index.html"))
    console.log("the wild card fetched successfully")
})

module.exports = app