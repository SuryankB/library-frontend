import { useEffect, useState } from "react"
import { getBooks } from "../services/api"
import AddBook from "../components/AddBook"
import BookTable from "../components/BookTable"

const API = "https://library-backend-n1sw.onrender.com/api/books"

export default function Dashboard(){

const [books,setBooks] = useState([])
const [search,setSearch] = useState("")

const fetchBooks = async ()=>{
const data = await getBooks()
setBooks(data)
}

useEffect(()=>{
fetchBooks()
},[])

const searchBooks = async(value)=>{

setSearch(value)

if(value === ""){
fetchBooks()
return
}

const res = await fetch(`${API}/search?q=${value}`)
const data = await res.json()

setBooks(data)
}

return(

<div className="max-w-6xl mx-auto p-6">

<AddBook refresh={fetchBooks}/>

<input
placeholder="Search by Book ID, Title or Author..."
className="border p-3 rounded w-full mb-4"
value={search}
onChange={(e)=>searchBooks(e.target.value)}
/>

<BookTable books={books} refresh={fetchBooks}/>

</div>

)

}