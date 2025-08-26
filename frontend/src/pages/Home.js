import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

export default function Home() {
  // Testimonials data
  const testimonials = [
    {
      name: 'Priya Sharma',
      role: 'Business Traveler',
      avatar: 'https://randomuser.me/api/portraits/women/44.jpg',
      text: '“The food was absolutely delicious and the staff made us feel at home. Highly recommended!”',
    },
    {
      name: 'Rahul Verma',
      role: 'Family Guest',
      avatar: 'https://randomuser.me/api/portraits/men/32.jpg',
      text: '“Beautiful rooms, great ambiance, and the best breakfast buffet I\'ve ever had!”',
    },
    {
      name: 'Anjali Mehta',
      role: 'Couple',
      avatar: 'https://randomuser.me/api/portraits/women/65.jpg',
      text: '“A perfect place for a romantic dinner. The chef\'s specials are a must-try!”',
    },
    {
      name: 'Suresh Kumar',
      role: 'Solo Traveler',
      avatar: 'https://randomuser.me/api/portraits/men/45.jpg',
      text: '“Impeccable service and a very comfortable stay. Will visit again!”',
    },
    {
      name: 'Meena Joshi',
      role: 'Food Blogger',
      avatar: 'https://randomuser.me/api/portraits/women/68.jpg',
      text: '“The desserts are to die for! Loved the ambiance and the staff.”',
    },
  ];
  const [currentIndex, setCurrentIndex] = useState(0);
  const testimonialsToShow = 3;
  const [isHovered, setIsHovered] = useState(false);

  // Auto-play effect with pause-on-hover
  useEffect(() => {
    if (isHovered) return;
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % testimonials.length);
    }, 2000);
    return () => clearInterval(interval);
  }, [testimonials.length, isHovered]);

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };
  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  // Calculate the testimonials to display
  const visibleTestimonials = Array.from({ length: testimonialsToShow }).map((_, i) => {
    return testimonials[(currentIndex + i) % testimonials.length];
  });

  return (
    <div>
      {/* Logo */}
      <div className="flex justify-center mb-6">
        <img
          src="https://img.icons8.com/ios-filled/100/restaurant.png"
          alt="Hotel & Restaurant Logo"
          className="h-20 w-20"
        />
      </div>

      {/* Hero Section */}
      <div className="relative rounded-lg overflow-hidden mb-10 shadow-lg">
        <img
          src="https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1200&q=80"
          alt="Hotel Hero"
          className="w-full h-64 object-cover"
        />
        <div className="absolute inset-0 bg-black bg-opacity-40 flex flex-col items-center justify-center text-white">
          <h1 className="text-4xl md:text-5xl font-bold mb-2 drop-shadow">Welcome to Our Hotel & Restaurant</h1>
          <p className="text-lg md:text-xl mb-4 drop-shadow">Experience comfort, luxury, and delicious cuisine all in one place.</p>
          <Link to="/booking">
            <button className="bg-blue-600 hover:bg-blue-700 px-6 py-2 rounded text-lg font-semibold shadow-lg transition">Book Now</button>
          </Link>
        </div>
      </div>

      {/* About Section */}
      <div className="max-w-2xl mx-auto text-center text-gray-700 mb-12">
        <h3 className="text-2xl font-semibold mb-2">About Our Restaurant</h3>
        <p>
          Established in 2020, our restaurant blends modern luxury with classic hospitality. We offer a curated menu of international and local cuisine, crafted by top chefs, and a relaxing ambiance for families, couples, and business travelers alike.
        </p>
      </div>

      {/* Gallery Section */}
      <div className="mb-10">
        <h2 className="text-2xl font-bold text-center mb-6">Explore Our Spaces & Cuisine</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <img
            src="https://images.unsplash.com/photo-1512918728675-ed5a9ecdebfd?auto=format&fit=crop&w=600&q=80"
            alt="Room"
            className="rounded-lg shadow-md object-cover h-48 w-full"
          />
          <img
            src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=600&q=80"
            alt="Restaurant"
            className="rounded-lg shadow-md object-cover h-48 w-full"
          />
          <img
            src="https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=600&q=80"
            alt="Food"
            className="rounded-lg shadow-md object-cover h-48 w-full"
          />
        </div>
      </div>

      {/* Why Choose Us Section */}
      <div className="max-w-2xl mx-auto text-center text-gray-700 mb-12">
        <h3 className="text-xl font-semibold mb-2">Why Choose Us?</h3>
        <p>
          Our hotel offers luxurious rooms, a world-class restaurant, and a relaxing atmosphere. Whether you're here for business or leisure, we ensure a memorable stay with top-notch service and gourmet dining.
        </p>
      </div>

      {/* Customer Reviews & Testimonials Section */}
      <div className="mb-12">
        <h2 className="text-2xl font-bold text-center mb-6">Customer Reviews & Testimonials</h2>
        <div
          className="relative max-w-4xl mx-auto"
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
        >
          <div className="flex gap-6 justify-center transition-all duration-500 ease-in-out">
            {visibleTestimonials.map((t, idx) => (
              <div key={idx} className="bg-white rounded-lg shadow p-6 flex-1 max-w-xs flex flex-col items-center">
                <img src={t.avatar} alt={t.name} className="w-16 h-16 rounded-full mb-3 object-cover" />
                <p className="italic text-gray-700 mb-2">{t.text}</p>
                <div className="font-semibold text-blue-700">{t.name}</div>
                <div className="text-sm text-gray-400">{t.role}</div>
              </div>
            ))}
          </div>
          <button onClick={handlePrev} className="absolute left-0 top-1/2 -translate-y-1/2 bg-blue-600 text-white rounded-full w-8 h-8 flex items-center justify-center shadow hover:bg-blue-700 transition">
            <span className="sr-only">Previous</span>
            &#8592;
          </button>
          <button onClick={handleNext} className="absolute right-0 top-1/2 -translate-y-1/2 bg-blue-600 text-white rounded-full w-8 h-8 flex items-center justify-center shadow hover:bg-blue-700 transition">
            <span className="sr-only">Next</span>
            &#8594;
          </button>
        </div>
        <div className="flex justify-center mt-4 space-x-2">
          {testimonials.map((_, idx) => (
            <span
              key={idx}
              className={`inline-block w-3 h-3 rounded-full ${idx === currentIndex ? 'bg-blue-700' : 'bg-gray-300'}`}
            ></span>
          ))}
        </div>
      </div>

      {/* Gallery Horizontal Scroll Section */}
      <div className="mb-12">
        <h2 className="text-2xl font-bold text-center mb-4">Gallery</h2>
        <div className="flex overflow-x-auto space-x-6 pb-4 px-2 scrollbar-thin scrollbar-thumb-blue-300">
          {[
            'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=600&q=80',
            'https://images.unsplash.com/photo-1512918728675-ed5a9ecdebfd?auto=format&fit=crop&w=600&q=80',
            'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=600&q=80',
            'https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=600&q=80',
            'https://images.unsplash.com/photo-1464983953574-0892a716854b?auto=format&fit=crop&w=600&q=80',
            'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=600&q=80',
            'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=600&q=80',
          ].map((src, idx) => (
            <img
              key={idx}
              src={src}
              alt={`Gallery ${idx + 1}`}
              className="h-48 w-80 object-cover rounded-lg shadow-md flex-shrink-0"
            />
          ))}
        </div>
      </div>

      {/* Contact Details Section */}
      <div className="relative max-w-2xl mx-auto text-center mb-8 rounded-lg overflow-hidden shadow-lg">
        <img
          src="https://images.unsplash.com/photo-1464983953574-0892a716854b?auto=format&fit=crop&w=800&q=80"
          alt="Contact Background"
          className="absolute inset-0 w-full h-full object-cover opacity-60"
        />
        <div className="relative z-10 p-8">
          <h3 className="text-xl font-semibold mb-2 text-white drop-shadow">Contact Us</h3>
          <p className="mb-1 text-white drop-shadow">123 Main Street, City, Country</p>
          <p className="mb-1 text-white drop-shadow">Phone: <a href="tel:+1234567890" className="text-yellow-200 hover:underline">+1 234 567 890</a></p>
          <p className="mb-1 text-white drop-shadow">Email: <a href="mailto:info@hotelrestaurant.com" className="text-yellow-200 hover:underline">info@hotelrestaurant.com</a></p>
        </div>
        <div className="absolute inset-0 bg-black bg-opacity-40"></div>
      </div>

      {/* Social Media Links Section */}
      <div className="flex justify-center space-x-6 mb-12">
        <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="text-blue-700 hover:text-blue-900 text-2xl">
          <i className="fab fa-facebook-square"></i>
          <span className="sr-only">Facebook</span>
        </a>
        <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="text-pink-600 hover:text-pink-800 text-2xl">
          <i className="fab fa-instagram"></i>
          <span className="sr-only">Instagram</span>
        </a>
        <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="text-blue-400 hover:text-blue-600 text-2xl">
          <i className="fab fa-twitter"></i>
          <span className="sr-only">Twitter</span>
        </a>
      </div>
    </div>
  );
} 