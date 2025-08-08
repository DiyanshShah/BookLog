import { useState, useEffect } from "react";
import axios from 'axios';
import './App.css'

function App(){
  const [books, setBooks] = useState([])
  const [authors, setAuthors] = useState([])

  useEffect(() => {
    const fetchData = async () => {
      try{
        const bookResponse = await axios.get(`${import.meta.env.VITE_API_BASE_URL}/books/`);
        const authorResponse = await axios.get(`${import.meta.env.VITE_API_BASE_URL}/authors/`)
        setBooks(bookResponse.data);
        setAuthors(authorResponse.data);
      }catch(error){
        console.error("Error Fetching Book: ", error);
      }
    }
    fetchData();
  }, []);

  return (
    <div className="container">
      <header>
        <h1>Book Log</h1>
        <p>Personal Libarry at service</p>
      </header>
      <main>
        <h2>My Books</h2>
        <div className="book-list">
          {books.length > 0?(
            books.map( (book) => (
              <div key={book.id} className="book-card">
                <h3>{book.title}</h3>
                <p>Published: {book.publication_date}</p>
                <div className="authors">
                  <strong>Author:</strong>
                  {book.authors.map((authorID => {
                    const author = authors.find(a => a.id === authorID)
                    return author?(
                      <span key={author.id} className="author-tag">
                        {author.name}
                      </span>
                    ):null
                  }))}
                </div>
              </div>
            ))
          ):(
            <p>No books in your library bozo</p>
          )}
        </div>
      </main>
    </div>
  )
}

export default App;