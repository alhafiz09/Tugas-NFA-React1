import React from "react";

function Team() {
  return (
    <div className="container mt-5">
      <h1 className="text-center mb-4">Our Team</h1>
      <p className="text-center text-muted mb-5">
        Kami adalah tim profesional yang berdedikasi untuk memberikan hasil terbaik kepada klien kami.
      </p>

      <div className="row justify-content-center">
        {/* Anggota 1 */}
        <div className="col-md-3 col-sm-6 mb-4">
          <div className="card shadow-sm border-0">
            <img
              src="https://via.placeholder.com/200"
              className="card-img-top rounded-circle mx-auto mt-3"
              alt="Team Member"
              style={{ width: "150px", height: "150px", objectFit: "cover" }}
            />
            <div className="card-body text-center">
              <h5 className="card-title">M subhan alhafiz</h5>
              <p className="card-text text-muted">Frontend Developer</p>
            </div>
          </div>
        </div>

        {/* Anggota 2 */}
        <div className="col-md-3 col-sm-6 mb-4">
          <div className="card shadow-sm border-0">
            <img
              src="https://via.placeholder.com/200"
              className="card-img-top rounded-circle mx-auto mt-3"
              alt="Team Member"
              style={{ width: "150px", height: "150px", objectFit: "cover" }}
            />
            <div className="card-body text-center">
              <h5 className="card-title">Siti Nurul Ihsani</h5>
              <p className="card-text text-muted">UI/UX Designer</p>
            </div>
          </div>
        </div>

        {/* Anggota 3 */}
        <div className="col-md-3 col-sm-6 mb-4">
          <div className="card shadow-sm border-0">
            <img
              src="https://via.placeholder.com/200"
              className="card-img-top rounded-circle mx-auto mt-3"
              alt="Team Member"
              style={{ width: "150px", height: "150px", objectFit: "cover" }}
            />
            <div className="card-body text-center">
              <h5 className="card-title">Ayame</h5>
              <p className="card-text text-muted">Backend Developer</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Team;
