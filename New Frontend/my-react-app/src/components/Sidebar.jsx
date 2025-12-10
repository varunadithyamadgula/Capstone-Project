import React from 'react';
import { NavLink } from 'react-router-dom';
import '../styles/Sidebar.css';

const Sidebar = ({ role }) => {
  const customerMenuItems = [
    { path: '/customer', icon: '🏠', label: 'Dashboard' },
    { path: '/customer/add-connection', icon: '➕', label: 'Add Connection' },
    { path: '/customer/dunning-logs', icon: '📋', label: 'Dunning Logs' },
  ];

  const adminMenuItems = [
    { path: '/admin', icon: '🏠', label: 'Dashboard' },
    { path: '/admin/customers', icon: '👥', label: 'View Customers' },
    { path: '/admin/dunning-rules', icon: '⚖️', label: 'Dunning Rules' },
    { path: '/admin/connections', icon: '🔗', label: 'Connections' },
    { path: '/admin/dunning-logs', icon: '📋', label: 'Dunning Logs' },
    { path: '/admin/curing-logs', icon: '🔧', label: 'Curing Logs' },
  ];

  const menuItems = role === 'CUSTOMER' ? customerMenuItems : adminMenuItems;

  return (
    <div className="sidebar">
      <div className="sidebar-menu">
        {menuItems.map((item, index) => (
          <NavLink
            key={index}
            to={item.path}
            className={({ isActive }) => 
              `sidebar-item ${isActive ? 'active' : ''}`
            }
            end
          >
            <span className="sidebar-icon">{item.icon}</span>
            <span className="sidebar-label">{item.label}</span>
          </NavLink>
        ))}
      </div>
    </div>
  );
};

export default Sidebar;
