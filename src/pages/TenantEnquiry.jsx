import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Home,
  MapPin,
  CalendarDays,
  User,
  Phone,
  Mail,
  Users,
  Briefcase,
  ShieldCheck
} from 'lucide-react';
import '../styles/TenantEnquiry.css';

const sampleRooms = [
  {
    id: 1,
    name: 'Modern Single Room',
    location: 'Midrand, Gauteng',
    price: 2500,
    deposit: 500,
    type: 'Single Room'
  },
  {
    id: 2,
    name: 'Affordable Back Room',
    location: 'Tembisa, Gauteng',
    price: 1800,
    deposit: 350,
    type: 'Back Room'
  },
  {
    id: 3,
    name: 'Spacious Bedroom',
    location: 'Randburg, Gauteng',
    price: 3200,
    deposit: 700,
    type: 'Single Room'
  },
  {
    id: 4,
    name: 'Shared Accommodation',
    location: 'Centurion, Gauteng',
    price: 1500,
    deposit: 350,
    type: 'Shared Room'
  },
  {
    id: 5,
    name: 'Private Garden Room',
    location: 'Kempton Park, Gauteng',
    price: 2800,
    deposit: 600,
    type: 'Back Room'
  },
  {
    id: 6,
    name: 'Comfortable Rental Room',
    location: 'Soweto, Gauteng',
    price: 2000,
    deposit: 400,
    type: 'Single Room'
  }
];

