import React, { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";

import Login from "./pages/login";
import Register from "./pages/register";
import ForgotPassword from "./pages/forgotPassword";

import AdminDashboard from "./pages/AdminDashboard";

import CustomerDashboard from "./pages/CustomerDashboard";
import ProviderDashboard from "./pages/ProviderDashboard";
import ProviderProfile from "./pages/ProviderProfile";
import MyServices from "./pages/MyServices";
import ProviderBookings from "./pages/ProviderBookings";
import ProviderReviews from "./pages/ProviderReviews";
import ProviderPortfolio from "./pages/ProviderPortfolio";
import ProviderMessages from "./pages/ProviderMessages";
import ProviderSettings from "./pages/ProviderSettings";

import CustomerBookings from "./pages/CustomerBookings";
import CustomerProfile from "./pages/CustomerProfile";
import SavedProviders from "./pages/SavedProviders";
import CustomerMessages from "./pages/CustomerMessages";
import CustomerSettings from "./pages/CustomerSettings";

import ExploreServices from "./pages/ExploreServices";
import PublicProviderProfile from "./pages/PublicProviderProfile";
import PublicExploreServices from "./pages/PublicExploreServices";

import "./App.css";

import logo from "./assets/logo.png";
import workers from "./assets/workers.png";

const services = [
  {
    name: "Cleaning Services",
    image:
      "https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=700",
    description: "Professional cleaning for your home and workspace.",
  },
  {
    name: "Plumbing",
    image:
      "https://images.unsplash.com/photo-1607472586893-edb57bdc0e39?w=700",
    description: "Find reliable plumbers for everyday repairs.",
  },
  {
    name: "Electrical Services",
    image:
      "https://images.unsplash.com/photo-1621905251189-08b45d6a269e?w=700",
    description: "Skilled electricians for safe electrical work.",
  },
  {
    name: "Hair & Beauty",
    image:
      "https://images.unsplash.com/photo-1560066984-138dadb4c035?w=700",
    description: "Hairdressers, barbers and beauty professionals.",
  },
  {
    name: "Cooking & Catering",
    image:
      "https://images.unsplash.com/photo-1577219491135-ce391730fb2c?w=700",
    description: "Experienced chefs and catering professionals.",
  },
  {
    name: "Driving Services",
    image:
      "https://images.unsplash.com/photo-1449965408869-eaa3f722e40e?w=700",
    description: "Find dependable drivers for your journeys.",
  },
  {
    name: "Nannies & Childcare",
    image:
      "https://images.unsplash.com/photo-1587654780291-39c9404d746b?w=700",
    description: "Find caring childcare professionals.",
  },
  {
    name: "Painting & Decoration",
    image:
      "https://images.unsplash.com/photo-1562259949-e8e7689d7828?w=700",
    description: "Give your home a fresh and beautiful look.",
  },
  {
    name: "Carpentry & Handyman",
    image:
      "https://images.unsplash.com/photo-1504148455328-c376907d081c?w=700",
    description: "Find skilled professionals for woodwork and repairs.",
  },
  {
    name: "Laundry & Ironing",
    image:
      "https://images.unsplash.com/photo-1517677208171-0bc6725a3e60?w=700",
    description: "Laundry, dry cleaning and professional ironing.",
  },
];

const benefits = [
  {
    icon: "✓",
    title: "Trusted Professionals",
    description:
      "Connect with service providers and make informed choices.",
  },
  {
    icon: "⌖",
    title: "Local Services",
    description:
      "Discover professionals offering services in your area.",
  },
  {
    icon: "▣",
    title: "Easy Booking",
    description:
      "Find a service and arrange an appointment conveniently.",
  },
  {
    icon: "★",
    title: "Ratings & Reviews",
    description:
      "Use customer feedback to help choose the right professional.",
  },
];

function App() {
  const [selectedService, setSelectedService] = useState("");
  const [location, setLocation] = useState("");
  const [searchResults, setSearchResults] = useState(false);

  const Location = useLocation();
  const navigate = useNavigate();

  // ADMIN PAGE

  if (Location.pathname === "/admin-dashboard") {
    return <AdminDashboard />;
  }

  // AUTHENTICATION PAGES

  if (Location.pathname === "/login") {
    return <Login />;
  }

  if (Location.pathname === "/register") {
    return <Register />;
  }

  if (Location.pathname === "/forgot-password") {
    return <ForgotPassword />;
  }

  // CUSTOMER PAGES

  if (Location.pathname === "/customer-dashboard") {
    return <CustomerDashboard />;
  }

  if (Location.pathname === "/customer-profile") {
    return <CustomerProfile />;
  }

  if (Location.pathname === "/customer-bookings") {
    return <CustomerBookings />;
  }

  if (Location.pathname === "/saved-providers") {
    return <SavedProviders />;
  }

  if (Location.pathname === "/customer-messages") {
    return <CustomerMessages />;
  }

  if (Location.pathname === "/customer-settings") {
    return <CustomerSettings />;
  }

  // PROVIDER PAGES

  if (Location.pathname === "/provider-dashboard") {
    return <ProviderDashboard />;
  }

  if (Location.pathname === "/provider-profile") {
    return <ProviderProfile />;
  }

  if (Location.pathname === "/my-services") {
    return <MyServices />;
  }

  if (Location.pathname === "/provider-bookings") {
    return <ProviderBookings />;
  }

  if (Location.pathname === "/provider-reviews") {
    return <ProviderReviews />;
  }

  if (Location.pathname === "/provider-portfolio") {
    return <ProviderPortfolio />;
  }

  if (Location.pathname === "/provider-settings") {
    return <ProviderSettings />;
  }

  if (Location.pathname === "/provider-messages") {
    return <ProviderMessages />;
  }

  // EXPLORE SERVICES PAGE

  if (Location.pathname === "/customer-explore-services") {
    return <ExploreServices />;
  }

  if (Location.pathname === "/explore-services") {
    return <PublicExploreServices />;
  }

  // PUBLIC PROVIDER PROFILE ROUTE

  if (Location.pathname.startsWith("/provider/")) {
    return <PublicProviderProfile />;
  }

  // HOMEPAGE SEARCH

  const handleSearch = (event) => {
    event.preventDefault();

    setSearchResults(true);

    const searchParams = new URLSearchParams();

    if (selectedService.trim()) {
      searchParams.set("service", selectedService.trim());
    }

    if (location.trim()) {
      searchParams.set("location", location.trim());
    }

    const queryString = searchParams.toString();

    navigate(
      queryString
        ? `/explore-services?${queryString}`
        : "/explore-services"
    );
  };

  // HOMEPAGE SERVICE FILTER

  const filteredServices = services.filter((service) => {
    return (
      selectedService === "" ||
      service.name.toLowerCase().includes(selectedService.toLowerCase())
    );
  });

  return (
    <div className="task-page">

      {/* NAVIGATION */}

      <header className="top-nav">
        <a href="#home" className="brand">
          <img src={logo} alt="TaskService Logo" />

          <span className="brand-name">
            Task<span>Service</span>
          </span>
        </a>

        <nav className="nav-links">
          <a className="active-link" href="#home">
            Home
          </a>

          <a href="/#services">
            Explore Services
          </a>

          <a href="#about">
            About Us
          </a>

          <a href="#provider">
            Become a Provider
          </a>
        </nav>

        <div className="nav-actions">
          <a href="/login" className="login-btn">
            Login
          </a>

          <a href="/register" className="register-btn">
            Get Started
          </a>
        </div>
      </header>

      {/* FULL-WIDTH HERO */}

      <section
        className="home-hero"
        id="home"
        style={{
          backgroundImage: `
            linear-gradient(
              rgba(4, 24, 50, 0.68),
              rgba(4, 24, 50, 0.68)
            ),
            url(${workers})
          `,
        }}
      >
        <div className="hero-content">

          <span className="hero-label">
            YOUR EVERYDAY SERVICES, MADE EASIER
          </span>

          <h1>
            Find Trusted Professionals
            <span> Near You.</span>
          </h1>

          <p>
            From everyday home services to skilled professionals,
            TaskService makes it easier to discover and book the right
            person for the job.
          </p>

          <form className="search-box" onSubmit={handleSearch}>

            <div className="search-field">
              <label htmlFor="service">
                What service do you need?
              </label>

              <select
                id="service"
                value={selectedService}
                onChange={(event) =>
                  setSelectedService(event.target.value)
                }
              >
                <option value="">Select a service</option>

                {services.map((service, index) => (
                  <option key={index} value={service.name}>
                    {service.name}
                  </option>
                ))}
              </select>
            </div>

            <div className="search-divider"></div>

            <div className="search-field">
              <label htmlFor="location">
                Where do you need it?
              </label>

              <input
                id="location"
                type="text"
                placeholder="Enter your location"
                value={location}
                onChange={(event) => setLocation(event.target.value)}
              />
            </div>

            <button type="submit" className="search-btn">
              Find Services <span>→</span>
            </button>

          </form>

          <div className="hero-note">
            <span>✓</span>
            Discover local professionals. Book with confidence.
          </div>

        </div>
      </section>

      {/* SERVICES */}

      <section className="services-section" id="services">

        <div className="section-heading">
          <span className="section-label">
            WHAT YOU NEED, ALL IN ONE PLACE
          </span>

          <h2>Explore Our Services</h2>

          <p>
            Find skilled local professionals for your everyday needs.
          </p>
        </div>

        {searchResults && (
          <div className="search-message">
            Showing services matching your selection
            {location ? ` in ${location}` : ""}.
          </div>
        )}

        <div className="services-grid">

          {filteredServices.map((service, index) => (
            <article className="service-card" key={index}>

              <div className="service-image">
                <img src={service.image} alt={service.name} />
              </div>

              <div className="service-info">
                <h3>{service.name}</h3>

                <p>{service.description}</p>

                <a
                  href={`/explore-services?service=${encodeURIComponent(
                    service.name
                  )}`}
                  className="service-link"
                >
                  Explore Service <span>→</span>
                </a>
              </div>

            </article>
          ))}

        </div>

        <a href="/explore-services" className="all-services-btn">
          Explore All Services <span>→</span>
        </a>

      </section>

      {/* ABOUT / BENEFITS */}

      <section className="about-section" id="about">

        <div className="about-heading">
          <span className="section-label">
            WHY TASKSERVICE?
          </span>

          <h2>Making Everyday Life Easier</h2>

          <p>
            Finding the right person for everyday tasks should not be
            difficult. TaskService brings customers and local service
            professionals together in one convenient platform.
          </p>
        </div>

        <div className="benefits-grid">

          {benefits.map((benefit, index) => (
            <div className="benefit-card" key={index}>

              <div className="benefit-icon">
                {benefit.icon}
              </div>

              <h3>{benefit.title}</h3>

              <p>{benefit.description}</p>

            </div>
          ))}

        </div>

      </section>

      {/* PROVIDER CALL TO ACTION */}

      <section className="provider-section" id="provider">

        <div className="provider-content">
          <span className="provider-label">
            GROW YOUR SERVICE BUSINESS
          </span>

          <h2>
            Are You a Skilled
            <span> Service Professional?</span>
          </h2>

          <p>
            Join TaskService and connect with customers looking for
            the services you offer. Showcase your skills and grow
            your opportunities.
          </p>

          <a href="/register" className="provider-btn">
            Become a Service Provider <span>→</span>
          </a>
        </div>

        <div className="provider-decoration">
          <img
            src={workers}
            alt="TaskService service professionals"
          />
        </div>

      </section>

      {/* FOOTER */}

      <footer className="main-footer">

        <div className="footer-content">

          <div className="footer-brand">
            <a href="#home" className="footer-logo">
              <img src={logo} alt="TaskService Logo" />

              <span>
                Task<span>Service</span>
              </span>
            </a>

            <p>
              Connecting people with trusted local service professionals.
              Making everyday life easier, one service at a time.
            </p>
          </div>

          <div className="footer-column">
            <h3>Quick Links</h3>

            <a href="#home">Home</a>
            <a href="/explore-services">Explore Services</a>
            <a href="#about">About Us</a>
            <a href="#provider">Become a Provider</a>
          </div>

          <div className="footer-column">
            <h3>Support</h3>

            <a href="/contact">Contact Us</a>
            <a href="/help">Help Centre</a>
            <a href="/terms">Terms of Service</a>
            <a href="/privacy">Privacy Policy</a>
          </div>

          <div className="footer-column">
            <h3>Get Started</h3>

            <a href="/login">Login</a>
            <a href="/register">Create an Account</a>
            <a href="/explore-services">Find a Service</a>
          </div>

        </div>

        <div className="footer-bottom">
          <p>© 2026 TaskService. All rights reserved.</p>
          <p>Built for a Better Nigeria 🇳🇬</p>
        </div>

      </footer>

    </div>
  );
}

export default App;