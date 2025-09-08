import Button from "react-bootstrap/Button";
import "./Home.css";

function Home() {
  return (
    <div className="home-page">
      <div className="all-content">
        <div>
          <h1>I'm Craig Smith</h1>
          <p>Photographer | Speaker</p>
          <div>
            <h4 className="paragraph">
              Lorem ipsum dolor, sit amet consectetur adipisicing elit.
              Veritatis alias quae magnam doloribus sit debitis quos deleniti
              exercitationem modi amet.
            </h4>
          </div>
          <Button className="button">Contact Me</Button>
        </div>
      </div>
    </div>
  );
}

export default Home;
