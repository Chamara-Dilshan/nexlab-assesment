import { useState, useEffect } from 'react';
import api from '../services/api';
import ProjectList from './ProjectList';
import AddProject from './AddProject';
import AddUser from './AddUser';
import './Dashboard.css';

function Dashboard({ onLogout }) {
    const [revenue, setRevenue] = useState(0);
    const [projects, setProjects] = useState([]);
    const [showAddProject, setShowAddProject] = useState(false);
    const [showAddUser, setShowAddUser] = useState(false);
    const [user, setUser] = useState(null);

    useEffect(() => {
        const userData = JSON.parse(localStorage.getItem('user'));
        setUser(userData);
        loadDashboard();
    }, []);

    const loadDashboard = async () => {
        try {
            const [revenueData, projectsData] = await Promise.all([
                api.getRevenue(),
                api.getProjects()
            ]);

            setRevenue(revenueData.revenue);
            setProjects(projectsData.projects);
        } catch (error) {
            console.error('Failed to load dashboard:', error);
            if (error.response?.status === 401) {
                handleLogout();
            }
        }
    };

    const handleLogout = () => {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        onLogout();
    };

    const handleProjectAdded = () => {
        setShowAddProject(false);
        loadDashboard();
    };

    const handleUserAdded = () => {
        setShowAddUser(false);
    };

    return (
        <div className="dashboard">
            <header className="dashboard-header">
                <div className="header-left">
                    <h1>🚀 NexHub Dashboard</h1>
                    <p>Welcome, {user?.email}</p>
                </div>
                <div className="header-actions">
                    <button onClick={() => setShowAddProject(true)} className="btn-primary">
                        + Add Project
                    </button>
                    <button onClick={() => setShowAddUser(true)} className="btn-secondary">
                        + Add Admin
                    </button>
                    <button onClick={handleLogout} className="btn-logout">
                        Logout
                    </button>
                </div>
            </header>

            <div className="dashboard-content">
                <div className="stats-card">
                    <div className="stats-header">
                        <h2>💰 Total Realized Revenue</h2>
                        <span className="badge">Completed Projects Only</span>
                    </div>
                    <p className="revenue">LKR {revenue.toLocaleString()}</p>
                    <small>Business Rule: Only "Completed" status projects count</small>
                </div>

                <ProjectList projects={projects} onUpdate={loadDashboard} />
            </div>

            {showAddProject && (
                <AddProject 
                    onClose={() => setShowAddProject(false)}
                    onAdded={handleProjectAdded}
                />
            )}

            {showAddUser && (
                <AddUser 
                    onClose={() => setShowAddUser(false)}
                    onAdded={handleUserAdded}
                />
            )}
        </div>
    );
}

export default Dashboard;