
function Hero() {
  return (
    <section id="home" className="hero-section">

      {/* Left Content */}
      <div className="hero-content">

        <p className="hero-tag">
          HELLO, I'M DIVYANSHU
        </p>

        <h1>
          Full Stack
          <br />
          <span>Developer.</span>
        </h1>

        <h2>
          Building practical digital solutions.
        </h2>

        <p className="hero-description">
          I build scalable, intuitive and performance-driven
          web applications, combining enterprise experience
          with hands-on development using modern technologies.
        </p>

        <div className="hero-buttons">
          <a href="#projects" className="primary-button">
            Explore My Work →
          </a>

          <a href="#contact" className="secondary-button">
            Get In Touch
          </a>
        </div>

        <div className="hero-socials">
          <a
            href="https://github.com/divyanshuchandraaj97"
            target="_blank"
            rel="noreferrer"
          >
            GitHub ↗
          </a>

          <a
            href="https://www.linkedin.com/in/divyanshu-769397185"
            target="_blank"
            rel="noreferrer"
          >
            LinkedIn ↗
          </a>
        </div>

      </div>

      {/* Right Profile Image */}
      <div className="hero-visual">
        <img
          src="public\images\Profile_pic.png"
          alt="Divyanshu - Full Stack Developer"
          className="profile-image"
        />
      </div>

    </section>
  );
}

export default Hero;
