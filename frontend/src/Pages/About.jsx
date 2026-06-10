import { 
  FaRocket, 
  FaEye, 
  FaUserShield, 
  FaAward, 
  FaHandshake, 
  FaUsers, 
  FaBoxOpen, 
  FaTruckLoading,
  FaHeadphonesAlt
} from "react-icons/fa";
import "./About.css";

export const About = () => {
  return (
    <div className="about-wrapper">
      {/* Hero Banner Section */}
      <section className="about-hero-section">
        <div className="about-hero-overlay"></div>
        <div className="about-hero-content">
          <h1>Crafting the Future of Commerce</h1>
          <p className="about-hero-subtitle">
            Reliable • Hyper-Fast • Customer-Centric Shopping
          </p>
        </div>
      </section>

      {/* Brand Story and Narrative */}
      <section className="story-section">
        <div className="story-container">
          <div className="story-text">
            <span className="story-badge">Our Legacy</span>
            <h2>How ProductHub Started</h2>
            <p>
              Founded in 2026, ProductHub was built on a simple premise: shopping online should be 
              frictionless, fast, and completely secure. What started as a small digital storefront 
              has grown into a modern multi-category platform powered by high-performance technologies 
              like React, Redux, and robust database architectures.
            </p>
            <p>
              We believe in connecting creators, suppliers, and consumers in a seamless loop. By 
              optimizing inventory delivery channels and prioritizing visual clarity in our interface, 
              we ensure that you find what you need within seconds, secure it safely, and receive it on time.
            </p>
          </div>
          <div className="story-visual">
            <img
              src="https://uaewebsitedevelopment.com/wp-content/uploads/2022/08/UI-and-UX.jpg"
              alt="working together mockup"
              className="story-img"
            />
          </div>
        </div>
      </section>

      {/* Mission & Vision Section */}
      <section className="mission-vision-section">
        <div className="mission-vision-grid">
          <div className="mission-card">
            <div className="card-icon-header mission-color">
              <FaRocket />
            </div>
            <h3>Our Mission</h3>
            <p>
              To provide customers with an unparalleled digital retail experience by hosting a diverse 
              range of products, offering transparent pricing, and ensuring that ordering and payment 
              processes are incredibly intuitive.
            </p>
          </div>

          <div className="mission-card">
            <div className="card-icon-header vision-color">
              <FaEye />
            </div>
            <h3>Our Vision</h3>
            <p>
              To become the default destination for premium, secure commerce, bridging technical 
              excellence with aesthetic brilliance, and constantly setting new industry benchmarks 
              for delivery times and customer support.
            </p>
          </div>
        </div>
      </section>

      {/* Stats Section with 24/7 Support */}
      <section className="stats-section">
        <div className="stats-container">
          <div className="stat-box">
            <div className="stat-icon"><FaUsers /></div>
            <h2>50K+</h2>
            <p>Happy Customers</p>
          </div>

          <div className="stat-box">
            <div className="stat-icon"><FaBoxOpen /></div>
            <h2>10K+</h2>
            <p>Products Listed</p>
          </div>

          <div className="stat-box">
            <div className="stat-icon"><FaTruckLoading /></div>
            <h2>150K+</h2>
            <p>Orders Delivered</p>
          </div>

          <div className="stat-box">
            <div className="stat-icon"><FaHeadphonesAlt /></div>
            <h2>24/7</h2>
            <p>Support Availability</p>
          </div>
        </div>
      </section>

      {/* Why Choose Us Feature Grid */}
      <section className="values-section">
        <div className="values-header">
          <h2>Why Choose Us</h2>
          <p>The core values that differentiate ProductHub from other platforms</p>
        </div>

        <div className="values-grid">
          <div className="value-item-card">
            <div className="value-icon"><FaAward /></div>
            <h4>Uncompromising Quality</h4>
            <p>We work directly with certified suppliers to guarantee that all listed products meet global standards.</p>
          </div>

          <div className="value-item-card">
            <div className="value-icon"><FaHandshake /></div>
            <h4>Absolute Integrity</h4>
            <p>We stand for transparent pricing, clear return policy protocols, and absolute security of user credentials.</p>
          </div>

          <div className="value-item-card">
            <div className="value-icon"><FaUserShield /></div>
            <h4>Customer First</h4>
            <p>Every feature, update, and delivery route is designed with our end customer's convenience in mind.</p>
          </div>
        </div>
      </section>
    </div>
  );
};