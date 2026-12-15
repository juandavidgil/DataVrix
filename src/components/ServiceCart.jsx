
import React, { useState } from "react";
import "./ServiceCart.css";

const TELEFONO = "573214431110";

export default function ServiceCart({
  services,
  onRemove,
  onClear,
}) {
  const [open, setOpen] = useState(false);

  const mensaje = [
    "Hola DataVrix Technologies 👋",
    "",
    "Estoy interesado en recibir información sobre los siguientes servicios:",
    "",
    ...services.map((service, index) => `${index + 1}. ${service.title}`),
    "",
    "Me gustaría conocer más detalles y recibir asesoría sobre estas soluciones.",
  ].join("\n");

  const whatsappUrl = `https://wa.me/${TELEFONO}?text=${encodeURIComponent(mensaje)}`;

  return (
    <div className="service-cart">
      <button
        className="cart-trigger"
        onClick={() => setOpen(!open)}
        aria-label="Ver servicios seleccionados"
        aria-expanded={open}
      >
        <svg viewBox="0 0 24 24" fill="none">
          <path
            d="M4 5h2l2.2 10.2a2 2 0 0 0 2 1.6h7.5a2 2 0 0 0 1.9-1.4L21 9H7"
            stroke="currentColor"
            strokeWidth="1.7"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="10" cy="20" r="1" fill="currentColor" />
          <circle cx="18" cy="20" r="1" fill="currentColor" />
        </svg>

        <span>Mi selección</span>
        <strong>{services.length}</strong>
      </button>

      {open && (
        <>
          <div
            className="cart-overlay"
            onClick={() => setOpen(false)}
          />

          <aside className="cart-panel">
            <div className="cart-header">
              <div>
                <span className="cart-eyebrow">DATAVRIX TECHNOLOGIES</span>
                <h3>Mis servicios</h3>
                <p>
                  Soluciones que te interesan.
                </p>
              </div>

              <button
                className="cart-close"
                onClick={() => setOpen(false)}
                aria-label="Cerrar selección"
              >
                ×
              </button>
            </div>

            <div className="cart-content">
              {services.length === 0 ? (
                <div className="cart-empty">
                  <span>＋</span>
                  <h4>Aún no tienes servicios</h4>
                  <p>
                    Explora nuestras soluciones y agrega las que te interesen.
                  </p>
                  <button onClick={() => setOpen(false)}>
                    Explorar servicios
                  </button>
                </div>
              ) : (
                <>
                  <p className="cart-count">
                    {services.length} servicio(s) seleccionado(s)
                  </p>

                  <div className="cart-items">
                    {services.map((service) => (
                      <article
                        className="cart-item"
                        key={service.title}
                      >
                        <div className="cart-item-icon">✓</div>

                        <div className="cart-item-info">
                          <strong>{service.title}</strong>
                          <span>Servicio seleccionado</span>
                        </div>

                        <button
                          onClick={() => onRemove(service.title)}
                          aria-label={`Eliminar ${service.title}`}
                          title="Eliminar"
                          className="cart-remove"
                        >
                          ×
                        </button>
                      </article>
                    ))}
                  </div>
                </>
              )}
            </div>

            {services.length > 0 && (
              <div className="cart-footer">
                <p>
                  ¿Listo para dar el siguiente paso?
                </p>

                <a
                  className="cart-whatsapp"
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setOpen(false)}
                >
                  Solicitar información por WhatsApp
                  <span>↗</span>
                </a>

                <button
                  className="cart-clear"
                  onClick={onClear}
                >
                  Vaciar selección
                </button>
              </div>
            )}
          </aside>
        </>
      )}
    </div>
  );
}
