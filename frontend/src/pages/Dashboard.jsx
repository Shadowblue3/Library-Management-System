import { useAuth } from '../context/AuthContext';

const Dashboard = () => {
    const { user, logout } = useAuth();

    return (
        <div style={{ padding: '20px' }}>
            <h1>Library Dashboard</h1>
            <p>Welcome, <strong>{user?.username}</strong> ({user?.role})</p>
            <button 
                onClick={logout}
                style={{ padding: '10px 20px', backgroundColor: '#dc3545', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}
            >
                Logout
            </button>
            <hr />
            <div style={{ marginTop: '20px' }}>
                <h3>Quick Actions</h3>
                <ul>
                    <li>View Books</li>
                    <li>Add New Book (Admin Only)</li>
                    <li>Manage Members</li>
                    <li>Issue/Return Books</li>
                </ul>
            </div>
        </div>
    );
};

export default Dashboard;
