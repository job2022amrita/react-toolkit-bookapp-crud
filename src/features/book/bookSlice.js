import { createSlice } from "@reduxjs/toolkit";

const initialState = { book: [
    {
        id:1,
        name: "War and Peace",
        author: "Leo Tolstoy",
        price: 1000
    },
    {
        id:2,
        name: "Utopia",
        author: "Sir Thomas Moor",
        price: 700
    }
]}
export const bookSlice = createSlice({
    name: "bookApp",
    initialState,
    reducers:{
     deleteBook: (state, action) => {
        const id = action.payload;
        console.log(id);
        state.book = state.book.filter((book) => book.id !== id)
     },
     addBook: (state, action) => {
      state.book.push(action.payload)
     },
     updateBook: (state, action) => {
        const updatedBook = action.payload;
        const index = state.book.findIndex((b) => b.id === updatedBook.id);
        if (index !== -1) {
            state.book[index] = updatedBook;
        }
    }
    }
})

export const {deleteBook, addBook, updateBook} = bookSlice.actions;

export default bookSlice.reducer;