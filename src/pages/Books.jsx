import React, { useState } from "react";
import booksData from "../utils/books";
import BookList from "../components/BookList";

function Books() {
  const [bookList, setBookList] = useState(booksData);

  const addBook = (book) => {
    alert(`📚 Buku "${book.title}" berhasil ditambahkan ke daftar Anda!`);
  };

  return (
    <div className="container mt-5">
      <h2 className="mb-4 text-center">Daftar Buku</h2>
      <BookList books={bookList} addBook={addBook} />
    </div>
  );
}

export default Books;
