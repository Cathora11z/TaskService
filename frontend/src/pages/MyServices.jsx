import React, { useState } from "react";
import ProviderSidebar from "../components/ProviderSidebar";
import "./MyServices.css";

function MyServices() {
  const [showForm, setShowForm] = useState(false);
  const [services, setServices] = useState([]);

  const [formData, setFormData] = useState({
    serviceName: "",
    category: "",
    description: "",
    location: "",
    price: "",
  });

  const [editingId, setEditingId] = useState(null);

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const resetForm = () => {
    setFormData({
      serviceName: "",
      category: "",
      description: "",
      location: "",
      price: "",
    });

    setEditingId(null);
    setShowForm(false);
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    if (editingId !== null) {
      setServices((previous) =>
        previous.map((service) =>
          service.id === editingId
            ? { ...formData, id: editingId }
            : service
        )
      );
    } else {
      setServices((previous) => [
        ...previous,
        { ...formData, id: Date.now() },
      ]);
    }

    resetForm();
  };

  const handleEdit = (service) => {
    setFormData({
      serviceName: service.serviceName,
      category: service.category,
      description: service.description,
      location: service.location,
      price: service.price,
    });

    setEditingId(service.id);
    setShowForm(true);
  };

  const handleDelete = (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this service?"
    );

    if (confirmDelete) {
      setServices((previous) =>
        previous.filter((service) => service.id !== id)
      );
    }
  };

  return (
    <div className="provider-services-layout">
      <ProviderSidebar />

      <main className="provider-services-main">
        <header className="services-page-header">
          <div>
            <span>PROVIDER WORKSPACE</span>
            <h1>My Services</h1>
            <p>
              Create, manage and update the services you offer
              to customers.
            </p>
          </div>

          <button
            type="button"
            className="services-add-button"
            onClick={() => setShowForm(true)}
          >
            + Add New Service
          </button>
        </header>

        <section className="services-summary">
          <div className="services-summary-card">
            <span>Total Services</span>
            <h2>{services.length}</h2>
            <p>Services listed on TaskService</p>
          </div>

          <div className="services-summary-card">
            <span>Active Services</span>
            <h2>{services.length}</h2>
            <p>Currently available services</p>
          </div>

          <div className="services-summary-card">
            <span>Service Categories</span>
            <h2>
              {
                new Set(
                  services.map((service) => service.category)
                ).size
              }
            </h2>
            <p>Categories covered</p>
          </div>
        </section>

        {showForm && (
          <div className="services-modal-overlay">
            <section className="services-form-modal">
              <div className="services-form-heading">
                <button
                  type="button"
                  className="services-close-button"
                  onClick={resetForm}
                >
                  ×
                </button>

                <span>SERVICE MANAGEMENT</span>

                <h2>
                  {editingId !== null
                    ? "Edit Your Service"
                    : "Add a New Service"}
                </h2>

                <p>
                  Provide accurate information about the service
                  you offer.
                </p>
              </div>

              <form onSubmit={handleSubmit}>
                <div className="services-form-grid">
                  <div className="services-form-group">
                    <label>Service Name</label>
                    <input
                      type="text"
                      name="serviceName"
                      value={formData.serviceName}
                      onChange={handleChange}
                      placeholder="e.g. Home Cleaning"
                      required
                    />
                  </div>

                  <div className="services-form-group">
                    <label>Service Category</label>
                    <select
                      name="category"
                      value={formData.category}
                      onChange={handleChange}
                      required
                    >
                      <option value="">Choose category</option>
                      <option value="Cleaning">Cleaning</option>
                      <option value="Hair & Beauty">Hair & Beauty</option>
                      <option value="Driving">Driving</option>
                      <option value="Catering">Chefs & Catering</option>
                      <option value="Painting">Painting & Decoration</option>
                      <option value="Childcare">Childcare</option>
                      <option value="Laundry">Laundry</option>
                      <option value="Plumbing">Plumbing</option>
                      <option value="Electrical">Electrical Services</option>
                      <option value="Carpentry">Carpentry</option>
                      <option value="Handyman">Handyman</option>
                      <option value="Security">Security Services</option>
                      <option value="Other">Other</option>
                    </select>
                  </div>

                  <div className="services-form-group">
                    <label>Service Location</label>
                    <input
                      type="text"
                      name="location"
                      value={formData.location}
                      onChange={handleChange}
                      placeholder="e.g. Port Harcourt, Rivers State"
                      required
                    />
                  </div>

                  <div className="services-form-group">
                    <label>Service Price (₦)</label>
                    <input
                      type="number"
                      name="price"
                      min="0"
                      value={formData.price}
                      onChange={handleChange}
                      placeholder="Enter your price"
                      required
                    />
                  </div>

                  <div className="services-form-group services-full-width">
                    <label>Service Description</label>
                    <textarea
                      name="description"
                      value={formData.description}
                      onChange={handleChange}
                      placeholder="Describe the service you provide, what is included and what customers can expect..."
                      rows="5"
                      required
                    />
                  </div>
                </div>

                <div className="services-form-actions">
                  <button
                    type="button"
                    className="services-cancel-button"
                    onClick={resetForm}
                  >
                    Cancel
                  </button>

                  <button
                    type="submit"
                    className="services-save-button"
                  >
                    {editingId !== null
                      ? "Save Changes"
                      : "Publish Service"}
                  </button>
                </div>
              </form>
            </section>
          </div>
        )}

        <section className="services-list-section">
          <div className="services-list-heading">
            <div>
              <h2>Your Listed Services</h2>
              <p>Manage the services customers can book.</p>
            </div>
          </div>

          {services.length === 0 ? (
            <div className="services-empty-state">
              <div className="services-empty-icon">✦</div>

              <h3>You haven't added any services yet.</h3>

              <p>
                Start by adding a service so customers can
                discover and book your work.
              </p>

              <button
                type="button"
                onClick={() => setShowForm(true)}
                className="services-empty-button"
              >
                + Add Your First Service
              </button>
            </div>
          ) : (
            <div className="services-list-grid">
              {services.map((service) => (
                <article
                  className="services-item-card"
                  key={service.id}
                >
                  <div className="services-item-top">
                    <span>{service.category}</span>
                    <span className="services-active-label">
                      Active
                    </span>
                  </div>

                  <h3>{service.serviceName}</h3>

                  <p className="services-item-description">
                    {service.description}
                  </p>

                  <p className="services-item-location">
                    📍 {service.location}
                  </p>

                  <div className="services-item-bottom">
                    <h4>
                      ₦
                      {Number(service.price).toLocaleString("en-NG")}
                    </h4>

                    <div className="services-item-actions">
                      <button
                        type="button"
                        onClick={() => handleEdit(service)}
                        className="services-edit-action"
                      >
                        Edit
                      </button>

                      <button
                        type="button"
                        onClick={() => handleDelete(service.id)}
                        className="services-delete-action"
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>

        <footer className="services-page-footer">
          <p>
            © 2026 TaskService. Making everyday life easier.
          </p>
        </footer>
      </main>
    </div>
  );
}

export default MyServices;