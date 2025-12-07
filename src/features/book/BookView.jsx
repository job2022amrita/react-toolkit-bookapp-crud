import { useDispatch, useSelector } from "react-redux"
import { deleteBook } from "./bookSlice";
import { useState } from "react";
import CreateBook from "./CreateBook";

const BookView = () => {

    const booklist = useSelector((state) => state.bookApp.book);
    const dispatch = useDispatch();

    const [selectedBook, setSelectedBook] = useState(null);

    const handelDelete = (id) => dispatch(deleteBook(id));
    const handelEdit = (book) => setSelectedBook(book);

    return (
        <div>

            {/* CREATE + EDIT form */}
            <CreateBook 
              selectedBook={selectedBook}
              clearSelectedBook={() => setSelectedBook(null)}
            />

            <h2>List of Books</h2>
            {booklist.length > 0 ? (
                <ul>
                    {booklist.map((book) => (
                        <li key={book.id}>
                            <b>Name:</b> {book.name},
                            <b> Author:</b> {book.author},
                            <b> Price:</b> {book.price}

                            <button className="btn" onClick={() => handelEdit(book)}>edit</button>
                            <button className="btn" onClick={() => handelDelete(book.id)}>delete</button>
                        </li>
                    ))}
                </ul>
            ) : <p>No Books Available</p>}
        </div>
    )
}

export default BookView;
