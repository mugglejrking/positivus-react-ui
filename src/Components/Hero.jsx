import heroImage from "../assets/hero.png";
import Amazon from "../assets/amazon.png";
import Dribbble from "../assets/drible.png";
import Hubspot from "../assets/hubspot.png";
import Notion from "../assets/notion.png";
import Netflix from "..//assets/netflix.png";
import Zoom from "../assets/zoom.png";



function Hero() {
  return (
    <>
    <section className="hero">
      <div className="hero-text">
        <h2>
          Navigating the <br />
          digital landscape <br />
          for success
        </h2> <br />

        <p>
          Our digital marketing agency helps businesses<br/> 
          grow and succeed online through a range of <br/>
          services including SEO, PPC, social media marketing, and content creation.
        </p>
        <br />

        <button className="consult-btn">Book a consultation</button>

      </div>

      <div className="hero-image">
        <img src={heroImage} alt="Marketing illustration" />
      </div>
      {/* Logo Slider */}
      <section className="logo-slider">
        <div className="slider-track">
          {/* First set */}
          <img src={Amazon} alt="logo" />
          <img src={Dribbble} alt="logo" />
          <img src={Hubspot} alt="logo" />
          <img src={Notion} alt="logo" />
          <img src={Netflix} alt="logo" />
          <img src={Zoom} alt="logo" />

          {/* Duplicate set for infinite effect */}
         <img src={Amazon} alt="logo" />
          <img src={Dribbble} alt="logo" />
          <img src={Hubspot} alt="logo" />
          <img src={Notion} alt="logo" />
          <img src={Netflix} alt="logo" />
          <img src={Zoom} alt="logo" />
        </div>
    </section>
    </section>
    </>
  )
}

export default Hero;


