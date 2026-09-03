
import React, { useState } from "react";
import "./App.css";

const features = [
  {
    icon: "▣",
    title: "Modern UI",
    text: "Beautiful and responsive UI built with modern design principles.",
  },
  {
    icon: "ϟ",
    title: "React Components",
    text: "Reusable and clean React components to speed up development.",
  },
  {
    icon: "⌘",
    title: "React Router",
    text: "Practice routing and create multi-page applications seamlessly.",
  },
  {
    icon: "◔",
    title: "State Management",
    text: "Manage state like a pro with Context API, useState and custom hooks.",
  },
];

const projects = [
  {
    title: "Digital Solutions",
    type: "Creative Agency",
    className: "creative",
  },
  {
    title: "E-Commerce Store",
    type: "Online Store",
    className: "shop",
  },
  {
    title: "Our Blog",
    type: "Blog Website",
    className: "blog",
  },
];

function App() {
  const [darkMode, setDarkMode] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => {
    setMenuOpen(false);
  };

  return (
    <div className={darkMode ? "app dark" : "app"}>

      {/* ================= NAVBAR ================= */}

      <header className="navbar">
        <div className="nav-container">

          <a href="#home" className="logo" onClick={closeMenu}>
            <span className="logo-icon">&lt;/&gt;</span>
            <span>
              Dev<span>Practice</span>
            </span>
          </a>

          <nav className={menuOpen ? "nav-links active" : "nav-links"}>
            <a href="#home" className="active-link" onClick={closeMenu}>
              Home
            </a>

            <a href="#about" onClick={closeMenu}>
              About
            </a>

            <a href="#services" onClick={closeMenu}>
              Services
            </a>

            <a href="#projects" onClick={closeMenu}>
              Projects
            </a>

            <a href="#blog" onClick={closeMenu}>
              Blog
            </a>

            <a href="#contact" onClick={closeMenu}>
              Contact
            </a>
          </nav>

          <div className="nav-actions">

            <button
              className="theme-btn"
              onClick={() => setDarkMode(!darkMode)}
              aria-label="Toggle dark mode"
            >
              {darkMode ? "☀" : "☾"}
            </button>

            <a href="#contact" className="nav-button">
              Get Started
            </a>

            <button
              className="menu-btn"
              onClick={() => setMenuOpen(!menuOpen)}
            >
              <span></span>
              <span></span>
              <span></span>
            </button>

          </div>

        </div>
      </header>


      {/* ================= HERO ================= */}

      <main>

        <section className="hero" id="home">

          <div className="hero-bg-circle circle-one"></div>
          <div className="hero-bg-circle circle-two"></div>

          <div className="hero-container">

            <div className="hero-content">

              <p className="small-heading">
                WELCOME TO DEV PRACTICE
              </p>

              <h1>
                Build. Practice.
                <br />
                Become a Better{" "}
                <span>Developer.</span>
              </h1>

              <p className="hero-text">
                This is a practice UI built for React development.
                You can use this to build components, practice routing,
                state management and more.
              </p>

              <div className="hero-buttons">

                <a href="#projects" className="primary-btn">
                  Get Started
                </a>

                <a href="#projects" className="secondary-btn">
                  View Projects
                </a>

              </div>

            </div>


            {/* Code Editor */}

            <div className="code-window">

              <div className="window-top">
                <div className="window-dot red"></div>
                <div className="window-dot yellow"></div>
                <div className="window-dot green"></div>
              </div>

              <div className="code-body">

                <div className="code-sidebar">
                  <span></span>
                  <span></span>
                  <span></span>
                  <span></span>
                  <span></span>
                </div>

                <div className="code-lines">

                  <div className="code-line width-1">
                    <i></i>
                  </div>

                  <div className="code-line width-2">
                    <i></i>
                    <b></b>
                  </div>

                  <div className="code-line width-3">
                    <i></i>
                    <em></em>
                  </div>

                  <div className="code-line width-4">
                    <i></i>
                  </div>

                  <div className="code-line width-2">
                    <i></i>
                    <b></b>
                  </div>

                  <div className="code-line width-5">
                    <i></i>
                  </div>

                  <div className="code-line width-3">
                    <i></i>
                    <em></em>
                  </div>

                  <div className="code-line width-6">
                    <i></i>
                  </div>

                  <div className="code-line width-4">
                    <i></i>
                    <b></b>
                  </div>

                  <div className="code-line width-7">
                    <i></i>
                  </div>

                </div>

                <div className="code-symbol">
                  &lt;/&gt;
                </div>

              </div>

            </div>

          </div>

        </section>


        {/* ================= FEATURES ================= */}

        <section className="features-section" id="services">

          <div className="section-heading">

            <h2>What I Do</h2>

            <p>
              Practice different concepts and build amazing projects.
            </p>

          </div>

          <div className="features-container">

            {features.map((feature, index) => (

              <div className="feature-card" key={index}>

                <div className="feature-icon">
                  {feature.icon}
                </div>

                <h3>{feature.title}</h3>

                <p>{feature.text}</p>

              </div>

            ))}

          </div>

        </section>


        {/* ================= ABOUT ================= */}

        <section className="about-section" id="about">

          <div className="about-container">

            <div className="about-content">

              <p className="section-label">
                ABOUT THIS PROJECT
              </p>

              <h2>
                Learn React by
                <span> Building Real Projects.</span>
              </h2>

              <p>
                This website is designed as a practice project for
                React developers. You can use the UI to practice
                components, props, state, events, routing and more.
              </p>

              <a href="#projects" className="primary-btn">
                Explore Projects
              </a>

            </div>

            <div className="about-box">

              <div className="about-number">01</div>

              <h3>React Practice</h3>

              <p>
                Build reusable components and improve your
                frontend development skills.
              </p>

              <div className="progress">
                <span></span>
              </div>

            </div>

          </div>

        </section>


        {/* ================= PROJECTS ================= */}

        <section className="projects-section" id="projects">

          <div className="section-heading">

            <h2>My Projects</h2>

            <p>
              Some of the projects you can build using this UI.
            </p>

          </div>

          <div className="projects-container">

            {projects.map((project, index) => (

              <div className="project-card" key={index}>

                <div className={`project-preview ${project.className}`}>

                  {project.className === "creative" && (
                    <div className="creative-preview">

                      <div className="preview-nav">
                        <b>Creative.</b>
                        <div>
                          Home &nbsp; About &nbsp; Services &nbsp; Contact
                        </div>
                      </div>

                      <div className="creative-content">
                        <small>Creative</small>
                        <h3>
                          Digital Solutions
                          <br />
                          That Work.
                        </h3>

                        <button>Read More</button>
                      </div>

                    </div>
                  )}


                  {project.className === "shop" && (
                    <div className="shop-preview">

                      <div className="shop-nav">
                        <b>E-Commerce</b>
                        <span>Shop &nbsp; Wishlist &nbsp; Cart</span>
                      </div>

                      <h3>Shop</h3>

                      <div className="products">

                        <div className="product">
                          <div className="shoe black"></div>
                          <p>Nike Air Max</p>
                          <b>$120</b>
                        </div>

                        <div className="product">
                          <div className="shoe brown"></div>
                          <p>Adidas Runner</p>
                          <b>$99</b>
                        </div>

                        <div className="product">
                          <div className="shoe white"></div>
                          <p>Puma Classic</p>
                          <b>$110</b>
                        </div>

                      </div>

                    </div>
                  )}


                  {project.className === "blog" && (
                    <div className="blog-preview">

                      <div className="blog-nav">
                        <b>◉ Blog</b>
                        <span>Home &nbsp; Categories &nbsp; About</span>
                      </div>

                      <h3>Our Blog</h3>

                      <p>
                        Read our latest articles and updates.
                      </p>

                      <div className="blog-cards">

                        <div>
                          <span></span>
                          <b>Mastering React</b>
                        </div>

                        <div>
                          <span></span>
                          <b>Clean Code</b>
                        </div>

                        <div>
                          <span></span>
                          <b>State Management</b>
                        </div>

                      </div>

                    </div>
                  )}

                </div>

                <div className="project-info">

                  <div>
                    <h3>{project.title}</h3>
                    <p>{project.type}</p>
                  </div>

                  <button>→</button>

                </div>

              </div>

            ))}

          </div>

        </section>


        {/* ================= CONTACT ================= */}

        <section className="contact-section" id="contact">

          <div className="contact-container">

            <div>
              <p className="section-label">LET'S BUILD</p>

              <h2>
                Ready to practice
                <span> React?</span>
              </h2>

              <p>
                Start building components and turn your ideas
                into real projects.
              </p>
            </div>

            <a href="mailto:hello@example.com" className="contact-btn">
              Get Started →
            </a>

          </div>

        </section>

      </main>


      {/* ================= FOOTER ================= */}

      <footer>

        <div className="footer-container">

          <div className="footer-logo">
            &lt;/&gt; Dev<span>Practice</span>
          </div>

          <p>
            Built for React practice.
          </p>

          <p>
            © 2026 DevPractice. All rights reserved.
          </p>

        </div>

      </footer>

    </div>
  );
}

export default App;