import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  BedDouble,
  CheckCircle2,
  Home,
  MapPin,
  Phone,
  ShieldCheck,
  CalendarDays
} from 'lucide-react';
import '../styles/RoomDetails.css';

const sampleRooms = [
  {
    id: 1,
    name: 'Modern Single Room',
    location: 'Midrand, Gauteng',
    price: 2500,
    deposit: 500,
    type: 'Single Room',
    images: [
      'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=1200',
      'https://images.unsplash.com/photo-1615874694520-474822394e73?w=1200',
      'https://images.unsplash.com/photo-1617104678098-de229db51175?w=1200'
    ],
    description:
      'A comfortable and modern single room in a residential property. The room is suitable for someone looking for an affordable and well-maintained place to stay.',
    features: [
      'Private room',
      'Secure residential property',
      'Well-maintained space',
      'Suitable for long-term rental'
    ]
  },
  {
    id: 2,
    name: 'Affordable Back Room',
    location: 'Tembisa, Gauteng',
    price: 1800,
    deposit: 350,
    type: 'Back Room',
    images: [
      'https://images.unsplash.com/photo-1598928506311-c55ded91a20c?w=1200',
      'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=1200',
      'https://images.unsplash.com/photo-1611892440504-42a792e24d32?w=1200'
    ],
    description:
      'An affordable and practical back room designed for comfortable everyday living. A good option for tenants looking for budget-friendly accommodation.',
    features: [
      'Private back room',
      'Affordable monthly rental',
      'Residential location',
      'Suitable for long-term rental'
    ]
  },
  {
    id: 3,
    name: 'Spacious Bedroom',
    location: 'Randburg, Gauteng',
    price: 3200,
    deposit: 700,
    type: 'Single Room',
    images: [
      'https://images.unsplash.com/photo-1611892440504-42a792e24d32?w=1200',
      'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=1200',
      'https://images.unsplash.com/photo-1615874694520-474822394e73?w=1200'
    ],
    description:
      'A spacious bedroom in a residential property, offering a comfortable living environment for a tenant looking for a quality rental space.',
    features: [
      'Spacious private room',
      'Residential property',
      'Clean and comfortable',
      'Long-term rental option'
    ]
  },
  {
    id: 4,
    name: 'Shared Accommodation',
    location: 'Centurion, Gauteng',
    price: 1500,
    deposit: 350,
    type: 'Shared Room',
    images: [
      'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=1200',
      'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=1200',
      'https://images.unsplash.com/photo-1598928506311-c55ded91a20c?w=1200'
    ],
    description:
      'A budget-friendly shared accommodation option for tenants looking for affordable housing in a convenient location.',
    features: [
      'Shared accommodation',
      'Budget-friendly rental',
      'Residential location',
      'Long-term rental option'
    ]
  },
  {
    id: 5,
    name: 'Private Garden Room',
    location: 'Kempton Park, Gauteng',
    price: 2800,
    deposit: 600,
    type: 'Back Room',
    images: [
      'https://images.unsplash.com/photo-1615874694520-474822394e73?w=1200',
      'https://images.unsplash.com/photo-1617104678098-de229db51175?w=1200',
      'https://images.unsplash.com/photo-1611892440504-42a792e24d32?w=1200'
    ],
    description:
      'A private room with a welcoming atmosphere, suitable for a tenant looking for a comfortable and affordable place to stay.',
    features: [
      'Private room',
      'Garden setting',
      'Residential property',
      'Long-term rental option'
    ]
  },
  {
    id: 6,
    name: 'Comfortable Rental Room',
    location: 'Soweto, Gauteng',
    price: 2000,
    deposit: 400,
    type: 'Single Room',
    images: [
      'https://images.unsplash.com/photo-1617104678098-de229db51175?w=1200',
      'https://images.unsplash.com/photo-1615874694520-474822394e73?w=1200',
      'https://images.unsplash.com/photo-1598928506311-c55ded91a20c?w=1200'
    ],
    description:
      'A simple and comfortable rental space for someone looking for affordable accommodation in a residential area.',
    features: [
      'Private room',
      'Affordable rental',
      'Residential location',
      'Long-term rental option'
    ]
  }
];

