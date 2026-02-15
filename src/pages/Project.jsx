import React, { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import {
  FaArrowRight,
  FaCode,
  FaPaintBrush,
  FaGem,
  FaRocket,
  FaLayerGroup,
  FaCogs,
  FaLightbulb,
} from "react-icons/fa";
import Navbar from "../components/Navbar.jsx";
import Footer from "../components/Footer.jsx";

const Projects = () => {
  useEffect(() => {
    AOS.init({
      duration: 1000,
      easing: "cubic-bezier(0.25, 0.46, 0.45, 0.94)",
      once: true,
      mirror: false,
      offset: 50,
    });
  }, []);

  // 8 dummy projects
  const projects = [
    {
      title: "E-Commerce Platform",
      desc: "React + Node.js + Stripe integration",
      icon: <FaCode />,
      img: "https://images.unsplash.com/photo-1581091215364-2d6b2fa810d0?q=80&w=2000",
    },
    {
      title: "Brand Redesign",
      desc: "UI/UX revamp for startup",
      icon: <FaPaintBrush />,
      img: "https://images.unsplash.com/photo-1591696331119-c76b48c32aa6?q=80&w=2000",
    },
    {
      title: "Luxury Portfolio",
      desc: "Premium design showcase",
      icon: <FaGem />,
      img: "https://images.unsplash.com/photo-1509228627155-2122c49c9e6c?q=80&w=2000",
    },
    {
      title: "Marketing Website",
      desc: "Lead generation & growth",
      icon: <FaRocket />,
      img: "https://images.unsplash.com/photo-1527689368864-3a821dbccc34?q=80&w=2000",
    },
    {
      title: "App Dashboard",
      desc: "Interactive admin panel",
      icon: <FaLayerGroup />,
      img: "https://images.unsplash.com/photo-1557800636-894a64c1696f?q=80&w=2000",
    },
    {
      title: "Product Launch",
      desc: "Landing page & campaign",
      icon: <FaCogs />,
      img: "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?q=80&w=2000",
    },
    {
      title: "Creative Agency",
      desc: "Brand & design solutions",
      icon: <FaLightbulb />,
      img: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?q=80&w=2000",
    },
    {
      title: "Portfolio Redesign",
      desc: "Modern UI/UX makeover",
      icon: <FaCode />,
      img: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=2000",
    },
  ];

  return (
    <>
      <Navbar />

      <style>{`
        :root {
          --bg-main: linear-gradient(135deg, #f8f9fc 0%, #eef2f7 100%);
          --bg-card: rgba(255, 255, 255, 0.8);
          --text-main: #1a1a1a;
          --text-sub: #64748b;
          --border-color: rgba(0,0,0,0.08);
          --shadow: 0 20px 40px rgba(0,0,0,0.06);
          --btn-bg: #1a1a1a;
          --btn-text: #ffffff;
        }

        body.dark {
          --bg-main: #0f172a;
          --bg-card: rgba(30, 41, 59, 0.7);
          --text-main: #f8fafc;
          --text-sub: #94a3b8;
          --border-color: rgba(255,255,255,0.1);
          --shadow: 0 20px 40px rgba(0,0,0,0.3);
          --btn-bg: #ffffff;
          --btn-text: #0f172a;
        }

        body { background: var(--bg-main); color: var(--text-main); font-family: 'Inter', sans-serif; transition: 0.3s; }

        .wrapper { padding: 8rem 8%; position: relative; }

        /* PAGE HEADER */
        .page-header { text-align: center; margin-bottom: 6rem; }
        .page-header h1 { font-size: 3.8rem; font-weight: 800; margin-bottom: 1rem; }
        .gradient-highlight { background: linear-gradient(90deg, #2563eb, #06b6d4); -webkit-background-clip: text; -webkit-text-fill-color: transparent; }

        /* PROJECT GRID */
        .projects-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 3rem;
        }

        .project-card {
          background: var(--bg-card);
          border: 1px solid var(--border-color);
          border-radius: 24px;
          overflow: hidden;
          box-shadow: var(--shadow);
          transition: transform 0.4s ease, box-shadow 0.4s ease;
          display: flex;
          flex-direction: column;
        }

        .project-card:hover { transform: translateY(-15px); box-shadow: 0 25px 50px -10px #2563eb; }

        .project-img { width: 100%; height: 200px; object-fit: cover; }
        .project-content { padding: 2rem; flex-grow: 1; display: flex; flex-direction: column; gap: 0.8rem; }

        .icon-circle {
          width: 60px; height: 60px; border-radius: 20px;
          background: rgba(0,0,0,0.05); display: flex; align-items: center; justify-content: center;
          font-size: 1.5rem; color: #2563eb;
          transition: 0.5s;
        }

        .project-card:hover .icon-circle { background: #2563eb; color: white; box-shadow: 0 10px 25px -5px #2563eb; }

        .project-content h3 { font-size: 1.5rem; font-weight: 800; margin: 0; color: var(--text-main); }
        .project-content p { color: var(--text-sub); line-height: 1.4; font-size: 0.95rem; flex-grow: 1; }

        .project-btn {
          margin-top: auto;
          text-decoration: none;
          font-weight: 700;
          color: #2563eb;
          display: inline-flex;
          align-items: center;
          gap: 6px;
          transition: 0.3s;
        }

        .project-btn:hover { color: #06b6d4; transform: translateX(4px); }

        /* CTA Section */
        .cta-section { padding: 8rem 0 6rem; display: flex; justify-content: center; }
        .cta-inner {
          width: 100%;
          max-width: 1000px;
          background: linear-gradient(135deg, #ffffff 0%, #f3f4f6 100%);
          border-radius: 36px; border: 2px solid rgba(255,255,255,0.5);
          padding: 5rem; text-align: center; box-shadow: var(--shadow);
        }
        body.dark .cta-inner { background: linear-gradient(135deg, #1e293b 0%, #0f172a 100%); border: 1px solid rgba(255,255,255,0.1); }

        .cta-inner h2 { font-size: 3rem; margin-bottom: 1rem; color: var(--text-main); }
        .cta-inner p { margin-bottom: 2rem; color: var(--text-sub); font-size: 1.2rem; }

        .btn-glow {
          padding: 1rem 3rem;
          border-radius: 50px;
          background: var(--btn-bg);
          color: var(--btn-text);
          font-weight: 700;
          text-decoration: none;
          overflow: hidden;
          display: inline-flex;
          align-items: center;
          gap: 10px;
          transition: all 0.4s ease;
        }

        .btn-glow:hover {
          transform: translateY(-3px);
          background: #3b82f6;
          color: white;
        }

        /* RESPONSIVE */
        @media(max-width:1200px) { .projects-grid { grid-template-columns: repeat(3,1fr); } }
        @media(max-width:900px) { .projects-grid { grid-template-columns: repeat(2,1fr); padding: 0 3%; } }
        @media(max-width:600px) { .projects-grid { grid-template-columns: 1fr; } .wrapper { padding: 5rem 3%; } }
      `}</style>

      <div className="wrapper">
        {/* PAGE HEADER */}
        <div className="page-header" data-aos="fade-up">
          <h1>
            Our <span className="gradient-highlight">Projects</span>
          </h1>
          <p style={{ color: "var(--text-sub)", fontSize: "1.1rem" }}>
            A showcase of our dummy projects in a clean, modern style.
          </p>
        </div>

        {/* PROJECT CARDS */}
        <div className="projects-grid">
          {projects.map((project, index) => (
            <div
              className="project-card"
              key={index}
              data-aos="fade-up"
              data-aos-delay={index * 150}
            >
              <img
                src={project.img}
                alt={project.title}
                className="project-img"
              />
              <div className="project-content">
                <div className="icon-circle">{project.icon}</div>
                <h3>{project.title}</h3>
                <p>{project.desc}</p>
                <a href="/contact" className="project-btn">
                  View Project <FaArrowRight />
                </a>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <section className="cta-section" data-aos="zoom-in">
          <div className="cta-inner">
            <h2>Want a Project Like This?</h2>
            <p>
              We turn your ideas into visually stunning, high-performance
              websites.
            </p>
            <a href="/contact" className="btn-glow">
              Start Your Project <FaArrowRight />
            </a>
          </div>
        </section>
      </div>

      <Footer />
    </>
  );
};

export default Projects;
