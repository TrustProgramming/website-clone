import { useState } from "react";
import "./Photography.css";

const testimonials = [
  {
    text: `Lorem ipsum dolor sit amet consectetur, adipisicing elit. Explicabo
    consequuntur dicta dolorem eveniet exercitationem omnis, animi dolor,
    cupiditate necessitatibus officia veritatis quos eius itaque. Quo, itaque esse
    quam velit doloribus iusto, nam, quidem qui dignissimos facilis quibusdam
    doloremque veritatis id.`,
    author: "— Ryan Peters",
  },
  {
    text: `Lorem ipsum dolor sit amet consectetur, adipisicing elit. Explicabo
    consequuntur dicta dolorem eveniet exercitationem omnis, animi dolor,
    cupiditate necessitatibus officia veritatis quos eius itaque. Quo, itaque esse
    quam velit doloribus iusto, nam, quidem qui dignissi facilis quibusdam
    doloremque veritatis id.`,
    author: "— Carl Spenser",
  },
  {
    text: `Lorem ipsum dolor sit amet consectetur, adipisicing elit. Explicabo
    consequuntur dicta dolorem eveniet exercitationem omnis, animi dolor,
    cupiditate necessitatibus officia veritatis quos eius itaque. Quo, itaque esse
    quam velit doloribus iusto, nam, quidem qui dign facilis quibusdam
    doloremque veritatis id.`,
    author: "— Graig Smith",
  },
];

function Photography() {
  const [current, setCurrent] = useState(0);

  const next = () => {
    setCurrent((prev) => (prev + 1) % testimonials.length);
  };

  const prev = () => {
    setCurrent(
      (prev) => (prev - 1 + testimonials.length) % testimonials.length
    );
  };
  return (
    <>
      <div className="page-wrapper">
        <h1 className="photo-h1">My Photography</h1>
        <div className="photographer-page">
          <div></div>
          <div className="row-1">
            <div>
              <img
                src="https://preview.colorlib.com/theme/credo/images/img_1.jpg.webp"
                alt=""
              />
            </div>
            <div>
              <img
                src="https://preview.colorlib.com/theme/credo/images/img_2.jpg.webp"
                alt=""
              />
            </div>
            <div>
              <img
                src="https://preview.colorlib.com/theme/credo/images/img_3.jpg.webp"
                alt=""
              />
            </div>
            <div>
              <img
                src="https://preview.colorlib.com/theme/credo/images/img_10.jpg.webp"
                alt=""
              />
            </div>
          </div>
          <div className="row-2">
            <div>
              <img
                src="https://preview.colorlib.com/theme/credo/images/img_4.jpg.webp"
                alt=""
              />
            </div>
            <div>
              <img
                src="https://preview.colorlib.com/theme/credo/images/img_5.jpg.webp"
                alt=""
              />
            </div>
            <div>
              <img
                src="https://preview.colorlib.com/theme/credo/images/img_8.jpg.webp"
                alt=""
              />
            </div>
          </div>
          <div className="row-3">
            <div>
              <img
                src="https://preview.colorlib.com/theme/credo/images/img_6.jpg.webp"
                alt=""
              />
            </div>
            <div>
              <img
                src="https://preview.colorlib.com/theme/credo/images/img_7.jpg.webp"
                alt=""
              />
            </div>
            <div>
              <img
                src="https://preview.colorlib.com/theme/credo/images/img_9.jpg.webp"
                alt=""
              />
            </div>
          </div>
        </div>
      </div>
      <div className="clients-section">
        <h1>What clients are saying</h1>
        <div className="quote-box">
          <p>
            <i>{testimonials[current].text}</i>
          </p>
          <h5>
            <i>{testimonials[current].author}</i>
          </h5>
        </div>
        <div className="navigation-buttons">
          <button onClick={prev}>← Prev</button>
          <button onClick={next}>Next →</button>
        </div>
      </div>
    </>
  );
}
export default Photography;
