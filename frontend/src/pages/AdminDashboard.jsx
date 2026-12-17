import React, { useEffect, useState } from "react";
import "./AdminDashboard.css";

const AdminDashboard = () => {
    const [statistics, setStatistics] = useState({
        total_users: 0,
        total_customers: 0,
        total_providers: 0,
        total_services: 0,
        total_bookings: 0,
        total_reviews: 0
    });

    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        const fetchStatistics = async () => {
            try {
                const token = localStorage.getItem("token");

                const response = await fetch(
                    `${import.meta.env.VITE_API_URL}/api/admin/dashboard`,
                    {
                        headers: {
                            Authorization: `Bearer ${token}`
                        }
                    }
                );

                const data = await response.json();

                if (!response.ok) {
                    throw new Error(data.message || "Unable to load dashboard.");
                }

                setStatistics(data.statistics);
            } catch (err) {
                setError(err.message);
            } finally {
                setLoading(false);
            }
        };

        fetchStatistics();
    }, []);

    const cards = [
        {
            title: "Total Users",
            value: statistics.total_users,
            icon: "👥"
        },
        {
            title: "Customers",
            value: statistics.total_customers,
            icon: "🧑"
        },
        {
            title: "Providers",
            value: statistics.total_providers,
            icon: "🛠️"
        },
        {
            title: "Services",
            value: statistics.total_services,
            icon: "📋"
        },
        {
            title: "Bookings",
            value: statistics.total_bookings,
            icon: "📅"
        },
        {
            title: "Reviews",
            value: statistics.total_reviews,
            icon: "⭐"
        }
    ];

    return (
        <div className="admin-dashboard">

            <aside className="admin-sidebar">
                <div className="admin-logo">
                    <h2>Task<span>Service</span></h2>
                    <p>ADMIN PANEL</p>
                </div>

                <nav className="admin-navigation">
                    <a href="/admin-dashboard" className="admin-nav-active">
                        <span>▦</span> Dashboard
                    </a>

                    <a href="/admin-dashboard">
                        <span>👥</span> Users
                    </a>

                    <a href="/admin-dashboard">
                        <span>🛠</span> Providers
                    </a>

                    <a href="/admin-dashboard">
                        <span>📋</span> Services
                    </a>

                    <a href="/admin-dashboard">
                        <span>📅</span> Bookings
                    </a>

                    <a href="/admin-dashboard">
                        <span>⭐</span> Reviews
                    </a>
                </nav>

                <button
                    className="admin-logout"
                    onClick={() => {
                        localStorage.removeItem("token");
                        localStorage.removeItem("user");
                        window.location.href = "/login";
                    }}
                >
                    ↪ Logout
                </button>
            </aside>

            <main className="admin-main">

                <header className="admin-header">
                    <div>
                        <h1>Admin Dashboard</h1>
                        <p>Welcome to your TaskService administration panel.</p>
                    </div>

                    <div className="admin-badge">
                        Administrator
                    </div>
                </header>

                <section className="admin-welcome">
                    <div>
                        <h2>Platform Overview</h2>
                        <p>
                            Monitor users, service providers, bookings and
                            activities across TaskService.
                        </p>
                    </div>
                    <span>📊</span>
                </section>

                <section className="admin-statistics">
                    {loading ? (
                        <p className="admin-message">Loading statistics...</p>
                    ) : error ? (
                        <p className="admin-error">{error}</p>
                    ) : (
                        cards.map((card, index) => (
                            <div className="admin-stat-card" key={index}>
                                <div className="admin-stat-top">
                                    <span>{card.title}</span>
                                    <span className="admin-stat-icon">
                                        {card.icon}
                                    </span>
                                </div>

                                <h2>{card.value}</h2>
                                <p>Platform total</p>
                            </div>
                        ))
                    )}
                </section>

                <section className="admin-information">
                    <h2>Administration</h2>
                    <p>
                        Use the administration panel to monitor the activities
                        and growth of the TaskService platform.
                    </p>

                    <div className="admin-security-note">
                        <span>🔒</span>
                        <div>
                            <h3>Private Administrator Access</h3>
                            <p>
                                This dashboard is restricted to authenticated
                                administrator accounts.
                            </p>
                        </div>
                    </div>
                </section>

                <footer className="admin-footer">
                    © 2026 TaskService. All rights reserved.
                </footer>

            </main>
        </div>
    );
};

export default AdminDashboard;