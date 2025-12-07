import React, { useState, useEffect } from 'react'
import { nanoid } from 'nanoid'
import { useDispatch } from 'react-redux'
import { addBook, updateBook } from "./bookSlice";

const CreateBook = ({ selectedBook, clearSelectedBook }) => {

  const [bookdata, setBookdata] = useState({
    name: '',
    author: '',
    price: ''
  });

  const dispatch = useDispatch();

  // If editing, fill form
  useEffect(() => {
    if (selectedBook) {
      setBookdata(selectedBook);
    }
  }, [selectedBook]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setBookdata(prev => ({
      ...prev,
      [name]: value
    }));
  }

  const handleSubmit = (e) => {
    e.preventDefault();

    if (selectedBook) {
      // UPDATE mode
      dispatch(updateBook(bookdata));
      clearSelectedBook(); // reset
    } else {
      // CREATE mode
      dispatch(addBook({ ...bookdata, id: nanoid() }));
    }

    // reset the form
    setBookdata({ name: "", author: "", price: "" });
  }

  return (
    <div>
      <h1>{selectedBook ? "Edit Book" : "Create Book"}</h1>

      <form onSubmit={handleSubmit}>
        <label>Name:</label>
        <input
          type="text"
          name="name"
          value={bookdata.name}
          onChange={handleChange}
          required
        />

        <label>Author:</label>
        <input
          type="text"
          name="author"
          value={bookdata.author}
          onChange={handleChange}
          required
        />

        <label>Price:</label>
        <input
          type="number"
          name="price"
          value={bookdata.price}
          onChange={handleChange}
          required
        />

        <button className="btn" type="submit">
          {selectedBook ? "Update Book" : "Add Book"}
        </button>
      </form>
    </div>
  )
}

export default CreateBook;
