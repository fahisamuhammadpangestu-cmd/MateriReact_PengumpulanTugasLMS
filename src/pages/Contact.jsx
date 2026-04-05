const Contact = () => {
  return (
    <section id="contact" className="py-5 bg-dark text-white">
      <div className="container">
        <h2 className="text-center fw-bold mb-5 text-light">Hubungi Kami</h2>
        <div className="row justify-content-center">
          <div className="col-md-6">
            <form className="p-4 bg-white rounded shadow text-dark">
              <div className="mb-3">
                <label htmlFor="name" className="form-label fw-bold">Nama Lengkap</label>
                <input type="text" className="form-control" id="name" placeholder="Fahisa..." />
              </div>
              <div className="mb-3">
                <label htmlFor="email" className="form-label fw-bold">Email</label>
                <input type="email" className="form-control" id="email" placeholder="name@example.com" />
              </div>
              <div className="mb-3">
                <label htmlFor="message" className="form-label fw-bold">Pesan</label>
                <textarea className="form-control" id="message" rows="4" placeholder="Tulis pesanmu di sini..."></textarea>
              </div>
              <button type="submit" className="btn btn-primary w-100 fw-bold">Kirim Pesan</button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;