import { Link } from 'react-router-dom';

const Sidebar = () => {
  return (
    <aside style={{ width: '200px', padding: '1rem', background: '#f4f4f4', borderRight: '1px solid #ddd' }}>
      <ul style={{ listStyle: 'none', padding: 0 }}>
        <li><Link to="/dashboard">Dashboard</Link></li>
        <li><Link to="/live-monitoring">Live Monitoring</Link></li>
        <li><Link to="/forecast">Forecast</Link></li>
        <li><Link to="/alerts">Alerts</Link></li>
        <li><Link to="/analytics">Analytics</Link></li>
        <li><Link to="/profile">Profile</Link></li>
      </ul>
    </aside>
  );
};

export default Sidebar;
