import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";
import { BsBoxArrowUpRight } from "react-icons/bs";
import { Link } from "react-router-dom";
import { BsArrowLeft } from "react-icons/bs";

import imgHeaderNekoramen from "../../img/front-projects/nekoramen/nekoramen-mock.png";


import "../../Styles/Layout/Ux.scss";

const Nekoramen = () => {
  const irASeccion = (e, id) => {
    e.preventDefault();
    const elemento = document.getElementById(id);
    if (elemento) {
      elemento.scrollIntoView({ behavior: "smooth" });
    }
  };
  return (
    <section className="mt-4 project-detail nekoramen">
      <div className="d-flex justify-content-end py-3">
<Link to="/front-end" className="d-inline-flex align-items-center gap-2 link-secondary">
  <BsArrowLeft aria-hidden="true" />
  <span>Volver a Front-end</span>
</Link>
      </div>
      <Row>
        <Col>
          <div>
            <article id="presentacion-moveon">
              <Row className="d-md-flex gap-4">
                <Col className="mt-2 bg-decoration position-relative">
                  <p className="fs-6 font-mono position-absolute">
                    Project nº.1
                  </p>
                  <div className="h-100 d-flex align-items-center justify-content-center">
                    <picture className="img-container">
                      <img
                        className="img-header-moveon"
                        src={imgHeaderNekoramen}
                        alt="mockups de iphone mostrando la pantalla de inicio de la app"
                        height="500"
                      />
                    </picture>
                  </div>
                </Col>

                <Col className="mt-4 mt-md-2 px-4">
                  <h1 className="fs-3">Nekoramen</h1>
                  <p className="fs-4 fw-light">Web de comida japonesa</p>
                  <p>
                    <b>Desafío: </b>Diseño y desarrollo de una web responsive de un restaurante japonés construida con Parcel, Sass y PostHTML
                  </p>

                  <p>
                    <b>Herramientas: </b>Parcel, Sass (@use), PostHTML, Sharp, Font Awesome
                  </p>
                  <p>
                    <b>Características del proyecto: </b>
                  </p>
                  <ul>
                    <li>Maquetación web de acuerdo con los estándares</li>
                    <li>Crear los recursos gráficos</li>
                    <li>Tratar adecuadamente el contenido multimedia</li>
                    <li>Optimizar el rendimiento</li>
                    <li>Práctica del máster (UOC)</li>
                  </ul>
                  <p>
                    <b>Duración:</b> 2 semanas
                  </p>
                  <p>
                    <b>Rol: </b>Maquetadora y diseñadora web
                  </p>
                  {/* <div className="d-flex gap-3">
                    <div className="btn btn-nekoramen-color">
                    <a
                      href="https://neko-ramen.netlify.app/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="d-inline-flex align-items-center gap-2 fs-6 fw-bold text-white text-decoration-none"
                    >
                      Ver web (Netlify)
                    </a>
                    </div>
                                        <div className="btn btn-outline-nekoramen-color">
                    <a
                      href="https://neko-ramen.netlify.app/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="d-inline-flex align-items-center gap-2 fs-6 fw-bold text-decoration-none"
                    >
                    Ver código (GitHub)
                    </a>
                    </div>

                  </div> */}
                </Col>
              </Row>
            </article>

            <article id="enlaces-rapidos">
              <Row className="enlaces-container mt-5">
                <Col className="d-md-flex flex-column align-items-center justify-content-center py-3">
                  <h2 className="fs-4 text-center">ENLACES </h2>
                  <div className="mt-3 enlaces-rapidos d-flex align-items-center justify-content-center gap-3">

                    <a
                      href="https://neko-ramen.netlify.app/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="d-inline-flex align-items-center gap-2 fs-6 fw-bold link-nekoramen-color"
                    >
                      Ver web (Netlify)
                      <BsBoxArrowUpRight size={16} aria-hidden="true" />
                    </a>
                    <a
                      href="https://github.com/eva-lm/neko-ramen"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="d-inline-flex align-items-center gap-2 fs-6 fw-bold link-nekoramen-color"
                    >
                     Ver código (GitHub)
                      <BsBoxArrowUpRight size={16} aria-hidden="true" />
                    </a>

                  </div>
                </Col>
              </Row>
            </article>
            <article id="vision-general">
              <Row className="mt-5">
                <Col className="py-3">
                  <h2 className="fs-4 text-uppercase text-center mb-4">
                    Descripción del proyecto
                  </h2>
                  <div className="mt-3 descripción-proyecto-container p-4">
                    <h3 className="fs-5">1. Arquitectura y UI</h3>
                    <p>
                      Sitio enfocado en mantener una base limpia y modular entre desarrollo y producción, con un workflow que evita residuos de compilación y soporta navegadores de los últimos 10 años. En la interfaz se combinan recortes poligonales con clip-path (inspirados en sellos), tabs y hovers sutiles, y una vista de detalle con dirección de arte adaptada a móvil y escritorio.
                    </p>
                  </div>
                  <div className="mt-3 descripción-proyecto-container p-4">
                    <h3 className="fs-5">2. Imágenes y rendimiento</h3>
                    <p>
                      Se trabajó la entrega multimedia sirviendo AVIF y WebP con fallback y variantes por densidad/ancho mediante Sharp, reduciendo el peso frente a los PNG originales. El objetivo fue mantener nitidez en portada, carta y banner sin penalizar la carga inicial.
                    </p>
                  </div>
                  <div className="mt-3 descripción-proyecto-container p-4">
                    <h3 className="fs-5">3. Accesibilidad y detalles técnicos</h3>
                    <p>
                      Se priorizó HTML semántico, textos alternativos descriptivos, contraste cuidado y evitar botones con enlaces anidados. El SVG de los kanjis se integró inline para animarlo con CSS y pausarlo automáticamente si el usuario tiene activada la reducción de movimiento.
                    </p>
                  </div>
                </Col>
              </Row>
            </article>

          </div>
        </Col>
      </Row>
    </section>
  );
};

export default Nekoramen;
