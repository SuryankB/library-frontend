import {useState} from "react"
import {addBook} from "../services/api"

export default function AddBook({refresh}){

const [book,setBook]=useState({
title:"",
author:"",
isbn:"",
genre:"",
publisher:"",
totalCopies:1
})

const handleChange=(e)=>{
setBook({...book,[e.target.name]:e.target.value})
}

const handleSubmit=async(e)=>{
e.preventDefault()

await addBook(book)

setBook({
title:"",
author:"",
isbn:"",
genre:"",
publisher:"",
totalCopies:1
})

refresh()
}

return(

<div className="bg-white p-6 rounded-xl shadow mb-6">

<h2 className="text-lg font-semibold mb-4">
Add New Book
</h2>

<form onSubmit={handleSubmit} className="grid grid-cols-2 gap-4">

<input name="title" value={book.title} onChange={handleChange} placeholder="Title" className="border p-2 rounded"/>

<input name="author" value={book.author} onChange={handleChange} placeholder="Author" className="border p-2 rounded"/>

<input name="isbn" value={book.isbn} onChange={handleChange} placeholder="ISBN" className="border p-2 rounded"/>

<input name="genre" value={book.genre} onChange={handleChange} placeholder="Genre" className="border p-2 rounded"/>

<input name="publisher" value={book.publisher} onChange={handleChange} placeholder="Publisher" className="border p-2 rounded"/>

<input name="totalCopies" value={book.totalCopies} onChange={handleChange} placeholder="Copies" className="border p-2 rounded"/>

<button className="col-span-2 bg-indigo-600 text-white py-2 rounded hover:bg-indigo-700">

Add Book

</button>

</form>

</div>

)

}