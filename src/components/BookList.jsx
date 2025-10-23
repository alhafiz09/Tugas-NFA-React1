import React from "react";

function BookList({ books, addBook }) {
  return (
    <div className="row">
      {books.map((book) => (
        <div className="col-md-4 mb-4" key={book.id}>
          <div className="card h-100 shadow-sm">
            <img src={book.image} className="card-img-top" alt={book.title} />
            <div className="card-body">
              <h5 className="card-title">{book.title}</h5>
              <p className="text-muted">oleh {book.author} ({book.year})</p>
              <p className="card-text">{book.description}</p>
              <button onClick={() => addBook(book)} className="btn btn-primary">
                Tambah ke Daftar
              </button>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

export default BookList;
