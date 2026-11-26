import {
  ArrowRight,
  Building2,
  CheckCircle2,
  Eye,
  Handshake,
  ShieldCheck,
  Users,
  Target
} from 'lucide-react';
import { Link } from 'react-router-dom';
import '../styles/StaticPage.css';

function About() {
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
            <Link to="/about" className="active">
              About Us
            </Link>
            <Link to="/contact">Contact</Link>
          </nav>

          <Link to="/rooms" className="static-nav-button">
            Find Accommodation
          </Link>

        </div>
      </header>


      {/* HERO */}
      <section className="static-hero about-hero">
        <div className="static-hero-overlay"></div>

        <div className="static-container static-hero-content">
          <span className="static-eyebrow">
            ABOUT CLEARPOINT TECHNOLOGIES
          </span>

          <h1>
            Making Rental Accommodation
            <span> Simpler.</span>
          </h1>

          <p>
            We connect property owners with people looking for
            quality, affordable accommodation while helping make
            the rental process more organised and accessible.
          </p>
        </div>
      </section>


      {/* INTRO */}
      <section className="static-section">
        <div className="static-container about-intro">

          <div>
            <span className="static-eyebrow dark">
              WHO WE ARE
            </span>

            <h2>
              A Better Way To Connect
              Property Owners And Tenants.
            </h2>
          </div>

          <div className="about-intro-text">
            <p>
              Clearpoint Technologies is building a property
              management and accommodation platform designed to
              simplify the relationship between property owners
              and people searching for a place to live.
            </p>

            <p>
              Rather than leaving landlords and tenants to manage
              everything on their own, Clearpoint provides a
              structured process around property enquiries,
              inspections, room listings, viewings, rental
              administration and maintenance coordination.
            </p>
          </div>

        </div>
      </section>


      {/* VALUES */}
      <section className="about-values">
        <div className="static-container">

          <div className="static-heading centered">
            <span className="static-eyebrow dark">
              WHAT WE STAND FOR
            </span>

            <h2>
              Built Around Trust, Access And Service.
            </h2>

            <p>
              Our approach is designed to make the rental journey
              clearer for everyone involved.
            </p>
          </div>


          <div className="values-grid">

            <div className="value-card">
              <div className="value-icon">
                <ShieldCheck />
              </div>

              <h3>Reviewed Properties</h3>

              <p>
                Properties go through a Clearpoint review and
                physical inspection process before being approved
                for listing.
              </p>
            </div>


            <div className="value-card">
              <div className="value-icon">
                <Handshake />
              </div>

              <h3>Personal Assistance</h3>

              <p>
                We help coordinate communication, physical
                viewings and the rental process between the
                relevant parties.
              </p>
            </div>


            <div className="value-card">
              <div className="value-icon">
                <Users />
              </div>

              <h3>People First</h3>

              <p>
                We believe accommodation should be easier to
                discover and property management should be easier
                to navigate.
              </p>
            </div>


            <div className="value-card">
              <div className="value-icon">
                <Eye />
              </div>

              <h3>Transparency</h3>

              <p>
                We aim to provide clear information about rooms,
                rental costs, deposits and the steps involved in
                the rental process.
              </p>
            </div>

          </div>
        </div>
      </section>


      {/* HOW IT WORKS */}
      <section className="static-section process-section">
        <div className="static-container">

          <div className="static-heading centered">
            <span className="static-eyebrow dark">
              OUR APPROACH
            </span>

            <h2>
              From Property Enquiry To Occupancy.
            </h2>
          </div>


          <div className="process-grid">

            <div className="process-item">
              <span>01</span>

              <div>
                <h3>Property Enquiry</h3>
                <p>
                  Property owners contact Clearpoint when they
                  want to advertise available rooms.
                </p>
              </div>
            </div>


            <div className="process-item">
              <span>02</span>

              <div>
                <h3>Inspection</h3>
                <p>
                  Our team contacts the owner and arranges a
                  physical property inspection.
                </p>
              </div>
            </div>


            <div className="process-item">
              <span>03</span>

              <div>
                <h3>Listing</h3>
                <p>
                  Approved rooms can then be prepared and
                  published for prospective tenants.
                </p>
              </div>
            </div>


            <div className="process-item">
              <span>04</span>

              <div>
                <h3>Viewing & Rental Process</h3>
                <p>
                  Interested tenants submit enquiries and
                  Clearpoint assists with viewing and rental
                  administration.
                </p>
              </div>
            </div>

          </div>

        </div>
      </section>


      {/* CTA */}
      <section className="about-cta">
        <div className="static-container about-cta-inner">

          <div>
            <span className="static-eyebrow">
              READY TO GET STARTED?
            </span>

            <h2>
              Looking For A Room?
            </h2>

            <p>
              Explore available accommodation and find a space
              that could be right for you.
            </p>
          </div>

          <Link to="/rooms" className="gold-cta">
            Browse Available Rooms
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
            <Link to="/contact">Contact</Link>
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

export default About;