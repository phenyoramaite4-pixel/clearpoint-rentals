import {
  ArrowRight,
  Building2,
  CheckCircle2,
  ChevronRight,
  Home as HomeIcon,
  Search,
  ShieldCheck,
  Users,
  Wrench
} from 'lucide-react';
import { Link } from 'react-router-dom';
import '../styles/Home.css';

function Home() {
  return (
    <div className="home-page">

      {/* =========================
          HEADER
      ========================= */}
      <header className="home-header">
        <div className="home-container home-nav">

          <Link to="/" className="home-logo">
            <span className="home-logo-mark">
              <Building2 size={26} />
            </span>

            <span className="home-logo-text">
              CLEARPOINT
              <small>TECHNOLOGIES</small>
            </span>
          </Link>

          <nav className="home-navigation">

            <Link to="/" className="active">
              Home
            </Link>

            <Link to="/rooms">
              Find a Room
            </Link>

            <Link to="/landlord-enquiry">
              Advertise Your Rooms
            </Link>

            <Link to="/about">
              About Us
            </Link>

            <Link to="/contact">
              Contact
            </Link>

          </nav>

          <Link
            to="/rooms"
            className="home-header-button"
          >
            Find Accommodation
          </Link>

        </div>
      </header>


      {/* =========================
          HERO
      ========================= */}
      <main>

        <section className="home-hero">

          <div className="home-hero-overlay"></div>

          <div className="home-container home-hero-content">

            <span className="home-eyebrow">
              PROPERTY MANAGEMENT & ACCOMMODATION
            </span>

            <h1>
              Find A Place.
              <br />
              <span>Start Your Next Chapter.</span>
            </h1>

            <p>
              Discover rooms managed by Clearpoint Technologies
              and experience a more organised way to find
              accommodation.
            </p>


            {/* HERO ACTIONS */}
            <div className="home-hero-actions">

              <Link
                to="/rooms"
                className="home-gold-button"
              >
                Find A Room
                <ArrowRight size={18} />
              </Link>

              <Link
                to="/landlord-enquiry"
                className="home-outline-button"
              >
                Advertise Your Rooms
              </Link>

            </div>


            {/* SEARCH PANEL */}
            <div className="home-search-card">

              <div className="home-search-heading">
                <Search size={19} />

                <div>
                  <strong>Search Available Accommodation</strong>
                  <span>
                    Browse rooms by location and accommodation type.
                  </span>
                </div>
              </div>


              <Link
                to="/rooms"
                className="home-search-action"
              >
                Explore Rooms
                <ChevronRight size={18} />
              </Link>

            </div>

          </div>

        </section>


        {/* =========================
            TRUST BAR
        ========================= */}
        <section className="home-trust-bar">

          <div className="home-container trust-grid">

            <div>
              <CheckCircle2 size={20} />
              <span>
                Reviewed Properties
              </span>
            </div>

            <div>
              <ShieldCheck size={20} />
              <span>
                Clear Rental Process
              </span>
            </div>

            <div>
              <Users size={20} />
              <span>
                Personal Assistance
              </span>
            </div>

            <div>
              <Wrench size={20} />
              <span>
                Maintenance Coordination
              </span>
            </div>

          </div>

        </section>


        {/* =========================
            INTRO
        ========================= */}
        <section className="home-section home-introduction">

          <div className="home-container introduction-grid">

            <div>
              <span className="home-section-eyebrow">
                THE CLEARPOINT APPROACH
              </span>

              <h2>
                More Than A Listing.
                <br />
                A Managed Rental Journey.
              </h2>
            </div>

            <div>

              <p>
                Clearpoint Technologies helps connect property
                owners with people looking for accommodation while
                bringing structure to the rental process.
              </p>

              <p>
                From property enquiries and inspections to room
                listings, viewings and rental administration, our
                approach is designed to make the journey clearer
                for both owners and tenants.
              </p>

              <Link
                to="/about"
                className="text-link"
              >
                Learn More About Clearpoint
                <ArrowRight size={17} />
              </Link>

            </div>

          </div>

        </section>


        {/* =========================
            SERVICES
        ========================= */}
        <section className="home-section home-services">

          <div className="home-container">

            <div className="home-section-heading">

              <div>
                <span className="home-section-eyebrow">
                  WHAT WE DO
                </span>

                <h2>
                  Built Around Better
                  Rental Experiences.
                </h2>
              </div>

              <p>
                We create a structured connection between
                property owners and people searching for
                accommodation.
              </p>

            </div>


            <div className="service-grid">

              <div className="service-card">

                <div className="service-icon">
                  <HomeIcon size={24} />
                </div>

                <span className="service-number">
                  01
                </span>

                <h3>
                  Accommodation Discovery
                </h3>

                <p>
                  Browse rooms and accommodation options
                  according to location, room type and rental
                  requirements.
                </p>

                <Link to="/rooms">
                  Explore Rooms
                  <ArrowRight size={16} />
                </Link>

              </div>


              <div className="service-card">

                <div className="service-icon">
                  <Building2 size={24} />
                </div>

                <span className="service-number">
                  02
                </span>

                <h3>
                  Property Management
                </h3>

                <p>
                  We help property owners bring available rooms
                  into a more organised rental process.
                </p>

                <Link to="/landlord-enquiry">
                  Advertise Your Rooms
                  <ArrowRight size={16} />
                </Link>

              </div>


              <div className="service-card">

                <div className="service-icon">
                  <Users size={24} />
                </div>

                <span className="service-number">
                  03
                </span>

                <h3>
                  Viewing & Rental Support
                </h3>

                <p>
                  Clearpoint coordinates communication and
                  physical viewing arrangements with prospective
                  tenants.
                </p>

                <Link to="/contact">
                  Contact Clearpoint
                  <ArrowRight size={16} />
                </Link>

              </div>

            </div>

          </div>

        </section>


        {/* =========================
            ROOM PREVIEW
        ========================= */}
        <section className="home-section room-preview">

          <div className="home-container">

            <div className="home-section-heading room-heading">

              <div>
                <span className="home-section-eyebrow">
                  FEATURED ACCOMMODATION
                </span>

                <h2>
                  Explore Available Rooms.
                </h2>
              </div>

              <Link
                to="/rooms"
                className="text-link"
              >
                View All Rooms
                <ArrowRight size={17} />
              </Link>

            </div>


            <div className="preview-room-grid">

              <article className="preview-room-card">

                <div className="preview-room-image">
                  <img
                    src="https://images.unsplash.com/photo-1560185008-b033106af5c3?w=900"
                    alt="Modern rental room"
                  />

                  <span>
                    Sample Listing
                  </span>
                </div>

                <div className="preview-room-content">

                  <div className="preview-room-location">
                    Midrand
                  </div>

                  <h3>
                    Modern Single Room
                  </h3>

                  <div className="preview-room-price">
                    R2,500
                    <small>/ month</small>
                  </div>

                  <Link
                    to="/rooms/1"
                    className="preview-room-link"
                  >
                    View Room
                    <ArrowRight size={16} />
                  </Link>

                </div>

              </article>


              <article className="preview-room-card">

                <div className="preview-room-image">
                  <img
                    src="https://images.unsplash.com/photo-1598928506311-c55ded91a20c?w=900"
                    alt="Affordable rental room"
                  />

                  <span>
                    Sample Listing
                  </span>
                </div>

                <div className="preview-room-content">

                  <div className="preview-room-location">
                    Tembisa
                  </div>

                  <h3>
                    Affordable Back Room
                  </h3>

                  <div className="preview-room-price">
                    R1,800
                    <small>/ month</small>
                  </div>

                  <Link
                    to="/rooms/2"
                    className="preview-room-link"
                  >
                    View Room
                    <ArrowRight size={16} />
                  </Link>

                </div>

              </article>


              <article className="preview-room-card">

                <div className="preview-room-image">
                  <img
                    src="https://images.unsplash.com/photo-1615874694520-474822394e73?w=900"
                    alt="Spacious bedroom"
                  />

                  <span>
                    Sample Listing
                  </span>
                </div>

                <div className="preview-room-content">

                  <div className="preview-room-location">
                    Randburg
                  </div>

                  <h3>
                    Spacious Bedroom
                  </h3>

                  <div className="preview-room-price">
                    R3,200
                    <small>/ month</small>
                  </div>

                  <Link
                    to="/rooms/3"
                    className="preview-room-link"
                  >
                    View Room
                    <ArrowRight size={16} />
                  </Link>

                </div>

              </article>

            </div>

          </div>

        </section>


        {/* =========================
            LANDLORD CTA
        ========================= */}
        <section className="home-landlord-section">

          <div className="home-container landlord-panel">

            <div className="landlord-panel-content">

              <span className="home-section-eyebrow">
                FOR PROPERTY OWNERS
              </span>

              <h2>
                Have Rooms You Want
                To Rent Out?
              </h2>

              <p>
                Partner with Clearpoint Technologies. Submit
                your property details and our team will contact
                you to discuss the next steps.
              </p>

              <Link
                to="/landlord-enquiry"
                className="home-gold-button"
              >
                Enquire To Advertise
                <ArrowRight size={18} />
              </Link>

            </div>


            <div className="landlord-panel-image">

              <img
                src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1200"
                alt="Residential property"
              />

            </div>

          </div>

        </section>


        {/* =========================
            FINAL CTA
        ========================= */}
        <section className="home-final-cta">

          <div className="home-container final-cta-inner">

            <div>

              <span className="home-section-eyebrow">
                READY TO GET STARTED?
              </span>

              <h2>
                Let's Find The Right
                Next Step For You.
              </h2>

            </div>

            <div className="final-cta-buttons">

              <Link
                to="/rooms"
                className="home-gold-button"
              >
                Find A Room
                <ArrowRight size={18} />
              </Link>

              <Link
                to="/contact"
                className="home-light-button"
              >
                Contact Us
              </Link>

            </div>

          </div>

        </section>

      </main>


      {/* =========================
          FOOTER
      ========================= */}
      <footer className="home-footer">

        <div className="home-container footer-grid">

          <div>

            <Link to="/" className="footer-logo">
              <span>
                CLEARPOINT
              </span>

              <small>
                TECHNOLOGIES
              </small>
            </Link>

            <p>
              Connecting property owners with people looking
              for a place to call home.
            </p>

          </div>


          <div className="footer-column">

            <h4>
              Explore
            </h4>

            <Link to="/">
              Home
            </Link>

            <Link to="/rooms">
              Find A Room
            </Link>

            <Link to="/about">
              About Us
            </Link>

          </div>


          <div className="footer-column">

            <h4>
              Property Owners
            </h4>

            <Link to="/landlord-enquiry">
              Advertise Your Rooms
            </Link>

            <Link to="/contact">
              Contact Clearpoint
            </Link>

          </div>


          <div className="footer-column">

            <h4>
              Contact
            </h4>

            <a href="mailto:phenyoramaite4@gmail.com">
              phenyoramaite4@gmail.com
            </a>

            <Link to="/contact">
              Send An Enquiry
            </Link>

          </div>

        </div>


        <div className="home-container footer-bottom">

          <span>
            © {new Date().getFullYear()} Clearpoint Technologies.
            All rights reserved.
          </span>

          <span>
            Property Management & Accommodation
          </span>

        </div>

      </footer>

    </div>
  );
}

export default Home;