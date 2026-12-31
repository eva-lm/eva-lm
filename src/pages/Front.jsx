import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import Button from 'react-bootstrap/Button';


import "../Styles/Layout/Projects.scss";


import { useNavigate } from "react-router-dom";
import nekoramenPreview from "../img/front-projects/nekoramen-preview.jpg";

const Front = () => {
    const navigate = useNavigate();
  return (
      <section className="mt-5">
       <h1>Proyectos <span class="text-secondary">Front-end</span></h1>
      <Row>
        <Col>
<div className="project-item border-bottom-secondary-light py-3">
  <div className="d-flex flex-column flex-md-row align-items-md-center gap-4">


  <div className="project-img">
    <picture>
 <img className='' src={nekoramenPreview} alt="" height="350" /> 
    </picture>
  </div>
  <div className="d-flex flex-column justify-content-between align-items-start">
    <div>
  <h3 className='fs-5'>Neko Ramen</h3>
<p>Web responsive para un restaurante japonés.</p>
    </div>
<Button className="mt-3" variant="secondary" onClick={() => navigate("/front-end/nekoramen")}>Ver proyecto</Button>
  </div>
    </div>
</div>
<div className="project-item border-bottom-secondary-light py-3">
  <div className="d-flex flex-column flex-md-row align-items-md-center gap-4">


  <div className="project-img">
    {/* <img className='' src="" alt="" /> */}
  </div>
  <div className="d-flex flex-column justify-content-between align-items-start">
    <div>
  <h3 className='fs-5'>Pokemon</h3>
<p>....</p>
    </div>
 <Button variant="primary" onClick={() => navigate("/ux-ui/nutribite")}>Ver proyecto</Button>
  </div>
    </div>
</div>
    </Col>
      </Row>
      </section>  
      );
};

export default Front;