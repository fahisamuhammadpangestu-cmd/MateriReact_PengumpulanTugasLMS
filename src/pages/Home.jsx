const Home = () => {
  return (
    <section id="home" className="py-5 text-center bg-light border-bottom">
      <div className="container py-5">
        <h1 className="display-4 fw-bold text-primary">Halo, Saya Fahisa Muhammad Pangetsu</h1>
        <p className="lead text-secondary mb-4">
          Mahasiswa Teknik Informatika yang berfokus pada Web Development dan UI/UX Design.
        </p>
        <div className="d-grid gap-2 d-sm-flex justify-content-sm-center">
          <a href="#contact" className="btn btn-primary btn-lg px-4 gap-3">Hubungi Saya</a>
          <a href="#team" className="btn btn-outline-secondary btn-lg px-4">Lihat Tim</a>
        </div>
      </div>
    </section>
  );
};

export default Home;