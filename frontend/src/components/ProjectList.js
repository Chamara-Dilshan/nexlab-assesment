import { useState } from 'react';
import api from '../services/api';
import './ProjectList.css';

function ProjectList({ projects, onUpdate }) {
    const [updating, setUpdating] = useState(null);

    const handleStatusChange = async (projectId, newStatus) => {
        setUpdating(projectId);
        try {
            await api.updateProject(projectId, newStatus);
            onUpdate();
        } catch (error) {
            alert('Failed to update project: ' + (error.response?.data?.message || error.message));
        } finally {
            setUpdating(null);
        }
    };

    const getStatusClass = (status) => {
        switch(status) {
            case 'Completed': return 'status-completed';
            case 'Ongoing': return 'status-ongoing';
            case 'Pending': return 'status-pending';
            default: return '';
        }
    };

    return (
        <div className="project-list-container">
            <h2>📋 Projects Overview</h2>
            
            {projects.length === 0 ? (
                <p className="no-projects">No projects yet. Add your first project!</p>
            ) : (
                <div className="table-container">
                    <table className="project-table">
                        <thead>
                            <tr>
                                <th>Project Name</th>
                                <th>Type</th>
                                <th>Budget (LKR)</th>
                                <th>Status</th>
                            </tr>
                        </thead>
                        <tbody>
                            {projects.map(project => (
                                <tr key={project.id}>
                                    <td className="project-name">{project.name}</td>
                                    <td>{project.type}</td>
                                    <td className="budget">
                                        {parseFloat(project.budget).toLocaleString()}
                                    </td>
                                    <td>
                                        <select
                                            value={project.status}
                                            onChange={(e) => handleStatusChange(project.id, e.target.value)}
                                            disabled={updating === project.id}
                                            className={`status-select ${getStatusClass(project.status)}`}
                                        >
                                            <option value="Pending">Pending</option>
                                            <option value="Ongoing">Ongoing</option>
                                            <option value="Completed">Completed</option>
                                        </select>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}
        </div>
    );
}

export default ProjectList;