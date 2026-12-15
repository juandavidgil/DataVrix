
import React, { useEffect, useState } from "react";
import "./App.css";

import Brand from "./components/Brand";
import Dashboard from "./components/Dashboard";
import Eyebrow from "./components/Eyebrow";
import ServiceCart from "./components/ServiceCart";

const TELEFONO = "573214431110";

const MENSAJE_GENERAL =
  "Hola DataVrix Technologies 👋, quiero recibir información sobre sus servicios.";

const WHATSAPP_GENERAL = `https://wa.me/${TELEFONO}?text=${encodeURIComponent(
  MENSAJE_GENERAL
)}`;

const Arrow = () => (
  <svg viewBox="0 0 20 20" fill="none" aria-hidden="true">
    <path
      d="M4 10h11m-4-4 4 4-4 4"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const services = [
  {
    title: "Páginas web",
    description:
      "Diseñamos y desarrollamos experiencias web atractivas, rápidas y adaptadas a las necesidades de tu negocio.",
    chips: [
      "Diseño responsive",
      "Desarrollo web",
      "Experiencia de usuario",
    ],
    icon: (
      <>
        <rect x="3" y="4" width="18" height="16" rx="2.5" />
        <path d="M3 9h18M8 4v5m8-5v5M7 14h4m2 0h4m-10 3h7" />
      </>
    ),
  },
  {
    title: "Analítica de datos",
    description:
      "Integramos y visualizamos tu información para entender qué está pasando y encontrar dónde actuar.",
    chips: [
      "Dashboards",
      "Indicadores clave",
      "Inteligencia de negocio",
    ],
    icon: <path d="M4 19V5m0 14h17M8 15l3-4 3 2 5-7" />,
  },
  {
    title: "Ciencia de datos",
    description:
      "Aplicamos modelos y métodos estadísticos para revelar patrones y anticipar escenarios con más confianza.",
    chips: [
      "Modelos predictivos",
      "Machine learning",
      "Automatización",
    ],
    icon: (
      <>
        <circle cx="12" cy="12" r="2.2" />
        <ellipse
          cx="12"
          cy="12"
          rx="9"
          ry="4"
          transform="rotate(35 12 12)"
        />
        <ellipse
          cx="12"
          cy="12"
          rx="9"
          ry="4"
          transform="rotate(-35 12 12)"
        />
      </>
    ),
  },
];

const approach = [
  [
    "01",
    "Primero, escuchamos",
    "Conocemos tus objetivos, procesos y desafíos antes de proponer una solución.",
  ],
  [
    "02",
    "Diseñamos con intención",
    "Convertimos necesidades en una experiencia clara y en un plan de trabajo concreto.",
  ],
  [
    "03",
    "Construimos y aprendemos",
    "Desarrollamos, medimos resultados y mejoramos con base en lo que funciona.",
  ],
];

function App() {
  const [menuOpen, setMenuOpen] = useState(false);

  // Servicios seleccionados
  const [selectedTitles, setSelectedTitles] = useState(() => {
    try {
      const saved = JSON.parse(
        localStorage.getItem("datavrix-services")
      );

      return Array.isArray(saved) ? saved : [];
    } catch {
      return [];
    }
  });

  // Guardar selección en localStorage
  useEffect(() => {
    localStorage.setItem(
      "datavrix-services",
      JSON.stringify(selectedTitles)
    );
  }, [selectedTitles]);

  // Obtener objetos completos de los servicios seleccionados
  const selectedServices = services.filter((service) =>
    selectedTitles.includes(service.title)
  );

  // Agregar o quitar un servicio
  const toggleService = (title) => {
    setSelectedTitles((prev) =>
      prev.includes(title)
        ? prev.filter((item) => item !== title)
        : [...prev, title]
    );
  };

  // Eliminar un servicio del carrito
  const removeService = (title) => {
    setSelectedTitles((prev) =>
      prev.filter((item) => item !== title)
    );
  };

  // Vaciar selección
  const clearServices = () => {
    setSelectedTitles([]);
  };

  const closeMenu = () => setMenuOpen(false);

  return (
    <>
      {/* NAVBAR */}
      <header className="topbar">
        <nav
          className="container nav"
          aria-label="Navegación principal"
        >
          <Brand />

          <div
            className={`nav-links${menuOpen ? " is-open" : ""}`}
            id="nav-links"
          >
            <a href="#servicios" onClick={closeMenu}>
              Servicios
            </a>

            <a href="#enfoque" onClick={closeMenu}>
              Nuestro enfoque
            </a>

            <a href="#contacto" onClick={closeMenu}>
              Contacto
            </a>
          </div>

          <a className="button nav-cta" href="#contacto">
            Hablemos de tu proyecto <Arrow />
          </a>

          <button
            className="menu-toggle"
            type="button"
            aria-label={menuOpen ? "Cerrar menú" : "Abrir menú"}
            aria-expanded={menuOpen}
            aria-controls="nav-links"
            onClick={() => setMenuOpen((open) => !open)}
          >
            <svg
              viewBox="0 0 24 24"
              width="21"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M4 7h16M4 12h16M4 17h16"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
              />
            </svg>
          </button>
        </nav>
      </header>

      <main>
        {/* HERO */}
        <section className="hero" id="inicio">
          <div className="container hero-grid">
            <div>
              <Eyebrow>Tecnología con propósito</Eyebrow>

              <h1>
                Tu negocio tiene datos.{" "}
                <span>Hagamos que trabajen.</span>
              </h1>

              <p className="hero-copy">
                Creamos páginas web que conectan con tus clientes y
                soluciones de analítica y ciencia de datos que te ayudan
                a tomar mejores decisiones.
              </p>

              <div className="hero-actions">
                <a className="button" href="#servicios">
                  Descubre lo que hacemos <Arrow />
                </a>

                <a className="text-link" href="#enfoque">
                  Conoce nuestro enfoque →
                </a>
              </div>

              <div className="note">
                <span>✓</span> Soluciones digitales pensadas para crecer contigo
              </div>
            </div>

            <Dashboard />
          </div>
        </section>

        {/* FRANJA DE CONFIANZA */}
        <div className="trust">
          <div className="container trust-inner">
            <span>Una visión integral para tu negocio</span>
            <strong>Diseño web</strong>
            <span>·</span>
            <strong>Analítica</strong>
            <span>·</span>
            <strong>Ciencia de datos</strong>
          </div>
        </div>

        {/* SERVICIOS */}
        <section className="section" id="servicios">
          <div className="container">
            <div className="section-heading">
              <Eyebrow>Lo que hacemos</Eyebrow>

              <h2>Ideas digitales, de principio a dato</h2>

              <p>
                Unimos diseño, tecnología y conocimiento de datos para
                resolver retos reales y abrir nuevas oportunidades de
                crecimiento.
              </p>
            </div>

            <div className="services">
              {services.map((service) => {
                const isSelected = selectedTitles.includes(service.title);

                return (
                  <article
                    className="service-card"
                    key={service.title}
                  >
                    <div className="service-icon" aria-hidden="true">
                      <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.7"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        {service.icon}
                      </svg>
                    </div>

                    <h3>{service.title}</h3>

                    <p>{service.description}</p>

                    <div className="chips">
                      {service.chips.map((chip) => (
                        <span key={chip}>{chip}</span>
                      ))}
                    </div>

                    <button
                      type="button"
                      className={`service-add ${
                        isSelected ? "selected" : ""
                      }`}
                      onClick={() => toggleService(service.title)}
                      aria-pressed={isSelected}
                    >
                      {isSelected
                        ? "Agregado a mi selección ✓"
                        : "Agregar a mi selección +"}
                    </button>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* NUESTRO ENFOQUE */}
        <section className="section soft" id="enfoque">
          <div className="container approach-grid">
            <div className="approach-copy">
              <Eyebrow>Nuestro enfoque</Eyebrow>

              <h2>
                La tecnología importa. Entender tu reto, también.
              </h2>

              <p>
                Trabajamos contigo para que cada solución tenga un
                propósito claro, se integre a tu realidad y evolucione
                junto con tu empresa.
              </p>
            </div>

            <div className="approach-list">
              {approach.map(([number, title, description]) => (
                <article className="approach-item" key={number}>
                  <span className="step">{number}</span>

                  <div>
                    <h3>{title}</h3>
                    <p>{description}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* CONTACTO */}
        <section className="cta" id="contacto">
          <div className="container">
            <div className="cta-panel">
              <div>
                <Eyebrow>El siguiente paso</Eyebrow>

                <h2>
                  ¿Qué podrías lograr con una mejor solución digital?
                </h2>

                <p>
                  Cuéntanos sobre tu proyecto y exploremos cómo el
                  diseño web y los datos pueden impulsar tu negocio.
                </p>
              </div>

              <a
                className="button"
                href={`https://wa.me/${TELEFONO}?text=${encodeURIComponent(
                  MENSAJE_GENERAL
                )}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                Conversemos <Arrow />
              </a>
            </div>
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer>
        <div className="container footer-inner">
          <Brand />

          <span className="footer-note">
            Tecnología que impulsa decisiones.
          </span>

          <div className="footer-links">
            <a href="#servicios">Servicios</a>
            <a href="#enfoque">Nuestro enfoque</a>
            <a href="#contacto">Contacto</a>
          </div>
        </div>
      </footer>

      {/* CARRITO DE SERVICIOS */}
      <ServiceCart
        services={selectedServices}
        onRemove={removeService}
        onClear={clearServices}
      />
    </>
  );
}

export default App;
