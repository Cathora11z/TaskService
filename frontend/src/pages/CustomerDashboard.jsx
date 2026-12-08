import React from "react";
import CustomerSidebar from "../components/CustomerSidebar";
import "./CustomerDashboard.css";

function CustomerDashboard() {
  return (
    <div className="customer-dashboard">
      <CustomerSidebar />

      <main className="customer-main">
        <header className="customer-topbar">
          <div>
            <h1>Customer Dashboard</h1>
            <p>Manage your services and bookings in one place.</p>
          </div>

          <div className="customer-top-actions">
            <button className="customer-notification">♧</button>
            <div className="customer-user">
              <div className="customer-user-avatar">C</div>
              <span>My Account</span>
            </div>
          </div>
        </header>

        <section className="customer-welcome">
          <div>
            <span>WELCOME BACK!</span>
            <h2>Find the right help for your everyday needs.</h2>
            <p>
              Discover trusted professionals, book services and keep track
              of your appointments.
            </p>
            <button>Explore Services</button>
          </div>
          <div className="customer-welcome-icon">✦</div>
        </section>

        <section className="customer-stats">
          <div className="customer-stat-card">
            <span>Active Bookings</span>
            <h2>02</h2>
            <p>Services in progress</p>
          </div>

          <div className="customer-stat-card">
            <span>Pending Requests</span>
            <h2>01</h2>
            <p>Awaiting confirmation</p>
          </div>

          <div className="customer-stat-card">
            <span>Completed Services</span>
            <h2>08</h2>
            <p>Successfully completed</p>
          </div>
        </section>

        <section className="customer-section">
          <div className="customer-section-heading">
            <div>
              <h2>Explore Services</h2>
              <p>What service do you need today?</p>
            </div>
            <a href="/customer-dashboard">View all</a>
          </div>

          <div className="customer-categories">
            <div className="customer-category">
              <span>🧹</span>
              <h3>Cleaning</h3>
              <p>Home and office cleaning</p>
            </div>

            <div className="customer-category">
              <span>💇</span>
              <h3>Hair & Beauty</h3>
              <p>Personal care services</p>
            </div>

            <div className="customer-category">
              <span>🚗</span>
              <h3>Driving</h3>
              <p>Reliable transport services</p>
            </div>

            <div className="customer-category">
              <span>🔧</span>
              <h3>Repairs</h3>
              <p>Plumbing and electrical work</p>
            </div>

            <div className="customer-category">
              <span>🍲</span>
              <h3>Cooking</h3>
              <p>Chefs and catering services</p>
            </div>

            <div className="customer-category">
              <span>👶</span>
              <h3>Childcare</h3>
              <p>Trusted childcare support</p>
            </div>
          </div>
        </section>

        <section className="customer-section">
          <div className="customer-section-heading">
            <div>
              <h2>Recommended for You</h2>
              <p>Discover professionals for your next task.</p>
            </div>
          </div>

          <div className="customer-recommendation">
            <div className="customer-recommendation-icon">✦</div>
            <div>
              <h3>Trusted professionals, all in one place.</h3>
              <p>
                Browse available providers, compare their services and choose
                the right professional for your needs.
              </p>
            </div>
            <button>Find a Provider</button>
          </div>
        </section>

        <footer className="customer-footer">
          <p>© 2026 TaskService. Making everyday life easier.</p>
        </footer>
      </main>
    </div>
  );
}

export default CustomerDashboard;