import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  Building2,
  CheckCircle2,
  Home,
  MapPin,
  Phone,
  Mail,
  User,
  BedDouble,
  Camera,
  ShieldCheck
} from 'lucide-react';
import '../styles/LandlordEnquiry.css';

function LandlordEnquiry() {
  const [submitted, setSubmitted] = useState(false);

  const [formData, setFormData] = useState({
    fullName: '',
    phone: '',
    email: '',
    propertyAddress: '',
    area: '',
    roomCount: '',
    roomType: '',
    expectedRental: '',
    propertyDescription: '',
    additionalDetails: ''
  });

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value
    }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    const enquiry = {
      ...formData,
      enquiryType: 'Landlord Property Enquiry',
      enquiryDate: new Date().toISOString(),
      status: 'Pending'
    };

    const existingEnquiries = JSON.parse(
      localStorage.getItem('clearpointLandlordEnquiries') || '[]'
    );

    localStorage.setItem(
      'clearpointLandlordEnquiries',
      JSON.stringify([...existingEnquiries, enquiry])
    );

    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="landlord-page">
        <header className="landlord-header">
          <Link to="/" className="landlord-logo">
            CLEARPOINT<span>.</span>
            <small>PROPERTY MANAGEMENT</small>
          </Link>

          <nav>
            <Link to="/">Home</Link>
            <Link to="/rooms">Find a Room</Link>
            <Link to="/landlord-enquiry">Advertise Your Rooms</Link>
            <Link to="/contact">Contact</Link>
          </nav>
        </header>

        <main className="landlord-success">

          <div className="landlord-success-icon">
            <CheckCircle2 size={45} />
          </div>

          <span className="success-eyebrow">
            PROPERTY ENQUIRY RECEIVED
          </span>

          <h1>
            Thank you, {formData.fullName.split(' ')[0]}.
          </h1>

          <p>
            Your property enquiry has been recorded successfully.
            Clearpoint can now review the information you provided.
          </p>

          <div className="success-process">

            <div className="success-process-item">
              <span>01</span>
              <div>
                <strong>Property review</strong>
                <p>
                  Clearpoint reviews the information about your
                  property and rooms.
                </p>
              </div>
            </div>

            <div className="success-process-item">
              <span>02</span>
              <div>
                <strong>Contact from our team</strong>
                <p>
                  A Clearpoint representative contacts you to
                  discuss the property.
                </p>
              </div>
            </div>

            <div className="success-process-item">
              <span>03</span>
              <div>
                <strong>Physical inspection</strong>
                <p>
                  If suitable, Clearpoint arranges an in-person
                  property viewing and inspection.
                </p>
              </div>
            </div>

            <div className="success-process-item">
              <span>04</span>
              <div>
                <strong>Listing decision</strong>
                <p>
                  Clearpoint decides whether the property is
                  suitable for listing.
                </p>
              </div>
            </div>

          </div>

          <div className="listing-fee-note">
            <ShieldCheck size={20} />

            <div>
              <strong>About the listing fee</strong>
              <p>
                For landlords with fewer than 5 rooms, the current
                Clearpoint model includes a once-off R100 listing fee.
                Applicable arrangements will be discussed with you
                before listing.
              </p>
            </div>
          </div>

          <Link to="/" className="landlord-success-button">
            <ArrowLeft size={17} />
            Return to Clearpoint
          </Link>

        </main>

        <footer className="landlord-footer">
          <div>
            <strong>CLEARPOINT<span>.</span></strong>
            <p>
              Connecting property owners with people looking for
              a place to call home.
            </p>
          </div>

          <small>
            © 2026 Clearpoint Technologies. Prototype version.
          </small>
        </footer>
      </div>
    );
  }

  return (
    <div className="landlord-page">

      <header className="landlord-header">

        <Link to="/" className="landlord-logo">
          CLEARPOINT<span>.</span>
          <small>PROPERTY MANAGEMENT</small>
        </Link>

        <nav>
          <Link to="/">Home</Link>
          <Link to="/rooms">Find a Room</Link>
          <Link to="/landlord-enquiry">Advertise Your Rooms</Link>
          <Link to="/contact">Contact</Link>
        </nav>

      </header>

      <main className="landlord-container">

        <Link to="/" className="landlord-back">
          <ArrowLeft size={17} />
          Back to Clearpoint
        </Link>

        <section className="landlord-intro">

          <div>
            <span>PROPERTY OWNERS</span>

            <h1>
              Have rooms you want to
              <span> rent out?</span>
            </h1>

            <p>
              Tell Clearpoint about your property and the rooms
              you would like to advertise. Our team will review
              your enquiry and contact you about the next steps.
            </p>
          </div>

          <div className="intro-badge">
            <Building2 size={22} />
            <span>Property Management</span>
          </div>

        </section>

        <div className="landlord-layout">

          <section className="landlord-form-card">

            <div className="form-top">
              <div className="form-icon">
                <Home size={23} />
              </div>

              <div>
                <h2>Property enquiry</h2>
                <p>
                  Please provide information about your property.
                </p>
              </div>
            </div>

            <form onSubmit={handleSubmit}>

              <div className="form-section">

                <div className="section-title">
                  <User size={19} />

                  <div>
                    <h3>Your details</h3>
                    <p>How can Clearpoint contact you?</p>
                  </div>
                </div>

                <div className="landlord-field">
                  <label>Full name *</label>

                  <input
                    type="text"
                    name="fullName"
                    placeholder="Enter your full name"
                    value={formData.fullName}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="landlord-fields-grid">

                  <div className="landlord-field">
                    <label>
                      <Phone size={15} />
                      Phone number *
                    </label>

                    <input
                      type="tel"
                      name="phone"
                      placeholder="e.g. 071 234 5678"
                      value={formData.phone}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  <div className="landlord-field">
                    <label>
                      <Mail size={15} />
                      Email address
                    </label>

                    <input
                      type="email"
                      name="email"
                      placeholder="you@example.com"
                      value={formData.email}
                      onChange={handleChange}
                    />
                  </div>

                </div>

              </div>

              <div className="form-divider"></div>

              <div className="form-section">

                <div className="section-title">
                  <MapPin size={19} />

                  <div>
                    <h3>Property details</h3>
                    <p>
                      Tell us where the property is located.
                    </p>
                  </div>
                </div>

                <div className="landlord-field">
                  <label>Property address *</label>

                  <input
                    type="text"
                    name="propertyAddress"
                    placeholder="Street address or property location"
                    value={formData.propertyAddress}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="landlord-fields-grid">

                  <div className="landlord-field">
                    <label>Area / suburb *</label>

                    <input
                      type="text"
                      name="area"
                      placeholder="e.g. Tembisa"
                      value={formData.area}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  <div className="landlord-field">
                    <label>Number of rooms *</label>

                    <select
                      name="roomCount"
                      value={formData.roomCount}
                      onChange={handleChange}
                      required
                    >
                      <option value="">
                        Select number of rooms
                      </option>
                      <option value="1">1 room</option>
                      <option value="2">2 rooms</option>
                      <option value="3">3 rooms</option>
                      <option value="4">4 rooms</option>
                      <option value="5">5 rooms</option>
                      <option value="6-10">6–10 rooms</option>
                      <option value="11-20">11–20 rooms</option>
                      <option value="20+">More than 20 rooms</option>
                    </select>
                  </div>

                </div>

                <div className="landlord-fields-grid">

                  <div className="landlord-field">
                    <label>Room type *</label>

                    <select
                      name="roomType"
                      value={formData.roomType}
                      onChange={handleChange}
                      required
                    >
                      <option value="">
                        Select room type
                      </option>
                      <option value="Private Rooms">
                        Private Rooms
                      </option>
                      <option value="Back Rooms">
                        Back Rooms
                      </option>
                      <option value="Shared Rooms">
                        Shared Rooms
                      </option>
                      <option value="Mixed">
                        Mixed Room Types
                      </option>
                    </select>
                  </div>

                  <div className="landlord-field">
                    <label>Expected monthly rental</label>

                    <input
                      type="text"
                      name="expectedRental"
                      placeholder="e.g. R2,500 per room"
                      value={formData.expectedRental}
                      onChange={handleChange}
                    />
                  </div>

                </div>

              </div>

              <div className="form-divider"></div>

              <div className="form-section">

                <div className="section-title">
                  <BedDouble size={19} />

                  <div>
                    <h3>Tell us about the rooms</h3>
                    <p>
                      Give us a short description of what you are offering.
                    </p>
                  </div>

                </div>

                <div className="landlord-field">
                  <label>Property / room description *</label>

                  <textarea
                    name="propertyDescription"
                    rows="5"
                    placeholder="Describe the rooms, property, facilities, location and anything else that may help Clearpoint understand the property."
                    value={formData.propertyDescription}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="landlord-field">
                  <label>Additional information</label>

                  <textarea
                    name="additionalDetails"
                    rows="4"
                    placeholder="Anything else you would like Clearpoint to know?"
                    value={formData.additionalDetails}
                    onChange={handleChange}
                  />
                </div>

              </div>

              <div className="photo-information">

                <Camera size={20} />

                <div>
                  <strong>Property photos</strong>

                  <p>
                    In the production version, landlords will be able
                    to provide photos of the rooms and property for
                    Clearpoint's review.
                  </p>
                </div>

              </div>

              <div className="inspection-notice">

                <ShieldCheck size={21} />

                <div>
                  <strong>
                    Clearpoint inspection comes before listing
                  </strong>

                  <p>
                    Submitting this enquiry does not automatically
                    publish your property. Our team will contact you,
                    arrange a physical inspection and decide whether
                    the property is suitable for listing.
                  </p>
                </div>

              </div>

              <button
                type="submit"
                className="submit-landlord-button"
              >
                Submit Property Enquiry
                <ArrowRight size={18} />
              </button>

              <p className="landlord-required-note">
                * Required information
              </p>

            </form>

          </section>

          <aside className="landlord-sidebar">

            <div className="sidebar-card">

              <span className="sidebar-eyebrow">
                HOW IT WORKS
              </span>

              <h2>
                From property enquiry to listing.
              </h2>

              <div className="landlord-steps">

                <div className="landlord-step">
                  <span>01</span>

                  <div>
                    <strong>Submit your enquiry</strong>
                    <p>
                      Tell us about your property and rooms.
                    </p>
                  </div>
                </div>

                <div className="landlord-step">
                  <span>02</span>

                  <div>
                    <strong>Clearpoint contacts you</strong>
                    <p>
                      Our team discusses the property with you.
                    </p>
                  </div>
                </div>

                <div className="landlord-step">
                  <span>03</span>

                  <div>
                    <strong>Property inspection</strong>
                    <p>
                      We arrange an in-person viewing and inspection.
                    </p>
                  </div>
                </div>

                <div className="landlord-step">
                  <span>04</span>

                  <div>
                    <strong>Listing decision</strong>
                    <p>
                      Approved properties can then be listed by
                      Clearpoint.
                    </p>
                  </div>
                </div>

              </div>

            </div>

            <div className="fee-card">

              <span>LISTING FEE</span>

              <strong>R100</strong>

              <p>
                Once-off fee for landlords with fewer than
                5 rooms, according to the current Clearpoint model.
              </p>

              <small>
                Applicable arrangements will be discussed before
                the property is listed.
              </small>

            </div>

          </aside>

        </div>

      </main>

      <footer className="landlord-footer">

        <div>
          <strong>
            CLEARPOINT<span>.</span>
          </strong>

          <p>
            Connecting property owners with people looking for
            a place to call home.
          </p>
        </div>

        <small>
          © 2026 Clearpoint Technologies. Prototype version.
        </small>

      </footer>

    </div>
  );
}

export default LandlordEnquiry;