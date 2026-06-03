import "./App.css";

function App() {
  return (
    <div className="page">
      <header className="navbar">
        <h2>Elementum</h2>

        <nav>
          <a href="#">Home</a>
          <a href="#">About</a>
          <a href="#">Services</a>
          <a href="#">Blog</a>
        </nav>

        <div className="menu">
          <span></span>
          <span></span>
        </div>
      </header>

      <section className="hero">
        <div className="purple-shape"></div>

        <h1>
          The <span className="underline">thinkers</span> and <br />
          doers were <span className="pink">changing</span> <br />
          the <span className="green">status</span> Quo with
        </h1>

        <p>
          We are a team of strategists, designers, communicators and researchers.
          Together, we believe progress only happens when you refuse to play safe.
        </p>

        <div className="people-row">
          <img src="https://i.pravatar.cc/150?img=11" alt="" />
          <img src="https://i.pravatar.cc/150?img=12" alt="" />
          <img src="https://i.pravatar.cc/150?img=13" alt="" />
          <img src="https://i.pravatar.cc/150?img=14" alt="" />
          <img src="https://i.pravatar.cc/150?img=15" alt="" />
        </div>
      </section>
      <section className="split">
  <div>
    <h2>Tomorrow should be better than today</h2>
    <p>
      We help teams and brands move forward with smart ideas, creative
      direction and strong digital experiences.
    </p>
    <button>Read More →</button>
  </div>

  <div className="image-wrap">
    <div className="red-square"></div>
    <img
      src="https://images.unsplash.com/photo-1556761175-b413da4baf72?w=800"
      alt=""
    />
  </div>
</section>

<section className="split reverse">
  <div className="image-wrap">
    <div className="red-triangle"></div>
    <img
      src="https://images.unsplash.com/photo-1552664730-d307ca884978?w=800"
      alt=""
    />
  </div>

  <div>
    <h2>See how we can help you progress</h2>
    <p>
      We build clean interfaces, meaningful websites and responsive user
      experiences that help your work stand out.
    </p>
    <button>Read More →</button>
  </div>
</section>
 <section className="offers">
  <h2>
    What we <span className="green">can</span>
    <br />
    offer you!
  </h2>

  <div className="offer-list">
    <div className="offer-item">
      <p>
        We work together as a team and become an extension of your business.
      </p>

      <h3>Collaborative & partnership</h3>

      <span>+</span>
    </div>

    <div className="offer-item">
      <p>
        Honest communication and clear goals help us achieve better results.
      </p>

      <h3>We talk about our weight</h3>

      <span>+</span>
    </div>

    <div className="offer-item">
      <p>
        Building confidence through design, strategy and digital experiences.
      </p>

      <h3>Piloting digital confidence</h3>

      <span>+</span>
    </div>
  </div>
</section>

<section className="testimonial">
  <img className="face face1" src="https://i.pravatar.cc/150?img=21" alt="" />
  <img className="face face2" src="https://i.pravatar.cc/150?img=22" alt="" />
  <img className="face face3" src="https://i.pravatar.cc/150?img=23" alt="" />
  <img className="face face4" src="https://i.pravatar.cc/150?img=24" alt="" />

  <h2>What our customer says About Us</h2>

  <div className="quote-box">
    <p>
      “The team helped us shape our ideas into a clean and meaningful digital
      experience. Their process was simple, creative and very effective.”
    </p>
  </div>
</section>

<footer className="footer">
  <div className="purple-footer"></div>

  <h2>
    Subscribe to <br />
    our newsletter
  </h2>

  <p>Stay updated with our latest news and creative updates.</p>

  <button>Subscribe Now</button>

  <div className="footer-links">
    <div>
      <h3>Company</h3>
      <a>Home</a>
      <a>About</a>
      <a>Services</a>
    </div>

    <div>
      <h3>Support</h3>
      <a>FAQ</a>
      <a>Contact</a>
      <a>Help Center</a>
    </div>

    <div>
      <h3>Social</h3>
      <a>Instagram</a>
      <a>LinkedIn</a>
      <a>Twitter</a>
    </div>

    <div>
      <h3>Contact</h3>
      <a>hello@elementum.com</a>
      <a>+91 98765 43210</a>
    </div>
  </div>

  <p className="copyright">© 2026 Elementum. All rights reserved.</p>
</footer>

    </div>
  );
}

export default App;