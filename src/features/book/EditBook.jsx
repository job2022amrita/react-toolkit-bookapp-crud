import React, { useState, useEffect } from 'react'
import { useDispatch } from "react-redux";
import { updateBook } from "./bookSlice";

const EditBook = ({ selectedBook, closeForm }) => {

  const [bookdata, setBookdata] = useState({
    id: "",
    name: "",
    author: "",
    price: ""
  });

  const dispatch = useDispatch();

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
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    dispatch(updateBook(bookdata));
    closeForm();
  };

  if (!selectedBook) return null;

  return (
    <div>
      <h1>Edit Book</h1>
      <form onSubmit={handleSubmit}>
        <label>Name:</label>
        <input 
          type="text"
          name="name"
          value={bookdata.name}
          onChange={handleChange}
        />

        <label>Author:</label>
        <input 
          type="text"
          name="author"
          value={bookdata.author}
          onChange={handleChange}
        />

        <label>Price:</label>
        <input 
          type="number"
          name="price"
          value={bookdata.price}
          onChange={handleChange}
        />

        <button type="submit" className="btn">
          Update Book
        </button>
      </form>
    </div>
  );
};

export default EditBook;
