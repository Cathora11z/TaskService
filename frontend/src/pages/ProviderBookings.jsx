import React, { useState } from "react";
import ProviderSidebar from "../components/ProviderSidebar";
import "./ProviderBookings.css";

function ProviderBookings() {
  const [activeFilter, setActiveFilter] = useState("All");

  const [bookings] = useState([]);

  const filters = ["All", "Pending", "Confirmed", "Completed", "Cancelled"];

  const filteredBookings =
    activeFilter === "All"
      ? bookings
      : bookings.filter(
          (booking) => booking.status === activeFilter
        );

  return (
    <div className="provider-bookings-layout">

      <ProviderSidebar />

      <main className="provider-bookings-main">

        {/* PAGE HEADER */}

        <header className="bookings-page-header">
          <div>
            <span>PROVIDER WORKSPACE</span>
            <h1>My Bookings</h1>
            <p>
              View and manage the service bookings made by your customers.
            </p>
          </div>
        </header>

        {/* BOOKING SUMMARY */}

        <section className="bookings-summary">

          <div className="bookings-summary-card">
            <span>Total Bookings</span>
            <h2>{bookings.length}</h2>
            <p>All customer bookings</p>
          </div>

          <div className="bookings-summary-card">
            <span>Pending</span>
            <h2>
              {bookings.filter((booking) => booking.status === "Pending").length}
            </h2>
            <p>Awaiting your response</p>
          </div>

          <div className="bookings-summary-card">
            <span>Confirmed</span>
            <h2>
              {bookings.filter((booking) => booking.status === "Confirmed").length}
            </h2>
            <p>Scheduled bookings</p>
          </div>

          <div className="bookings-summary-card">
            <span>Completed</span>
            <h2>
              {bookings.filter((booking) => booking.status === "Completed").length}
            </h2>
            <p>Successfully completed</p>
          </div>

        </section>

        {/* BOOKINGS LIST */}

        <section className="bookings-list-section">

          <div className="bookings-list-heading">
            <div>
              <h2>Customer Bookings</h2>
              <p>Keep track of your service appointments.</p>
            </div>
          </div>

          {/* BOOKING FILTERS */}

          <div className="bookings-filter-bar">
            {filters.map((filter) => (
              <button
                key={filter}
                type="button"
                className={
                  activeFilter === filter ? "booking-filter-active" : ""
                }
                onClick={() => setActiveFilter(filter)}
              >
                {filter}
              </button>
            ))}
          </div>

          {/* EMPTY STATE */}

          {filteredBookings.length === 0 ? (

            <div className="bookings-empty-state">

              <div className="bookings-empty-icon">▤</div>

              <h3>No {activeFilter === "All" ? "" : activeFilter.toLowerCase()} bookings yet</h3>

              <p>
                Customer bookings will appear here when someone
                books one of your listed services.
              </p>

            </div>

          ) : (

            <div className="bookings-list">

              {filteredBookings.map((booking) => (

                <article className="booking-card" key={booking.id}>

                  <div className="booking-card-details">
                    <h3>{booking.serviceName}</h3>
                    <p>Customer: {booking.customerName}</p>
                    <p>Date: {booking.date}</p>
                    <p>Location: {booking.location}</p>
                  </div>

                  <span className="booking-status">
                    {booking.status}
                  </span>

                </article>

              ))}

            </div>

          )}

        </section>

        {/* FOOTER */}

        <footer className="bookings-page-footer">
          <p>© 2026 TaskService. Making everyday life easier.</p>
        </footer>

      </main>

    </div>
  );
}

export default ProviderBookings;