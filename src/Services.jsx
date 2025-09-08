import { Button } from "react-bootstrap";
import "./Services.css";

function Services() {
  return (
    <div className="services-page">
      <h1>Services</h1>
      <div className="services-grid">
        <div className="service-card">
          <div className="card-header">
            <h4>Wedding</h4>
            <Button>Subscribe</Button>
          </div>
          <p>
            Lorem ipsum dolor, sit amet consectetur adipisicing elit. Libero
            error totam, omnis, nobis consectetur repellendus voluptate sit
            recusandae, at ea eos facilis modi illum aperiam?
          </p>
        </div>
        <div className="service-card">
          <div className="card-header">
            <h4>Events</h4>
            <Button>Subscribe</Button>
          </div>
          <p>
            Lorem ipsum dolor, sit amet consectetur adipisicing elit. Libero
            error totam, omnis, nobis consectetur repellendus voluptate sit
            recusandae, at ea eos facilis modi illum aperiam?
          </p>
        </div>
        <div className="service-card">
          <div className="card-header">
            <h4>Conferences</h4>
            <Button>Subscribe</Button>
          </div>
          <p>
            Lorem ipsum dolor, sit amet consectetur adipisicing elit. Libero
            error totam, omnis, nobis consectetur repellendus voluptate sit
            recusandae, at ea eos facilis modi illum aperiam?
          </p>
        </div>
        <div className="service-card">
          <div className="card-header">
            <h4>Culture</h4>
            <Button>Subscribe</Button>
          </div>
          <p>
            Lorem ipsum dolor, sit amet consectetur adipisicing elit. Libero
            error totam, omnis, nobis consectetur repellendus voluptate sit
            recusandae, at ea eos facilis modi illum aperiam?
          </p>
        </div>
      </div>
    </div>
  );
}

export default Services;
