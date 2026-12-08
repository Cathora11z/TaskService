import React, { useState } from "react";
import ProviderSidebar from "../components/ProviderSidebar";
import "./ProviderPortfolio.css";

function ProviderPortfolio() {
  const [projects, setProjects] = useState([]);
  const [showForm, setShowForm] = useState(false);

  const [projectTitle, setProjectTitle] = useState("");
  const [category, setCategory] = useState("");
  const [description, setDescription] = useState("");
  const [projectImage, setProjectImage] = useState(null);
  const [imagePreview, setImagePreview] = useState("");

  const handleImageChange = (event) => {
    const file = event.target.files[0];

    if (file) {
      setProjectImage(file);
      setImagePreview(URL.createObjectURL(file));
    }
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    if (!projectImage) {
      alert("Please upload a project image.");
      return;
    }

    const newProject = {
      id: Date.now(),
      title: projectTitle,
      category,
      description,
      image: imagePreview,
    };

    setProjects([...projects, newProject]);

    setProjectTitle("");
    setCategory("");
    setDescription("");
    setProjectImage(null);
    setImagePreview("");
    setShowForm(false);
  };

  const deleteProject = (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this project?"
    );

    if (confirmed) {
      setProjects(projects.filter((project) => project.id !== id));
    }
  };

  return (
    <div className="provider-portfolio-layout">
      <ProviderSidebar />

      <main className="provider-portfolio-main">
        <header className="provider-portfolio-header">
          <div>
            <h1>My Portfolio</h1>
            <p>Showcase your completed work and attract more customers.</p>
          </div>

          <button
            className="provider-add-project-btn"
            onClick={() => setShowForm(true)}
          >
            + Add New Project
          </button>
        </header>

        <section className="provider-portfolio-summary">
          <div>
            <h3>{projects.length}</h3>
            <p>Portfolio Projects</p>
          </div>

          <div>
            <h3>{new Set(projects.map((project) => project.category)).size}</h3>
            <p>Service Categories</p>
          </div>
        </section>

        <section className="provider-portfolio-content">
          <div className="provider-portfolio-title">
            <h2>My Completed Work</h2>
            <span>{projects.length} Projects</span>
          </div>

          {projects.length === 0 ? (
            <div className="provider-portfolio-empty">
              <div className="provider-portfolio-empty-icon">▧</div>
              <h3>Your portfolio is empty</h3>
              <p>
                Upload pictures of your completed jobs to show customers the
                quality of your work.
              </p>

              <button
                onClick={() => setShowForm(true)}
                className="provider-empty-add-btn"
              >
                Add Your First Project
              </button>
            </div>
          ) : (
            <div className="provider-project-grid">
              {projects.map((project) => (
                <article className="provider-project-card" key={project.id}>
                  <div className="provider-project-image">
                    <img src={project.image} alt={project.title} />
                  </div>

                  <div className="provider-project-info">
                    <span>{project.category}</span>
                    <h3>{project.title}</h3>
                    <p>{project.description}</p>

                    <button
                      onClick={() => deleteProject(project.id)}
                      className="provider-delete-project-btn"
                    >
                      Delete Project
                    </button>
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>

        {showForm && (
          <div className="provider-portfolio-modal-overlay">
            <div className="provider-portfolio-modal">
              <div className="provider-portfolio-modal-header">
                <div>
                  <h2>Add Portfolio Project</h2>
                  <p>Share an example of your completed work.</p>
                </div>

                <button
                  className="provider-close-modal"
                  onClick={() => setShowForm(false)}
                >
                  ×
                </button>
              </div>

              <form onSubmit={handleSubmit}>
                <label>Project Title</label>
                <input
                  type="text"
                  placeholder="e.g. Living Room Painting"
                  value={projectTitle}
                  onChange={(event) => setProjectTitle(event.target.value)}
                  required
                />

                <label>Service Category</label>
                <select
                  value={category}
                  onChange={(event) => setCategory(event.target.value)}
                  required
                >
                  <option value="">Select category</option>
                  <option value="Cleaning">Cleaning</option>
                  <option value="Hair & Beauty">Hair & Beauty</option>
                  <option value="Plumbing">Plumbing</option>
                  <option value="Electrical">Electrical</option>
                  <option value="Carpentry">Carpentry</option>
                  <option value="Painting & Decoration">
                    Painting & Decoration
                  </option>
                  <option value="Laundry">Laundry</option>
                  <option value="Catering">Catering</option>
                  <option value="Driving">Driving</option>
                  <option value="Other">Other</option>
                </select>

                <label>Project Description</label>
                <textarea
                  placeholder="Describe the work you completed..."
                  value={description}
                  onChange={(event) => setDescription(event.target.value)}
                  rows="4"
                  required
                />

                <label>Upload Project Image</label>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleImageChange}
                  required
                />

                {imagePreview && (
                  <div className="provider-image-preview">
                    <img src={imagePreview} alt="Project preview" />
                  </div>
                )}

                <div className="provider-portfolio-form-actions">
                  <button
                    type="button"
                    onClick={() => setShowForm(false)}
                    className="provider-cancel-project-btn"
                  >
                    Cancel
                  </button>

                  <button
                    type="submit"
                    className="provider-save-project-btn"
                  >
                    Save Project
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

        <footer className="provider-portfolio-footer">
          © 2026 TaskService. All rights reserved.
        </footer>
      </main>
    </div>
  );
}

export default ProviderPortfolio;