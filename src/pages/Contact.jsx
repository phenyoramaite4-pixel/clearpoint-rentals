import { useState } from 'react';
import {
  ArrowRight,
  Building2,
  CheckCircle2,
  Mail,
  MapPin,
  Phone,
  MessageCircle
} from 'lucide-react';
import { Link } from 'react-router-dom';
import '../styles/StaticPage.css';

function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    enquiryType: 'General Enquiry',
    message: ''
  });

  const [submitted, setSubmitted] = useState(false);

  function handleChange(e) {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  }

  function handleSubmit(e) {
    e.preventDefault();

    const enquiry = {
      ...formData,
      id: Date.now(),
      submittedAt: new Date().toISOString(),
      status: 'Pending'
    };

    const existing =
      JSON.parse(
        localStorage.getItem('clearpointGeneralEnquiries') || '[]'
      );

    localStorage.setItem(
      'clearpointGeneralEnquiries',
      JSON.stringify([enquiry, ...existing])
    );

    setSubmitted(true);
  }

  if (submitted) {
    return (
      <div className="static-page">

        <header className="static-header">
          <div className="static-container static-nav">

            <Link to="/" className="static-brand">
              <span className="static-brand-icon">
                <Building2 size={25} />
              </span>

              <span>
                CLEARPOINT
                <small>TECHNOLOGIES</small>
              </span>
            </Link>

            <nav className="static-nav-links">
              <Link to="/">Home</Link>
              <Link to="/rooms">Find a Room</Link>
              <Link to="/landlord-enquiry">
                Advertise Your Rooms
              </Link>
              <Link to="/about">About Us</Link>
              <Link to="/contact" className="active">
                Contact
              </Link>
            </nav>

            <Link to="/rooms" className="static-nav-button">
              Find Accommodation
            </Link>

          </div>
        </header>


        <main className="contact-success-page">

          <div className="success-card">

            <div className="success-icon">
              <CheckCircle2 size={46} />
            </div>

            <span className="static-eyebrow dark">
              ENQUIRY RECEIVED
            </span>

            <h1>
              Thank You For Contacting Clearpoint.
            </h1>

            <p>
              Your enquiry has been recorded successfully.
              A Clearpoint representative can review your
              message and follow up with you.
            </p>

            <div className="success-actions">
              <Link to="/" className="outline-cta">
                Back To Home
              </Link>

              <Link to="/rooms" className="gold-cta">
                Find A Room
                <ArrowRight size={18} />
              </Link>
            </div>

          </div>

        </main>

      </div>
    );
  }

  return (
    <div className="static-page">

      {/* HEADER */}
      <header className="static-header">
        <div className="static-container static-nav">

          <Link to="/" className="static-brand">
            <span className="static-brand-icon">
              <Building2 size={25} />
            </span>

            <span>
              CLEARPOINT
              <small>TECHNOLOGIES</small>
            </span>
          </Link>

          <nav className="static-nav-links">
            <Link to="/">Home</Link>
            <Link to="/rooms">Find a Room</Link>
            <Link to="/landlord-enquiry">
              Advertise Your Rooms
            </Link>
            <Link to="/about">About Us</Link>
            <Link to="/contact" className="active">
              Contact
            </Link>
          </nav>

          <Link to="/rooms" className="static-nav-button">
            Find Accommodation
          </Link>

        </div>
      </header>


      {/* HERO */}
      <section className="static-hero contact-hero">
        <div className="static-hero-overlay"></div>

        <div className="static-container static-hero-content">

          <span className="static-eyebrow">
            GET IN TOUCH
          </span>

          <h1>
            Let's Start A
            <span> Conversation.</span>
          </h1>

          <p>
            Whether you are looking for accommodation,
            interested in advertising rooms or simply have a
            question, our team is ready to hear from you.
          </p>

        </div>
      </section>


      {/* CONTACT AREA */}
      <section className="static-section contact-main">

        <div className="static-container contact-layout">

          {/* INFORMATION */}
          <div className="contact-details">

            <span className="static-eyebrow dark">
              CONTACT CLEARPOINT
            </span>

            <h2>
              We're Here To Help.
            </h2>

            <p className="contact-intro">
              Send us an enquiry and provide a few details about
              what you need. Our team can then follow up with you.
            </p>


            <div className="contact-info-card">

              <div className="contact-info-row">
                <div className="contact-info-icon">
                  <Mail />
                </div>

                <div>
                  <span>Email</span>
                  <a href="mailto:phenyoramaite4@gmail.com">
                    phenyoramaite4@gmail.com
                  </a>
                </div>
              </div>


              <div className="contact-info-row">
                <div className="contact-info-icon">
                  <Phone />
                </div>

                <div>
                  <span>Phone</span>
                  <p>Contact the Clearpoint team directly</p>
                </div>
              </div>


              <div className="contact-info-row">
                <div className="contact-info-icon">
                  <MapPin />
                </div>

                <div>
                  <span>Service Area</span>
                  <p>Gauteng, South Africa</p>
                </div>
              </div>


              <div className="contact-info-row">
                <div className="contact-info-icon">
                  <MessageCircle />
                </div>

                <div>
                  <span>What Can We Help With?</span>
                  <p>
                    Accommodation, property listings,
                    rental enquiries and general questions.
                  </p>
                </div>
              </div>

            </div>

          </div>


          {/* FORM */}
          <div className="contact-form-card">

            <div className="form-heading">
              <span className="static-eyebrow dark">
                SEND AN ENQUIRY
              </span>

              <h2>
                Tell Us How We Can Help.
              </h2>

              <p>
                Complete the form below and your enquiry will be
                recorded for Clearpoint follow-up.
              </p>
            </div>


            <form onSubmit={handleSubmit}>

              <div className="form-row">

                <div className="form-field">
                  <label>Full Name</label>

                  <input
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Your full name"
                  />
                </div>


                <div className="form-field">
                  <label>Email Address</label>

                  <input
                    name="email"
                    type="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="you@example.com"
                  />
                </div>

              </div>


              <div className="form-row">

                <div className="form-field">
                  <label>Phone Number</label>

                  <input
                    name="phone"
                    required
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="Your contact number"
                  />
                </div>


                <div className="form-field">
                  <label>Enquiry Type</label>

                  <select
                    name="enquiryType"
                    value={formData.enquiryType}
                    onChange={handleChange}
                  >
                    <option>General Enquiry</option>
                    <option>Looking For Accommodation</option>
                    <option>Advertise My Rooms</option>
                    <option>Existing Rental Enquiry</option>
                    <option>Other</option>
                  </select>
                </div>

              </div>


              <div className="form-field">
                <label>Message</label>

                <textarea
                  name="message"
                  required
                  rows="7"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Tell us what you need help with..."
                />
              </div>


              <button type="submit" className="form-submit">
                Send Enquiry
                <ArrowRight size={18} />
              </button>

              <small className="form-note">
                This prototype currently records enquiries locally.
                The production version will connect this form to
                the Clearpoint backend.
              </small>

            </form>

          </div>

        </div>

      </section>


      {/* CTA */}
      <section className="contact-bottom-cta">

        <div className="static-container contact-bottom-inner">

          <div>
            <span className="static-eyebrow">
              LOOKING FOR ACCOMMODATION?
            </span>

            <h2>
              Explore Available Rooms.
            </h2>

            <p>
              Browse our sample listings and discover the kind
              of accommodation Clearpoint will manage.
            </p>
          </div>

          <Link to="/rooms" className="gold-cta">
            Browse Rooms
            <ArrowRight size={18} />
          </Link>

        </div>

      </section>


      {/* FOOTER */}
      <footer className="static-footer">

        <div className="static-container footer-inner">

          <div>
            <div className="footer-logo">
              CLEARPOINT
              <span>TECHNOLOGIES</span>
            </div>

            <p>
              Connecting property owners with people looking
              for a place to call home.
            </p>
          </div>

          <div className="footer-links">
            <Link to="/">Home</Link>
            <Link to="/rooms">Find a Room</Link>
            <Link to="/landlord-enquiry">
              Advertise Rooms
            </Link>
            <Link to="/about">About Us</Link>
          </div>

        </div>

        <div className="static-container footer-bottom">
          © {new Date().getFullYear()} Clearpoint Technologies.
          All rights reserved.
        </div>

      </footer>

    </div>
  );
}

export default Contact;