import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";
import Button from "react-bootstrap/Button";
import { BsBoxArrowUpRight } from "react-icons/bs";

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
      <Row>
        <Col>
          <div>
            <article id="presentacion-moveon">
              <Row className="d-md-flex gap-4 align-items-center">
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
                  {/* <p>
                    <b>Herramientas: </b>Investigación, bocetos, Figma
                  </p> */}
                </Col>
              </Row>
            </article>

            <article id="enlaces-rapidos">
              <Row className="bg-nekoramen-color-bg mt-5">
                <Col className="d-md-flex flex-column align-items-center justify-content-center py-3">
                  <h2 className="fs-4 text-center">ENLACES RÁPIDOS</h2>
                  <div className="mt-3 enlaces-rapidos text-center">
                    <a
                      href="https://neko-ramen.netlify.app/"
                      target="_blank"
                      rel="noopener noreferrer"
                      variant="outline-moveon-color-dark"
                      className="d-inline-flex align-items-center gap-2 fs-6 fw-bold text-nekoramen-color-dark"
                    >
                     VER WEB{" "}
                      <BsBoxArrowUpRight size={16} aria-hidden="true" />
                    </a>
                    <a
                      href="https://www.figma.com/design/tbWp51xWwgLV28UUm3tySj/Wireframes?node-id=0-1&t=PpfFYJBnY9Os4FUp-1"
                      target="_blank"
                      rel="noopener noreferrer"
                      variant="outline-moveon-color-dark"
                      className="d-inline-flex align-items-center gap-2 fs-6 fw-bold text-moveon-color-dark mx-4"
                    >
                      WIREFRAMES{" "}
                      <BsBoxArrowUpRight size={16} aria-hidden="true" />
                    </a>
                    <a
                      href="https://www.figma.com/design/UD5Y5qB0r0e4ydBDwGj95S/Prototipo--Hi-Fi-?node-id=0-1&t=uMgUSAHyCT24w2Rh-1"
                      target="_blank"
                      rel="noopener noreferrer"
                      variant="outline-moveon-color-dark"
                      className="d-inline-flex align-items-center gap-2 fs-6 fw-bold text-moveon-color-dark me-4"
                    >
                      PROTOTIPO HI-FI{" "}
                      <BsBoxArrowUpRight size={16} aria-hidden="true" />
                    </a>
                    <a
                      href="https://www.figma.com/proto/UD5Y5qB0r0e4ydBDwGj95S/Prototipo--Hi-Fi-?node-id=2077-1344&p=f&viewport=1800%2C-403%2C0.19&t=CugwJjcKbUEm6XJm-1&scaling=scale-down&content-scaling=fixed&starting-point-node-id=2077%3A1344&page-id=0%3A1&desktop-link-click-timestamp=1793898347646&desktop-ul-exp-bucket=po&desktop-ul-pref-conflict=1"
                      target="_blank"
                      rel="noopener noreferrer"
                      variant="outline-moveon-color-dark"
                      className="d-inline-flex align-items-center gap-2 fs-6 fw-bold text-moveon-color-dark"
                    >
                      PROTOTIPO INTERACTIVO{" "}
                      <BsBoxArrowUpRight size={16} aria-hidden="true" />
                    </a>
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
