import { useState } from "react";
import { 
  FaEnvelope, 
  FaPhoneAlt, 
  FaMapMarkerAlt, 
  FaCheckCircle, 
  FaTimes, 
  FaMap 
} from "react-icons/fa";
import "./Contact.css";

export const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: ""
  });

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);

  const validateForm = () => {
    const tempErrors = {};
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!formData.name.trim()) {
      tempErrors.name = "Name is required.";
    }

    if (!formData.email.trim()) {
      tempErrors.email = "Email is required.";
    } else if (!emailRegex.test(formData.email)) {
      tempErrors.email = "Please enter a valid email address.";
    }

    if (!formData.subject.trim()) {
      tempErrors.subject = "Subject is required.";
    }

    if (!formData.message.trim()) {
      tempErrors.message = "Message cannot be empty.";
    }

    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value
    });
    // Clear validation error when user types
    if (errors[name]) {
      setErrors({
        ...errors,
        [name]: ""
      });
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    setIsSubmitting(true);

    // Simulate API call to send message
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitSuccess(true);
      setFormData({
        name: "",
        email: "",
        subject: "",
        message: ""
      });
    }, 1500);
  };

  return (
    <div className="contact-page">
      {/* Success Modal Overlay */}
      {submitSuccess && (
        <div className="contact-success-overlay">
          <div className="success-modal-card">
            <button className="close-modal-btn" onClick={() => setSubmitSuccess(false)}>
              <FaTimes />
            </button>
            <div className="success-icon-wrapper">
              <FaCheckCircle />
            </div>
            <h3>Message Sent Successfully!</h3>
            <p>
              Thank you for reaching out to ProductHub. We have received your message 
              and our support team will get back to you within 24 hours.
            </p>
            <button className="success-action-btn" onClick={() => setSubmitSuccess(false)}>
              Continue Shopping
            </button>
          </div>
        </div>
      )}

      {/* Left Column: Brand contact headers & quick info links */}
      <div className="contact-left">
        <span className="contact-tag">GET IN TOUCH</span>
        <h1>
          Let's Connect and <br />
          <span>Shop Together 🚀</span>
        </h1>
        <p>
          Have questions about orders, categories, custom deliveries, or platform integration? 
          Fill out the form or reach out via our direct email support channels.
        </p>

        <div className="contact-info">
          <a href="mailto:support@producthub.com" className="info-box-link">
            <div className="info-box">
              <span className="info-icon"><FaEnvelope /></span>
              <div>
                <h5>Email Support</h5>
                <p>support@producthub.com</p>
              </div>
            </div>
          </a>

          <a href="tel:+919000000000" className="info-box-link">
            <div className="info-box">
              <span className="info-icon"><FaPhoneAlt /></span>
              <div>
                <h5>Phone Hotline</h5>
                <p>+91 9000000000</p>
              </div>
            </div>
          </a>

          <div className="info-box static-box">
            <span className="info-icon"><FaMapMarkerAlt /></span>
            <div>
              <h5>Headquarters</h5>
              <p>HITEC City, Hyderabad, India</p>
            </div>
          </div>
        </div>

        {/* Mock Map Locator Card */}
        <div className="mock-map-locator">
          <div className="map-locator-header">
            <FaMap /> <span>Office Locator Map</span>
          </div>
          <div className="map-locator-body">
            <div className="radar-circle"></div>
            <div className="coordinates-label">Hyderabad HQ</div>
            <div className="coordinates-val">17.4483° N, 78.3741° E</div>
          </div>
        </div>
      </div>

      {/* Right Column: Contact Message Form */}
      <div className="contact-right">
        <form onSubmit={handleSubmit} className="contact-form">
          <h2>Send Message</h2>
          <p className="form-subtitle">We would love to hear your thoughts and suggestions</p>

          <div className="form-group">
            <input
              type="text"
              name="name"
              placeholder="Enter your name"
              value={formData.name}
              onChange={handleInputChange}
              className={errors.name ? "input-has-error" : ""}
              disabled={isSubmitting}
            />
            {errors.name && <span className="error-text">{errors.name}</span>}
          </div>

          <div className="form-group">
            <input
              type="email"
              name="email"
              placeholder="Enter your email"
              value={formData.email}
              onChange={handleInputChange}
              className={errors.email ? "input-has-error" : ""}
              disabled={isSubmitting}
            />
            {errors.email && <span className="error-text">{errors.email}</span>}
          </div>

          <div className="form-group">
            <input
              type="text"
              name="subject"
              placeholder="Subject"
              value={formData.subject}
              onChange={handleInputChange}
              className={errors.subject ? "input-has-error" : ""}
              disabled={isSubmitting}
            />
            {errors.subject && <span className="error-text">{errors.subject}</span>}
          </div>

          <div className="form-group">
            <textarea
              name="message"
              rows="5"
              placeholder="Write your message..."
              value={formData.message}
              onChange={handleInputChange}
              className={errors.message ? "input-has-error" : ""}
              disabled={isSubmitting}
            ></textarea>
            {errors.message && <span className="error-text">{errors.message}</span>}
          </div>

          <button type="submit" disabled={isSubmitting}>
            {isSubmitting ? "Sending..." : "Send Message"}
          </button>
        </form>
      </div>
    </div>
  );
};