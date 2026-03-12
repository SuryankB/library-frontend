import { deleteBook } from "../services/api"

export default function BookTable({ books, refresh }) {

const removeBook = async(id)=>{
await deleteBook(id)
refresh()
}

const editBook = async(book)=>{

const newCopies = prompt(
"Enter new available copies:",
book.availableCopies
)

if(newCopies === null) return

await fetch(
"https://library-backend-n1sw.onrender.com/api/books/"+book._id,
{
method:"PUT",
headers:{
"Content-Type":"application/json"
},
body:JSON.stringify({
availableCopies:Number(newCopies)
})
}
)

refresh()

}

return(

<div className="bg-white rounded-xl shadow overflow-hidden">

<table className="w-full text-left">

<thead className="bg-indigo-600 text-white">

<tr>

<th className="p-3">Title</th>
<th className="p-3">Author</th>
<th className="p-3">Genre</th>
<th className="p-3">Publisher</th>
<th className="p-3">Total</th>
<th className="p-3">Available</th>
<th className="p-3">Status</th>
<th className="p-3">Action</th>

</tr>

</thead>

<tbody>

{books.map(book => (

<tr key={book._id} className="border-b">

<td className="p-3">{book.title}</td>
<td className="p-3">{book.author}</td>
<td className="p-3">{book.genre}</td>
<td className="p-3">{book.publisher}</td>

<td className="p-3">{book.totalCopies}</td>

<td className="p-3">{book.availableCopies}</td>

<td className="p-3">

<span className={`px-3 py-1 rounded text-white ${
book.status === "Available"
? "bg-green-500"
: "bg-red-500"
}`}>

{book.status}

</span>

</td>

<td className="p-3 space-x-2">

<button
onClick={()=>editBook(book)}
className="bg-blue-500 text-white px-3 py-1 rounded hover:bg-blue-600"
>
Edit
</button>

<button
onClick={()=>removeBook(book._id)}
className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600"
>
Delete
</button>

</td>

</tr>

))}

</tbody>

</table>

</div>

)

}