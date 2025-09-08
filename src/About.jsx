import "./About.css";
function About() {
  return (
    <>
      <div className="about-page">
        <h1>About Me</h1>
        <div className="about-content">
          <div className="about-image">
            <img
              src="https://preview.colorlib.com/theme/credo/images/credo_img_1.jpg.webp"
              alt="About"
            />
          </div>
          <div className="about-details">
            <div className="skill-group">
              <h5>Photographer</h5>
              <div className="progress-bar-container">
                <div
                  className="progress-bar-fill"
                  style={{ width: "89%" }}
                ></div>
                <div className="progress-tag" style={{ left: "89%" }}>
                  89%
                </div>
              </div>
            </div>
            <div className="skill-group">
              <h5>Wedding</h5>
              <div className="progress-bar-container">
                <div
                  className="progress-bar-fill"
                  style={{ width: "75%" }}
                ></div>
                <div className="progress-tag" style={{ left: "75%" }}>
                  75%
                </div>
              </div>
            </div>
            <div className="skill-group">
              <h5>Events</h5>
              <div className="progress-bar-container">
                <div
                  className="progress-bar-fill"
                  style={{ width: "94%" }}
                ></div>
                <div className="progress-tag" style={{ left: "94%" }}>
                  94%
                </div>
              </div>
            </div>
            <div className="skill-group">
              <h5>Conferences</h5>
              <div className="progress-bar-container">
                <div
                  className="progress-bar-fill"
                  style={{ width: "94%" }}
                ></div>
                <div className="progress-tag" style={{ left: "94%" }}>
                  94%
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="about-para">
        <p>
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Repellat
          repudiandae cupiditate, aspernatur ipsa enim magnam quaerat pariatur
          vero provident necessitatibus amet saepe officiis labore. Provident
          deserunt necessitatibus expedita. Voluptate, solitary?<br /><br /> Lorem ipsum,
          dolor sit amet consectetur adipisicing elit. Explicabo praesentium
          quibusdam minus voluptatem sequi iure amet?
        </p>
      </div>
    </>
  );
}
export default About;
