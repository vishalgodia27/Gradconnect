// make an method also for the update query result 
import { useState, useEffect } from 'react'
import axios from "axios"

function App() {
  const [notes, setNotes] = useState([])
   console.log("Hello World ")
  // it only make the rendering 1 time means it stop after 1 time to prevent from looping it used in the state variable magement bus ek baari api call honi chaiye uske baad stop ho jana chaiye
  //it we remove this state varible again and agin try to chage the state varible 
  function fetchNotes()
  {
    axios.get("http://localhost:3000/api/info")
    .then(res=>{
      setNotes(res.data.notes)
    })
  }
  useEffect(()=>{
    fetchNotes()  } ,[])
    //this function is used to hold the data while we are refreshing our oage 
function handlesubmit(e){
  e.preventDefault()
  const {tittle,desc}=e.target.elements;
  // we pass the object as the parameter 
  console.log(tittle.value,desc.value)
  axios.post('http://localhost:3000/api/notes',{
    tittle:tittle.value,
    desc:desc.value
  })
    

}
function handleDeletenode(noteId)
{
console.log(noteId)
axios.delete("http://localhost:3000/api/delnot/"+noteId)
.then(res=>{
  console.log(res.data)
  fetchNotes()
})

}
  return (

    <>
    <form className='note-create-form' onSubmit={handlesubmit}>
      <input name='tittle' type="text" placeholder='Entert tittle' />
      <input name='desc' type="text" placeholder='Enter description' />
      <button >Create Notes</button>
    </form>
        
    <div className="notes">
      {notes.map((note) => (
        <div className="note" key={note._id || note.tittle}>
          <h1>{note.tittle}</h1>
          <p>{note.desc}</p>
          <button onClick={()=>{handleDeletenode(note._id)}}>Delete</button>
        </div>
      ))}
    </div>
    </>

  )
}

export default App
