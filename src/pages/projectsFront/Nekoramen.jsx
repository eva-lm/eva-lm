import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";
import Button from "react-bootstrap/Button";
import { BsBoxArrowUpRight } from "react-icons/bs";

import imgHeaderNekoramen from "../../img/front-projects/nekoramen/ramen-cat.png";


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
                        width="500"
                      />
                    </picture>
                  </div>
                </Col>

                <Col className="mt-4 mt-md-2 px-4">
                  <h1 className="fs-3">Nekoramen</h1>
                  <p className="fs-4 fw-light">“Move your way”</p>
                  <p>
                    <b>Desafío: </b>Diseñar una web-app que permita a los
                    usuarios comprar ropa deportiva en línea.
                  </p>

                  <p>
                    <b>Estado inicial: </b>El proyecto se encuentra en una fase
                    inicial (idea). Su marca, colores corporativos y diseño, están aún sin
                    definir.
                  </p>
                  <p>
                    <b>Tipo de proyecto: </b>
                  </p>
                  <ul>
                    <li>UX/UI, Branding</li>
                    <li>Individual</li>
                    <li>Reto de diseño</li>
                  </ul>
                  <p>
                    <b>Duración:</b> 5 semanas
                  </p>
                  <p>
                    <b>Rol: </b>Diseñadora de producto{" "}
                  </p>
                  <p>
                    <b>Herramientas: </b>Investigación, bocetos, Figma
                  </p>
                </Col>
              </Row>
            </article>

            <article id="enlaces-rapidos">
              <Row className="bg-moveon-color-light mt-5">
                <Col className="d-md-flex flex-column align-items-center justify-content-center py-3">
                  <h2 className="fs-4 text-center">ENLACES RÁPIDOS</h2>
                  <div className="mt-3 enlaces-rapidos text-center">
                    <a
                      href="https://www.figma.com/board/GASLjIDLTc3OiyKpmYXFAM/Flujos-de-navegaci%C3%B3n?node-id=2029-525&t=tDx3NXkhLaQgljhH-1"
                      target="_blank"
                      rel="noopener noreferrer"
                      variant="outline-moveon-color-dark"
                      className="d-inline-flex align-items-center gap-2 fs-6 fw-bold text-moveon-color-dark"
                    >
                      FLUJOS DE NAV.{" "}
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

            <article id="design-thingking-steps">
              <Row className="mt-5 design-thinking-container">
                <Col className="d-md-flex flex-column align-items-center justify-content-center py-3">
                  <h2 className="fs-4 text-uppercase text-center">
                    design thinking process
                  </h2>
                  <div className="mt-3">
                    <ul className="d-flex flex-wrap justify-content-center gap-3">
                      <li className="d-flex flex-column align-items-center p-3">
                        <a
                          href="#empatizar"
                          onClick={(e) => irASeccion(e, "empatizar")}
                          className="text-moveon-color-dark text-uppercase px-3 py-1 fs-5 text-white text-decoration-none"
                        >
                          1- Empatizar
                        </a>
                        <ul className="text-center mt-2">
                          <li>
                            <a
                              href="#analisis-competitivo"
                              onClick={(e) =>
                                irASeccion(e, "analisis-competitivo")
                              }
                            >
                              1.1 Análisis Competitivo
                            </a>
                          </li>
                          <li>
                            <a
                              href="#cuestionarios-usuario"
                              onClick={(e) =>
                                irASeccion(e, "cuestionarios-usuario")
                              }
                            >
                              1.2 Cuestionarios de Usuario
                            </a>
                          </li>
                          <li>
                            <a
                              href="#user-persona"
                              onClick={(e) => irASeccion(e, "user-persona")}
                            >
                              1.3 User Persona
                            </a>
                          </li>
                        </ul>
                      </li>
                      <li className="d-flex flex-column align-items-center p-3">
                        <a
                          href="#definir"
                          onClick={(e) => irASeccion(e, "definir")}
                          className="text-moveon-color-dark text-uppercase px-3 py-1 fs-5 text-white text-decoration-none"
                        >
                          2- Definir
                        </a>
                        <ul className="text-center mt-2">
                          <li>
                            <a
                              href="#defincion-problema"
                              onClick={(e) =>
                                irASeccion(e, "defincion-problema")
                              }
                            >
                              2.1 Definición del problema
                            </a>
                          </li>
                          <li>
                            <a
                              href="#como-podriamos"
                              onClick={(e) => irASeccion(e, "como-podriamos")}
                            >
                              2.2 ¿Cómo podríamos...?
                            </a>
                          </li>
                          <li>
                            <a
                              href="#obj-proyecto"
                              onClick={(e) => irASeccion(e, "obj-proyecto")}
                            >
                              2.3 Objetivos del proyecto
                            </a>
                          </li>
                          <li>
                            <a
                              href="#hoja-ruta"
                              onClick={(e) => irASeccion(e, "hoja-ruta")}
                            >
                              2.4 Hoja de ruta de características
                            </a>
                          </li>
                        </ul>
                      </li>
                      <li className="d-flex flex-column align-items-center p-3">
                        <a
                          href="#idear"
                          onClick={(e) => irASeccion(e, "idear")}
                          className="text-moveon-color-dark text-uppercase px-3 py-1 fs-5 text-white text-decoration-none"
                        >
                          3- Idear
                        </a>
                        <ul className="text-center mt-2">
                          <li>
                            <a
                              href="#card-sorting"
                              onClick={(e) => irASeccion(e, "card-sorting")}
                            >
                              3.1 Card sorting
                            </a>
                          </li>
                          <li>
                            <a
                              href="#sitemap"
                              onClick={(e) => irASeccion(e, "sitemap")}
                            >
                              3.2 Sitemap y Diagrama de flujo
                            </a>
                          </li>
                          <li>
                            <a
                              href="#wireframes-baja"
                              onClick={(e) => irASeccion(e, "wireframes-baja")}
                            >
                              3.4 Wireframes de baja fidelidad
                            </a>
                          </li>
                        </ul>
                      </li>
                      <div class="w-100"></div>
                      <li className="d-flex flex-column align-items-center p-3">
                        <a
                          href="#diseñar"
                          onClick={(e) => irASeccion(e, "diseñar")}
                          className="text-moveon-color-dark text-uppercase px-3 py-1 fs-5 text-white text-decoration-none"
                        >
                          4- Diseñar
                        </a>
                        <ul className="text-center mt-2">
                          <li>
                            <a
                              href="#branding"
                              onClick={(e) => irASeccion(e, "branding")}
                            >
                              4.1 Branding
                            </a>
                          </li>
                          <li>
                            <a
                              href="#accesibilidad"
                              onClick={(e) => irASeccion(e, "accesibilidad")}
                            >
                              4.2 Accesibilidad y usabilidad
                            </a>
                          </li>
                          <li>
                            <a
                              href="#prototipo-alta"
                              onClick={(e) => irASeccion(e, "prototipo-alta")}
                            >
                              4.3 Prototipo de alta fidelidad
                            </a>
                          </li>
                          <li>
                            <a
                              href="#flujo"
                              onClick={(e) => irASeccion(e, "flujo")}
                            >
                              4.4 Flujo interactivo
                            </a>
                          </li>
                        </ul>
                      </li>

                      <li className="d-flex flex-column align-items-center p-3">
                        <a
                          href="#test"
                          onClick={(e) => irASeccion(e, "test")}
                          className="text-moveon-color-dark text-uppercase px-3 py-1 fs-5 text-white text-decoration-none"
                        >
                          5- Test
                        </a>
                        <ul className="text-center mt-2">
                          <li>
                            <a
                              href="#definicion-muestra"
                              onClick={(e) =>
                                irASeccion(e, "definicion-muestra")
                              }
                            >
                              5.1 Definición de la muestra
                            </a>
                          </li>
                          <li>
                            <a
                              href="#tareas-test"
                              onClick={(e) => irASeccion(e, "tareas-test")}
                            >
                              5.2 Tareas del test
                            </a>
                          </li>
                          <li>
                            <a
                              href="#resultados"
                              onClick={(e) => irASeccion(e, "resultados")}
                            >
                              5.3 Resultados obtenidos
                            </a>
                          </li>
                        </ul>
                      </li>
                    </ul>
                  </div>
                </Col>
              </Row>
            </article>

            <article id="vision-general">
              <Row className="mt-5">
                <Col className="py-3">
                  <h2 className="fs-4 text-uppercase text-center mb-4">
                    Visión general del proyecto
                  </h2>
                  <div className="mt-3 vision-general-container p-4">
                    <h3 className="fs-5">PROBLEMA</h3>
                    <p>
                      Un cliente del sector retail especializado en ropa y
                      equipamiento deportivo, que tras analizar las tendencias
                      actuales de consumo digital y el crecimiento del eCommerce considera que existe una clara
                      oportunidad de mercado para el desarrollo de una
                      aplicación que permita a los usuarios comprar sus productos.
                    </p>
                  </div>
                  <div className="mt-3 vision-general-container p-4">
                    <h3 className="fs-5">OBJETIVO</h3>
                    <p>
                      El objetivo es diseñar una Progressive Web App (una web
                      que, al ser visualizada desde un móvil o tablet, se verá
                      de forma similar a una app nativa), que ofrezca una
                      experiencia de compra intuitiva y optimizada para
                      dispositivos móviles, manteniendo la coherencia y
                      escalabilidad en otros dispositivo.
                    </p>
                  </div>
                  <div className="mt-3 vision-general-container p-4">
                    <h3 className="fs-5">SOLUCIÓN</h3>
                    <p>
                      Para lograr esto, se llevará a cabo un análisis de la
                      competencia, se harán entrevistas con distintos
                      usuarios para obtener información sobre el comportamiento
                      y sus preferencias. Esta retroalimentación
                      informará a nuestra investigación de mercado, en la que
                      analizaremos las tendencias y las estrategias de la
                      competencia para identificar oportunidades de mejora y
                      diferenciación.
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
