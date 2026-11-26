
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Search, BedDouble, ArrowRight, SlidersHorizontal } from 'lucide-react';
import '../styles/Rooms.css';

const sampleRooms = [
  {
    id: 1,
    name: 'Modern Single Room',
    location: 'Midrand, Gauteng',
    price: 2500,
    type: 'Single Room',
    image: 'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=900',
    description: 'A comfortable room with a clean, modern interior.'
  },
  {
    id: 2,
    name: 'Affordable Back Room',
    location: 'Tembisa, Gauteng',
    price: 1800,
    type: 'Back Room',
    image: 'https://images.unsplash.com/photo-1598928506311-c55ded91a20c?w=900',
    description: 'An affordable and practical living space.'
  },
  {
    id: 3,
    name: 'Spacious Bedroom',
    location: 'Randburg, Gauteng',
    price: 3200,
    type: 'Single Room',
    image: 'https://images.unsplash.com/photo-1611892440504-42a792e24d32?w=900',
    description: 'A spacious bedroom in a residential property.'
  },
  {
    id: 4,
    name: 'Shared Accommodation',
    location: 'Centurion, Gauteng',
    price: 1500,
    type: 'Shared Room',
    image: 'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=900',
    description: 'A budget-friendly shared accommodation option.'
  },
  {
    id: 5,
    name: 'Private Garden Room',
    location: 'Kempton Park, Gauteng',
    price: 2800,
    type: 'Back Room',
    image: 'https://images.unsplash.com/photo-1615874694520-474822394e73?w=900',
    description: 'A private room with a welcoming atmosphere.'
  },
  {
    id: 6,
    name: 'Comfortable Rental Room',
    location: 'Soweto, Gauteng',
    price: 2000,
    type: 'Single Room',
    image: 'https://images.unsplash.com/photo-1617104678098-de229db51175?w=900',
    description: 'A simple and comfortable rental space.'
  }
];

function Rooms() {
  const [search, setSearch] = useState('');
  const [roomType, setRoomType] = useState('All');

  const filteredRooms = sampleRooms.filter((room) => {
    const matchesSearch =
      room.name.toLowerCase().includes(search.toLowerCase()) ||
      room.location.toLowerCase().includes(search.toLowerCase());

    const matchesType =
      roomType === 'All' || room.type === roomType;

    return matchesSearch && matchesType;
  });

  return (
    <div className="rooms-page">
      <header className="rooms-topbar">
        <Link to="/" className="rooms-logo">
          CLEARPOINT<span>.</span>
          <small>PROPERTY MANAGEMENT</small>
        </Link>

        <nav>
          <Link to="/">Home</Link>
          <Link to="/rooms" className="active">Browse Rooms</Link>
          <Link to="/#landlords">List Your Property</Link>
          <Link to="/#contact">Contact</Link>
        </nav>
      </header>

      <section className="rooms-hero">
        <div className="rooms-hero-content">
          <span className="rooms-eyebrow">FIND YOUR NEXT HOME</span>
          <h1>Find a room that <span>feels like home.</span></h1>
          <p>
            Explore rental rooms across Gauteng and find a space
            that suits your needs and budget.
          </p>
        </div>
      </section>

      <main className="rooms-container">
        <div className="rooms-heading">
          <div>
            <span className="rooms-eyebrow">EXPLORE ACCOMMODATION</span>
            <h2>Available Rooms</h2>
            <p>Browse our sample property listings.</p>
          </div>

          <div className="sample-notice">
            Prototype listings – not actual availability
          </div>
        </div>

        <div className="rooms-filters">
          <div className="rooms-search">
            <Search size={19} />
            <input
              type="text"
              placeholder="Search by area or room name..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          <div className="rooms-type-filter">
            <SlidersHorizontal size={18} />
            <select
              value={roomType}
              onChange={(e) => setRoomType(e.target.value)}
            >
              <option value="All">All room types</option>
              <option value="Single Room">Single Room</option>
              <option value="Back Room">Back Room</option>
              <option value="Shared Room">Shared Room</option>
            </select>
          </div>
        </div>

        <div className="rooms-results">
          Showing {filteredRooms.length} sample properties
        </div>

        <div className="rooms-grid">
          {filteredRooms.map((room) => (
            <article className="room-card" key={room.id}>
              <div className="room-image">
                <img src={room.image} alt={room.name} />
                <span className="room-tag">Sample Listing</span>
              </div>

              <div className="room-card-content">
                <div className="room-location">
                  <MapPin size={15} />
                  {room.location}
                </div>

                <h3>{room.name}</h3>
                <p className="room-description">{room.description}</p>

                <div className="room-card-bottom">
                  <div className="room-price">
                    <strong>R{room.price.toLocaleString('en-ZA')}</strong>
                    <span>/ month</span>
                  </div>

                  <Link to={`/rooms/${room.id}`} className="room-view-link">
                    View Room <ArrowRight size={16} />
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>

        {filteredRooms.length === 0 && (
          <div className="rooms-empty">
            <BedDouble size={35} />
            <h3>No matching rooms found</h3>
            <p>Try another location or room type.</p>
          </div>
        )}
      </main>

      <footer className="rooms-footer">
        <strong>CLEARPOINT<span>.</span></strong>
        <p>Connecting people with places to call home.</p>
        <small>© 2026 Clearpoint Technologies. Prototype version.</small>
      </footer>
    </div>
  );
}

export default Rooms;
