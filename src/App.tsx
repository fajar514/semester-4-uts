import "./App.css";

import Header from "./components/Header";
import Footer from "./components/Footer";

function App() {
  return (
    <div className="body">

      {/* HEADER COMPONENT */}
      <Header />

      {/* CONTENT */}
      <section className="hero">

        <div className="hero-text">

          <h2>Claim Garansi PC & Komputer</h2>

          <p>
            Jay-Computer melayani claim garansi untuk PC, processor, VGA,
            motherboard, RAM, SSD, dan berbagai perangkat komputer lainnya.
            Isi form di bawah untuk mengajukan claim garansi produk Anda.
          </p>

          <a href="#contact" className="btn">
            Ajukan Garansi
          </a>

        </div>

        <img
          src="https://images.unsplash.com/photo-1593640408182-31c70c8268f5?q=80&w=1200&auto=format&fit=crop"
          alt="pc service"
        />

      </section>

      {/* CONTACT FORM */}
      <section className="contact" id="contact">

        <h2>Form Claim Garansi</h2>

        <div className="form-container">

          <form>

            <div className="form-group">
              <label>Nama Lengkap</label>

              <input
                type="text"
                placeholder="Masukkan nama lengkap"
              />
            </div>

            <div className="form-group">
              <label>Email</label>

              <input
                type="email"
                placeholder="Masukkan email"
              />
            </div>

            <div className="form-group">
              <label>Judul Pesan</label>

              <input
                type="text"
                placeholder="Contoh: Claim Garansi VGA"
              />
            </div>

            <div className="form-group">
              <label>Pesan / Keluhan</label>

              <textarea
                placeholder="Jelaskan kerusakan atau kendala produk anda..."
              ></textarea>
            </div>

            <button type="submit" className="submit-btn">
              Kirim Claim Garansi
            </button>

          </form>

        </div>

      </section>

      {/* FOOTER COMPONENT */}
      <Footer />

    </div>
  );
}

export default App;