function TenantEnquiry() {
  const { id } = useParams();

  const room = sampleRooms.find(
    (item) => item.id === Number(id)
  );

  const [formData, setFormData] = useState({
    fullName: '',
    nationality: 'South African',
    identificationType: 'South African ID',
    identificationNumber: '',
    phone: '',
    email: '',
    employmentStatus: '',
    moveInDate: '',
    occupants: '1',
    message: ''
  });

  const [submitted, setSubmitted] = useState(false);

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
      roomId: room.id,
      roomName: room.name,
      roomLocation: room.location,
      monthlyRental: room.price,
      refundableDeposit: room.deposit,
      enquiryDate: new Date().toISOString(),
      status: 'Pending'
    };

    const existingEnquiries = JSON.parse(
      localStorage.getItem('clearpointEnquiries') || '[]'
    );

    localStorage.setItem(
      'clearpointEnquiries',
      JSON.stringify([...existingEnquiries, enquiry])
    );

    setSubmitted(true);
  };

  if (!room) {
    return (
      <div className="enquiry-not-found">
        <Home size={45} />
        <h1>Room not found</h1>
        <p>Please return to the available rooms.</p>

        <Link to="/rooms">
          Browse Rooms
        </Link>
      </div>
    );
  }

  if (submitted) {
    return (
      <div className="enquiry-success-page">
        <div className="success-card">

          <div className="success-icon">
            <CheckCircle2 size={45} />
          </div>

          <span>ENQUIRY RECEIVED</span>

          <h1>
            Thank you, {formData.fullName}!
          </h1>

          <p>
            Your enquiry for {room.name} in {room.location}
            has been recorded successfully.
          </p>

          <div className="success-reference">
            <strong>Enquiry status</strong>
            <span>Pending</span>
          </div>

          <p className="success-note">
            Clearpoint Technologies will review your enquiry
            and contact you using the details provided.
          </p>

          <Link
            to="/rooms"
            className="success-button"
          >
            Browse More Rooms
          </Link>

        </div>
      </div>
    );
  }

  return (
    <div className="tenant-enquiry-page">

      {/* HEADER */}

      <header className="enquiry-header">

        <Link
          to="/"
          className="enquiry-logo"
        >
          CLEARPOINT<span>.</span>
          <small>PROPERTY MANAGEMENT</small>
        </Link>

        <nav className="enquiry-header-nav">
          <Link to="/rooms">
            Browse Rooms
          </Link>

          <Link to="/landlord-enquiry">
            List Your Property
          </Link>
        </nav>

      </header>

      {/* MAIN */}

      <main className="enquiry-container">

        <Link
          to={`/rooms/${room.id}`}
          className="enquiry-back-link"
        >
          <ArrowLeft size={17} />
          Back to Room Details
        </Link>

        {/* PAGE INTRO */}

        <section className="enquiry-heading">

          <span>
            ROOM RENTAL APPLICATION
          </span>

          <h1>
            Tell us a little about yourself.
          </h1>

          <p>
            Complete the form below to express your interest.
            Our team will contact you to discuss the next steps.
          </p>

        </section>

        {/* CONTENT */}

        <div className="enquiry-layout">

          {/* LEFT */}

          <section className="enquiry-form-card">

            <div className="form-card-header">

              <div className="form-card-icon">
                <User size={21} />
              </div>

              <div>
                <span>RENTAL ENQUIRY FORM</span>

                <h2>
                  Your information
                </h2>

                <p>
                  Tell us a little about yourself so we can
                  assist you with your enquiry.
                </p>
              </div>

            </div>

            <form onSubmit={handleSubmit}>

              {/* PERSONAL INFORMATION */}

              <div className="form-section">

                <div className="form-section-heading">

                  <User size={19} />

                  <div>
                    <h3>
                      Personal information
                    </h3>

                    <p>
                      Your basic contact and identification details.
                    </p>
                  </div>

                </div>

                <div className="enquiry-field">

                  <label>
                    Full name *
                  </label>

                  <input
                    type="text"
                    name="fullName"
                    placeholder="Enter your full name"
                    value={formData.fullName}
                    onChange={handleChange}
                    required
                  />

                </div>

                <div className="enquiry-fields-grid">

                  <div className="enquiry-field">

                    <label>
                      Nationality *
                    </label>

                    <select
                      name="nationality"
                      value={formData.nationality}
                      onChange={handleChange}
                      required
                    >
                      <option value="South African">
                        South African
                      </option>

                      <option value="Zimbabwean">
                        Zimbabwean
                      </option>

                      <option value="Mozambican">
                        Mozambican
                      </option>

                      <option value="Malawian">
                        Malawian
                      </option>

                      <option value="Zambian">
                        Zambian
                      </option>

                      <option value="Nigerian">
                        Nigerian
                      </option>

                      <option value="Other">
                        Other
                      </option>
                    </select>

                  </div>

                  <div className="enquiry-field">

                    <label>
                      Identification type *
                    </label>

                    <select
                      name="identificationType"
                      value={formData.identificationType}
                      onChange={handleChange}
                      required
                    >

                      <option value="South African ID">
                        South African ID
                      </option>

                      <option value="Passport">
                        Passport
                      </option>

                      <option value="Other government ID">
                        Other government ID
                      </option>

                    </select>

                  </div>

                </div>

                <div className="enquiry-field">

                  <label>
                    Identification number *
                  </label>

                  <input
                    type="text"
                    name="identificationNumber"
                    placeholder={
                      formData.identificationType === 'Passport'
                        ? 'Enter your passport number'
                        : 'Enter your identification number'
                    }
                    value={formData.identificationNumber}
                    onChange={handleChange}
                    required
                  />

                  <small className="field-help">
                    South African citizens may provide their SA ID.
                    International tenants may provide a valid passport
                    or other government-issued identification.
                  </small>

                </div>

                <div className="enquiry-fields-grid">

                  <div className="enquiry-field">

                    <label>
                      Phone number *
                    </label>

                    <input
                      type="tel"
                      name="phone"
                      placeholder="e.g. 0712345678"
                      value={formData.phone}
                      onChange={handleChange}
                      required
                    />

                  </div>

                  <div className="enquiry-field">

                    <label>
                      Email address *
                    </label>

                    <input
                      type="email"
                      name="email"
                      placeholder="you@example.com"
                      value={formData.email}
                      onChange={handleChange}
                      required
                    />

                  </div>

                </div>

              </div>

              {/* RENTAL INFORMATION */}

              <div className="form-section">

                <div className="form-section-heading">

                  <Briefcase size={19} />

                  <div>

                    <h3>
                      Rental information
                    </h3>

                    <p>
                      Help us understand your requirements.
                    </p>

                  </div>

                </div>

                <div className="enquiry-field">

                  <label>
                    Employment status *
                  </label>

                  <select
                    name="employmentStatus"
                    value={formData.employmentStatus}
                    onChange={handleChange}
                    required
                  >

                    <option value="">
                      Select employment status
                    </option>

                    <option value="Employed">
                      Employed
                    </option>

                    <option value="Self-employed">
                      Self-employed
                    </option>

                    <option value="Student">
                      Student
                    </option>

                    <option value="Unemployed">
                      Unemployed
                    </option>

                    <option value="Other">
                      Other
                    </option>

                  </select>

                </div>

                <div className="enquiry-fields-grid">

                  <div className="enquiry-field">

                    <label>
                      Preferred move-in date *
                    </label>

                    <input
                      type="date"
                      name="moveInDate"
                      min={
                        new Date()
                          .toISOString()
                          .split('T')[0]
                      }
                      value={formData.moveInDate}
                      onChange={handleChange}
                      required
                    />

                  </div>

                  <div className="enquiry-field">

                    <label>
                      Number of occupants *
                    </label>

                    <select
                      name="occupants"
                      value={formData.occupants}
                      onChange={handleChange}
                      required
                    >

                      <option value="1">
                        1 person
                      </option>

                      <option value="2">
                        2 people
                      </option>

                      <option value="3">
                        3 people
                      </option>

                      <option value="4">
                        4 people
                      </option>

                      <option value="5+">
                        5 or more
                      </option>

                    </select>

                  </div>

                </div>

                <div className="enquiry-field">

                  <label>
                    Additional message
                    <span>(optional)</span>
                  </label>

                  <textarea
                    name="message"
                    rows="4"
                    placeholder="Tell us anything else we should know..."
                    value={formData.message}
                    onChange={handleChange}
                  />

                </div>

              </div>

              {/* PRIVACY */}

              <div className="enquiry-privacy-note">

                <ShieldCheck size={19} />

                <p>
                  Your information will be used by Clearpoint
                  Technologies to process your rental enquiry.
                  Your details will not be displayed publicly.
                </p>

              </div>

              {/* SUBMIT */}

              <button
                type="submit"
                className="submit-enquiry-button"
              >

                Submit Enquiry

                <ArrowRight size={17} />

              </button>

              <p className="required-note">
                * Required information
              </p>

            </form>

          </section>

          {/* RIGHT SIDEBAR */}

          <aside className="enquiry-room-sidebar">

            {/* SELECTED ROOM */}

            <div className="selected-room-card">

              <span className="sidebar-label">
                YOUR SELECTED ROOM
              </span>

              <div className="selected-room-icon">
                <Home size={27} />
              </div>

              <h2>
                {room.name}
              </h2>

              <div className="selected-room-location">
                <MapPin size={16} />
                {room.location}
              </div>

              <div className="selected-room-pricing">

                <div>
                  <span>
                    Monthly rental
                  </span>

                  <strong>
                    R{room.price.toLocaleString('en-ZA')}
                  </strong>
                </div>

                <div>
                  <span>
                    Refundable deposit
                  </span>

                  <strong>
                    R{room.deposit.toLocaleString('en-ZA')}
                  </strong>
                </div>

              </div>

              <div className="selected-room-total">

                <span>
                  Initial rental and deposit
                </span>

                <strong>
                  R{(
                    room.price + room.deposit
                  ).toLocaleString('en-ZA')}
                </strong>

                <small>
                  Excludes any other agreed charges.
                </small>

              </div>

            </div>

            {/* DEPOSIT POLICY */}

            <div className="deposit-policy-card">

              <div className="deposit-policy-icon">
                <ShieldCheck size={20} />
              </div>

              <div>

                <span className="deposit-policy-label">
                  DEPOSIT POLICY
                </span>

                <h3>
                  Your deposit is refundable
                </h3>

                <p>
                  The deposit is refundable at the end of the
                  agreed lease period, provided the room is returned
                  in good condition and there is no damage or repair
                  required due to the tenant's use of the property.
                </p>

                <p>
                  If the tenant leaves before the end of the agreed
                  lease period, the deposit will not be refunded,
                  subject to the terms of the lease agreement.
                </p>

              </div>

            </div>

            {/* HOW IT WORKS */}

            <div className="enquiry-process-card">

              <span className="sidebar-label">
                WHAT HAPPENS NEXT
              </span>

              <h2>
                Your enquiry process
              </h2>

              <div className="process-item">

                <span>
                  01
                </span>

                <div>
                  <h3>
                    Submit your enquiry
                  </h3>

                  <p>
                    Tell us about yourself and the room
                    you are interested in.
                  </p>
                </div>

              </div>

              <div className="process-item">

                <span>
                  02
                </span>

                <div>
                  <h3>
                    Clearpoint contacts you
                  </h3>

                  <p>
                    Our team reviews your enquiry and
                    contacts you using your details.
                  </p>
                </div>

              </div>

              <div className="process-item">

                <span>
                  03
                </span>

                <div>
                  <h3>
                    Physical viewing
                  </h3>

                  <p>
                    We arrange a physical viewing of
                    the room before you make a final decision.
                  </p>
                </div>

              </div>

              <div className="process-item">

                <span>
                  04
                </span>

                <div>
                  <h3>
                    Rental process
                  </h3>

                  <p>
                    If you choose the room, Clearpoint
                    assists with the lease and next steps.
                  </p>
                </div>

              </div>

            </div>

            {/* HELP */}

            <div className="enquiry-help-card">

              <Phone size={21} />

              <h3>
                Need assistance?
              </h3>

              <p>
                Have a question before submitting your enquiry?
                Our team is available to help.
              </p>

              <Link to="/contact">
                Contact Clearpoint
                <ArrowRight size={16} />
              </Link>

            </div>

          </aside>

        </div>

      </main>

      <footer className="enquiry-footer">

        <div>

          <strong>
            CLEARPOINT<span>.</span>
          </strong>

          <p>
            Connecting people with places to call home.
          </p>

        </div>

        <small>
          © 2026 Clearpoint Technologies.
        </small>

      </footer>

    </div>
  );
}

export default TenantEnquiry;