import React from "react";
import Marquee from "react-fast-marquee";
import "bootstrap/dist/css/bootstrap.min.css";

export default function AboutUs() {
  return (
    <section id="about-us" className="about-section">
      <div className="about-card">

        {/* Title */}
        <h2 className="about-title">About JJ Art Academy</h2>

        {/* Main Intro Paragraph */}
        <p className="about-paragraph">
          <strong>JJ Art Academy</strong> is a warm creative space founded by
          <strong> Shankaripandi</strong>. The academy teaches children and adults
          a wide range of artistic styles — from basic sketching to advanced
          canvas and glass painting.
        </p>

        {/* Founder Image + Name */}
        <div className="text-center mb-4">
          <img
            src="https://content.jdmagicbox.com/v2/comp/bangalore/v7/080pxx80.xx80.250404221829.r9v7/catalogue/jj-art-academy-dodsworth-layout-bangalore-fine-art-institutes-c7twctplti.jpg"
            alt="Shankaripandi"
            className="about-founder-img"
          />

          <h5 className="founder-name mt-3">Shankaripandi</h5>
          <p className="text-muted small">Founder & Head Instructor</p>
        </div>

        {/* Feature list - PERFECT 2 column centered */}
        <div className="row justify-content-center mt-4">
          <div className="col-md-5">
            <ul className="about-list">
              <li>Sketching & Pencil Shading</li>
              <li>Watercolour & Acrylic Painting</li>
              <li>Canvas Painting</li>
            </ul>
          </div>
          <div className="col-md-5">
            <ul className="about-list">
              <li>Glass Painting</li>
              <li>Clay Modelling & Crafts</li>
              <li>Mandala & Pattern Art</li>
            </ul>
          </div>
        </div>

        {/* Second paragraph */}
        <p className="about-paragraph mt-4">
          Every student is guided with patience, personal attention and
          encouragement. JJ Art Academy helps you discover creativity with
          fun activities, techniques and hands-on practice.
        </p>

        {/* Marquee Section */}
        <h4 className="text-center mt-5 mb-3">Highlights from JJ Art Academy</h4>

        <Marquee speed={40} gradient={false}>
          <img
            src="https://content.jdmagicbox.com/v2/comp/bangalore/v7/080pxx80.xx80.250404221829.r9v7/catalogue/jj-art-academy-dodsworth-layout-bangalore-fine-art-institutes-zbrqsj3pmk-250.jpg"
            className="marquee-img"
            alt="art1"
          />
          <img
            src="https://content.jdmagicbox.com/v2/comp/bangalore/v7/080pxx80.xx80.250404221829.r9v7/catalogue/jj-art-academy-dodsworth-layout-bangalore-fine-art-institutes-miyjcubt8t-250.jpg"
            className="marquee-img"
            alt="art2"
          />
          <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTYTD9QR8o-Gp3GGzBHFs4Novf0oCGYIunK5Y3bbW_4rQ&s" className="marquee-img" alt="art3" />
          <img src="https://images.jdmagicbox.com/v2/comp/bangalore/v8/080pxx80.xx80.180831154414.q6v8/catalogue/art-hut-whitefield-bangalore-fine-art-institutes-8z5z23cfqy-250.jpg" className="marquee-img" alt="art4" />
        </Marquee>
      </div>
    </section>
  );
}
