export default function Home() {
    return (
        <>
            {/* Hero */}
            <div className="container my-5">
                <div className="row p-4 pb-0 pe-lg-0 pt-lg-5 align-items-center rounded-3 border shadow-lg">
                    <div className="col-lg-7 p-3 p-lg-5 pt-lg-3">
                        <h1 className="display-4 fw-bold lh-1">Tere Lie : Bulan</h1>
                        <p className="lead">
                            Menceritakan seorang anak yang ditinggal pergi keluar dan hidup sebatang
                            kara di tengah kota yang kejam
                        </p>
                        <div className="d-grid gap-2 d-md-flex justify-content-md-start mb-4 mb-lg-3">
                            <button
                                type="button"
                                className="btn btn-primary btn-lg px-4 me-md-2 fw-bold"
                            >
                                Buy Now
                            </button>
                            <button
                                type="button"
                                className="btn btn-outline-secondary btn-lg px-4"
                            >
                                Detail
                            </button>
                        </div>
                    </div>
                    <div className="col-lg-4 offset-lg-1 p-0 overflow-hidden shadow-lg">
                        <img
                            className="rounded-lg-3"
                            src="https://picsum.photos/seed/picsum/200/300"
                            alt="Foto hero"
                            width="720"
                        />
                    </div>
                </div>
            </div>

        //   {/* Produk */}
            <section className="py-5 text-center container">
                <div className="row py-lg-5">
                    <div className="col-lg-6 col-md-8 mx-auto">
                        <h1 className="fw-light">Best selling</h1>
                        <p className="lead text-muted">
                            Something short and leading about the collection below—its contents, the
                            creator, etc. Make it short and sweet, but not too short so folks don’t
                            simply skip over it entirely.
                        </p>
                        <p>
                            <a href="#" className="btn btn-primary my-2 m-2">
                                Views
                            </a>
                            <a href="#" className="btn btn-secondary my-2">
                                Other Book
                            </a>
                        </p>
                    </div>
                </div>
            </section>

        //   {/* Album Section */}
            <div className="album py-5 bg-light">
                <div className="container">

                    <div className="row row-cols-1 row-cols-sm-2 row-cols-md-3 g-3">
                        <div className="col">
                            <div className="card shadow-sm">
                                <img
                                    src="https://picsum.photos/200/300"
                                    className="bd-placeholder-img card-img-top"
                                    alt="Random"
                                    width="100%"
                                    height="225"
                                />

                                <div className="card-body">
                                    <p className="card-text">
                                        This is a wider card with supporting text below as a natural lead-in to additional content.
                                        This content is a little bit longer.
                                    </p>
                                    <div className="d-flex justify-content-between align-items-center">
                                        <div className="btn-group">
                                            <button type="button" className="btn btn-sm btn-outline-secondary">View</button>
                                            <button type="button" className="btn btn-sm btn-outline-secondary">Edit</button>
                                        </div>
                                        <small className="text-muted">9 mins</small>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="col">
                            <div className="card shadow-sm">
                                <img
                                    src="https://picsum.photos/200/300"
                                    className="bd-placeholder-img card-img-top"
                                    alt="Random"
                                    width="100%"
                                    height="225"
                                />

                                <div className="card-body">
                                    <p className="card-text">
                                        This is a wider card with supporting text below as a natural lead-in to additional content.
                                        This content is a little bit longer.
                                    </p>
                                    <div className="d-flex justify-content-between align-items-center">
                                        <div className="btn-group">
                                            <button type="button" className="btn btn-sm btn-outline-secondary">View</button>
                                            <button type="button" className="btn btn-sm btn-outline-secondary">Edit</button>
                                        </div>
                                        <small className="text-muted">9 mins</small>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="col">
                            <div className="card shadow-sm">
                                <img
                                    src="https://picsum.photos/200/300"
                                    className="bd-placeholder-img card-img-top"
                                    alt="Random"
                                    width="100%"
                                    height="225"
                                />

                                <div className="card-body">
                                    <p className="card-text">
                                        This is a wider card with supporting text below as a natural lead-in to additional content.
                                        This content is a little bit longer.
                                    </p>
                                    <div className="d-flex justify-content-between align-items-center">
                                        <div className="btn-group">
                                            <button type="button" className="btn btn-sm btn-outline-secondary">View</button>
                                            <button type="button" className="btn btn-sm btn-outline-secondary">Edit</button>
                                        </div>
                                        <small className="text-muted">9 mins</small>
                                    </div>
                                </div>
                            </div>
                        </div>


                        <div className="col">
                            <div className="card shadow-sm">
                                <img
                                    src="https://picsum.photos/200/300"
                                    className="bd-placeholder-img card-img-top"
                                    alt="Random"
                                    width="100%"
                                    height="225"
                                />

                                <div className="card-body">
                                    <p className="card-text">
                                        This is a wider card with supporting text below as a natural lead-in to additional content.
                                        This content is a little bit longer.
                                    </p>
                                    <div className="d-flex justify-content-between align-items-center">
                                        <div className="btn-group">
                                            <button type="button" className="btn btn-sm btn-outline-secondary">View</button>
                                            <button type="button" className="btn btn-sm btn-outline-secondary">Edit</button>
                                        </div>
                                        <small className="text-muted">9 mins</small>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="col">
                            <div className="card shadow-sm">
                                <img
                                    src="https://picsum.photos/200/300"
                                    className="bd-placeholder-img card-img-top"
                                    alt="Random"
                                    width="100%"
                                    height="225"
                                />

                                <div className="card-body">
                                    <p className="card-text">
                                        This is a wider card with supporting text below as a natural lead-in to additional content.
                                        This content is a little bit longer.
                                    </p>
                                    <div className="d-flex justify-content-between align-items-center">
                                        <div className="btn-group">
                                            <button type="button" className="btn btn-sm btn-outline-secondary">View</button>
                                            <button type="button" className="btn btn-sm btn-outline-secondary">Edit</button>
                                        </div>
                                        <small className="text-muted">9 mins</small>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="col">
                            <div className="card shadow-sm">
                                <img
                                    src="https://picsum.photos/200/300"
                                    className="bd-placeholder-img card-img-top"
                                    alt="Random"
                                    width="100%"
                                    height="225"
                                />

                                <div className="card-body">
                                    <p className="card-text">
                                        This is a wider card with supporting text below as a natural lead-in to additional content.
                                        This content is a little bit longer.
                                    </p>
                                    <div className="d-flex justify-content-between align-items-center">
                                        <div className="btn-group">
                                            <button type="button" className="btn btn-sm btn-outline-secondary">View</button>
                                            <button type="button" className="btn btn-sm btn-outline-secondary">Edit</button>
                                        </div>
                                        <small className="text-muted">9 mins</small>
                                    </div>
                                </div>
                            </div>
                        </div>


                        <div className="col">
                            <div className="card shadow-sm">
                                <img
                                    src="https://picsum.photos/200/300"
                                    className="bd-placeholder-img card-img-top"
                                    alt="Random"
                                    width="100%"
                                    height="225"
                                />

                                <div className="card-body">
                                    <p className="card-text">
                                        This is a wider card with supporting text below as a natural lead-in to additional content.
                                        This content is a little bit longer.
                                    </p>
                                    <div className="d-flex justify-content-between align-items-center">
                                        <div className="btn-group">
                                            <button type="button" className="btn btn-sm btn-outline-secondary">View</button>
                                            <button type="button" className="btn btn-sm btn-outline-secondary">Edit</button>
                                        </div>
                                        <small className="text-muted">9 mins</small>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="col">
                            <div className="card shadow-sm">
                                <img
                                    src="https://picsum.photos/200/300"
                                    className="bd-placeholder-img card-img-top"
                                    alt="Random"
                                    width="100%"
                                    height="225"
                                />

                                <div className="card-body">
                                    <p className="card-text">
                                        This is a wider card with supporting text below as a natural lead-in to additional content.
                                        This content is a little bit longer.
                                    </p>
                                    <div className="d-flex justify-content-between align-items-center">
                                        <div className="btn-group">
                                            <button type="button" className="btn btn-sm btn-outline-secondary">View</button>
                                            <button type="button" className="btn btn-sm btn-outline-secondary">Edit</button>
                                        </div>
                                        <small className="text-muted">9 mins</small>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="col">
                            <div className="card shadow-sm">
                                <img
                                    src="https://picsum.photos/200/300"
                                    className="bd-placeholder-img card-img-top"
                                    alt="Random"
                                    width="100%"
                                    height="225"
                                />

                                <div className="card-body">
                                    <p className="card-text">
                                        This is a wider card with supporting text below as a natural lead-in to additional content.
                                        This content is a little bit longer.
                                    </p>
                                    <div className="d-flex justify-content-between align-items-center">
                                        <div className="btn-group">
                                            <button type="button" className="btn btn-sm btn-outline-secondary">View</button>
                                            <button type="button" className="btn btn-sm btn-outline-secondary">Edit</button>
                                        </div>
                                        <small className="text-muted">9 mins</small>
                                    </div>
                                </div>
                            </div>
                        </div>

                    </div>
                </div>
            </div>
        </>
    );
}
