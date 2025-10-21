import React from "react";

function Contact() {
  return (
    <div className="container mt-5">
      <h1 className="text-center mb-4">Contact Us</h1>
      <p className="text-center text-muted mb-4">
        Jika kamu memiliki pertanyaan atau ingin bekerja sama, silakan hubungi kami melalui formulir di bawah ini.
      </p>

      <div className="row justify-content-center">
        <div className="col-md-6">
          <div className="card shadow-sm p-4">
            <form>
              <div className="mb-3">
                <label className="form-label">Nama</label>
                <input type="text" className="form-control" placeholder="Masukkan nama kamu" />
              </div>

              <div className="mb-3">
                <label className="form-label">Email</label>
                <input type="email" className="form-control" placeholder="nama@email.com" />
              </div>

              <div className="mb-3">
                <label className="form-label">Pesan</label>
                <textarea className="form-control" rows="4" placeholder="Tulis pesanmu di sini..."></textarea>
              </div>

              <button type="submit" className="btn btn-primary w-100">
                Kirim Pesan
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Contact;
