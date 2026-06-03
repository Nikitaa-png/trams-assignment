function Hero() {
  return (
    <section className="hero">
      <div className="purple-shape"></div>

      <h1 className="hero-title">
        The <span className="underline">thinkers</span> and
        <br />
        doers were <span className="pink">changing</span>
        <br />
        the <span className="green">status</span> Quo with
      </h1>

      <p className="hero-text">
        We are a team of strategists, designers, communicators and
        researchers. Together, we believe that progress only happens when
        you refuse to play things safe.
      </p>

      <div className="avatars">
        <img src="https://i.pravatar.cc/150?img=11" alt="" />
        <img src="https://i.pravatar.cc/150?img=12" alt="" />
        <img src="https://i.pravatar.cc/150?img=13" alt="" />
        <img src="https://i.pravatar.cc/150?img=14" alt="" />
        <img src="https://i.pravatar.cc/150?img=15" alt="" />
        <img src="https://i.pravatar.cc/150?img=16" alt="" />
      </div>
    </section>
  );
}

export default Hero;