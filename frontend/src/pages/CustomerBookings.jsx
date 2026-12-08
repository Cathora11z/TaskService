import React, { useState } from "react";
import CustomerSidebar from "../components/CustomerSidebar";
import "./CustomerBookings.css";

function CustomerBookings() {
  const [activeFilter, setActiveFilter] = useState("All");

  const [bookings, setBookings] = useState([]);

  const filters = [
    "All",
    "Pending",
    "Confirmed",
    "Completed",
    "Cancelled",
  ];

  const filteredBookings =
    activeFilter === "All"
      ? bookings
      : bookings.filter(
          (booking) => booking.status === activeFilter
        );

  const cancelBooking = (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to cancel this booking?"
    );

    if (confirmed) {
      setBookings(
        bookings.map((booking) =>
          booking.id === id
            ? { ...booking, status: "Cancelled" }
            : booking
        )
      );
    }
  };

  return (
    <div className="customer-bookings-layout">
      <CustomerSidebar />

      <main className="customer-bookings-main">
        <header className="customer-bookings-header">
          <div>
            <h1>My Bookings</h1>
            <p>Manage and track all your service bookings.</p>
          </div>
        </header>

        <section className="customer-bookings-summary">
          <div>
            <h3>{bookings.length}</h3>
            <p>Total Bookings</p>
          </div>

          <div>
            <h3>
              {bookings.filter((b) => b.status === "Pending").length}
            </h3>
            <p>Pending</p>
          </div>

          <div>
            <h3>
              {bookings.filter((b) => b.status === "Confirmed").length}
            </h3>
            <p>Confirmed</p>
          </div>

          <div>
            <h3>
              {bookings.filter((b) => b.status === "Completed").length}
            </h3>
            <p>Completed</p>
          </div>
        </section>

        <section className="customer-bookings-content">
          <div className="customer-bookings-title">
            <h2>Booking History</h2>
            <span>{filteredBookings.length} Bookings</span>
          </div>

          <div className="customer-bookings-filters">
            {filters.map((filter) => (
              <button
                key={filter}
                className={
                  activeFilter === filter ? "active" : ""
                }
                onClick={() => setActiveFilter(filter)}
              >
                {filter}
              </button>
            ))}
          </div>

          {filteredBookings.length === 0 ? (
            <div className="customer-bookings-empty">
              <div className="customer-bookings-empty-icon">▣</div>
              <h3>No bookings found</h3>
              <p>
                Your service bookings will appear here once you book a
                provider.
              </p>
            </div>
          ) : (
            <div className="customer-bookings-list">
              {filteredBookings.map((booking) => (
                <article
                  className="customer-booking-card"
                  key={booking.id}
                >
                  <div className="customer-booking-details">
                    <h3>{booking.serviceName}</h3>
                    <p>Provider: {booking.providerName}</p>
                    <p>Location: {booking.location}</p>
                    <p>Date: {booking.date}</p>
                  </div>

                  <div className="customer-booking-actions">
                    <span
                      className={`customer-booking-status ${booking.status.toLowerCase()}`}
                    >
                      {booking.status}
                    </span>

                    {booking.status === "Pending" && (
                      <button
                        onClick={() => cancelBooking(booking.id)}
                      >
                        Cancel Booking
                      </button>
                    )}

                    {booking.status === "Completed" && (
                      <button
                        onClick={() =>
                          alert("We'll connect the review form later.")
                        }
                      >
                        Leave a Review
                      </button>
                    )}
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>

        <footer className="customer-bookings-footer">
          © 2026 TaskService. All rights reserved.
        </footer>
      </main>
    </div>
  );
}

export default CustomerBookings;