function RoomDetails() {
  const { id } = useParams();
  const room = sampleRooms.find((item) => item.id === Number(id));

  const [selectedImage, setSelectedImage] = useState(0);

  if (!room) {
    return (
      <div className="room-not-found">
        <BedDouble size={50} />
        <h1>Room not found</h1>
        <p>The room you are looking for is not available.</p>
        <Link to="/rooms" className="back-to-rooms">
          <ArrowLeft size={17} />
          Back to Browse Rooms
        </Link>
      </div>
    );
  }

  return (
    <div className="room-details-page">
      <header className="room-details-topbar">
        <Link to="/" className="room-details-logo">
          CLEARPOINT<span>.</span>
          <small>PROPERTY MANAGEMENT</small>
        </Link>

        <nav>
          <Link to="/">Home</Link>
          <Link to="/rooms">Browse Rooms</Link>
          <Link to="/landlord-enquiry">List Your Property</Link>
          <Link to="/contact">Contact</Link>
        </nav>
      </header>

      <main className="room-details-container">

        <Link to="/rooms" className="back-link">
          <ArrowLeft size={17} />
          Back to Browse Rooms
        </Link>

        <div className="prototype-banner">
          <ShieldCheck size={18} />
          <div>
            <strong>Prototype Listing</strong>
            <span>
              This is sample property information for the Clearpoint prototype.
            </span>
          </div>
        </div>

        <section className="room-details-layout">

          <div className="room-gallery">
            <div className="main-room-image">
              <img
                src={room.images[selectedImage]}
                alt={room.name}
              />
            </div>

            <div className="room-thumbnails">
              {room.images.map((image, index) => (
                <button
                  key={image}
                  className={selectedImage === index ? 'selected' : ''}
                  onClick={() => setSelectedImage(index)}
                >
                  <img src={image} alt={`${room.name} ${index + 1}`} />
                </button>
              ))}
            </div>
          </div>

          <div className="room-main-info">

            <span className="room-detail-type">
              {room.type}
            </span>

            <h1>{room.name}</h1>

            <div className="room-detail-location">
              <MapPin size={18} />
              <span>{room.location}</span>
            </div>

            <div className="clearpoint-reviewed">
              <CheckCircle2 size={17} />
              <span>Managed by Clearpoint Technologies</span>
            </div>

            <div className="room-price-box">
              <div>
                <span>Monthly rental</span>
                <strong>
                  R{room.price.toLocaleString('en-ZA')}
                </strong>
                <small>per month</small>
              </div>

              <div className="deposit-info">
                <span>Refundable deposit</span>
                <strong>
                  R{room.deposit.toLocaleString('en-ZA')}
                </strong>
              </div>
            </div>

            <div className="deposit-policy">
              <div className="deposit-policy-icon">
                <ShieldCheck size={20} />
              </div>

              <div>
                <h3>Deposit Policy</h3>

                <p>
                  The deposit is refundable at the end of the agreed lease
                  period, provided the room is returned in good condition and
                  there is no damage or repair required due to the tenant’s use
                  of the property.
                </p>

                <p>
                  If the tenant leaves before the end of the agreed lease
                  period, the deposit will not be refunded, subject to the
                  terms of the lease agreement.
                </p>
              </div>
            </div>

            <div className="room-description">
              <h2>About this room</h2>
              <p>{room.description}</p>
            </div>

            <div className="room-features">
              <h2>Room features</h2>

              <div className="features-grid">
                {room.features.map((feature) => (
                  <div key={feature} className="feature-item">
                    <CheckCircle2 size={17} />
                    <span>{feature}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="room-enquiry-card">
              <div>
                <span>Interested in this room?</span>
                <strong>Arrange a viewing with Clearpoint.</strong>
              </div>

              <Link
                to={`/rooms/${room.id}/enquire`}
                className="primary-room-button"
              >
                Enquire About This Room
                <ArrowRight size={17} />
              </Link>
            </div>

          </div>
        </section>

        <section className="room-process">
          <div className="section-heading">
            <span>HOW IT WORKS</span>
            <h2>Finding your room with Clearpoint</h2>
            <p>
              We make the process simple by helping tenants from enquiry
              through to viewing and rental.
            </p>
          </div>

          <div className="process-grid">

            <div className="process-step">
              <div className="process-icon">
                <Phone size={22} />
              </div>
              <span>01</span>
              <h3>Make an enquiry</h3>
              <p>
                Tell Clearpoint that you are interested in the room.
              </p>
            </div>

            <div className="process-step">
              <div className="process-icon">
                <CalendarDays size={22} />
              </div>
              <span>02</span>
              <h3>Arrange a viewing</h3>
              <p>
                Our team contacts you and arranges a physical viewing.
              </p>
            </div>

            <div className="process-step">
              <div className="process-icon">
                <Home size={22} />
              </div>
              <span>03</span>
              <h3>View the property</h3>
              <p>
                Visit the room and decide whether it is right for you.
              </p>
            </div>

            <div className="process-step">
              <div className="process-icon">
                <CheckCircle2 size={22} />
              </div>
              <span>04</span>
              <h3>Complete the rental</h3>
              <p>
                If you are happy with the room, Clearpoint guides you
                through the rental process.
              </p>
            </div>

          </div>
        </section>

        <section className="room-bottom-cta">
          <div>
            <span>READY TO FIND YOUR SPACE?</span>
            <h2>Let Clearpoint help you find a place to call home.</h2>
          </div>

          <Link to="/contact" className="cta-button">
            Start an Enquiry
            <ArrowRight size={17} />
          </Link>
        </section>

      </main>

      <footer className="room-details-footer">
        <div>
          <strong>CLEARPOINT<span>.</span></strong>
          <p>Connecting people with places to call home.</p>
        </div>

        <small>
          © 2026 Clearpoint Technologies. Prototype version.
        </small>
      </footer>
    </div>
  );
}

export default RoomDetails;