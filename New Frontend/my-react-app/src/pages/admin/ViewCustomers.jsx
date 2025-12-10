import React, { useState, useEffect } from 'react';
import Navbar from '../../components/Navbar';
import Sidebar from '../../components/Sidebar';
import ConfirmationModal from '../../components/ConfirmationModal';
import { useToast } from '../../context/ToastContext';
import { getAllCustomers, deleteCustomer } from '../../api/customerApi';
import '../../styles/Tables.css';

const ViewCustomers = () => {
  const [customers, setCustomers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [deleteModal, setDeleteModal] = useState({ isOpen: false, customerId: null, customerName: '' });
  const { showToast } = useToast();

  useEffect(() => {
    fetchCustomers();
  }, []);

  const fetchCustomers = async () => {
    try {
      const data = await getAllCustomers();
      setCustomers(data);
    } catch (error) {
      console.error('Error fetching customers:', error);
      showToast('Failed to load customers', 'error');
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteClick = (customer) => {
    setDeleteModal({ 
      isOpen: true, 
      customerId: customer.id, 
      customerName: customer.name 
    });
  };

  const handleDeleteConfirm = async () => {
    try {
      await deleteCustomer(deleteModal.customerId);
      showToast(`Customer "${deleteModal.customerName}" deleted successfully`, 'success');
      fetchCustomers();
    } catch (error) {
      console.error('Delete error:', error);
      const errorMessage = error.response?.data?.message || 'Failed to delete customer';
      showToast(errorMessage, 'error');
    } finally {
      setDeleteModal({ isOpen: false, customerId: null, customerName: '' });
    }
  };

  return (
    <div className="dashboard-layout">
      <Navbar />
      <div className="dashboard-content">
        <Sidebar role="ADMIN" />
        <main className="main-content">
          <div className="page-header">
            <h1 className="page-title">All Customers</h1>
            <p className="page-subtitle">Manage customer accounts</p>
          </div>

          {loading ? (
            <div className="loading-container">
              <div className="loader"></div>
            </div>
          ) : customers.length === 0 ? (
            <div className="empty-state">
              <div className="empty-icon">👥</div>
              <h3>No Customers Found</h3>
            </div>
          ) : (
            <div className="table-container">
              <table className="data-table">
                <thead>
                  <tr>
                    <th>ID</th>
                    <th>Name</th>
                    <th>Email</th>
                    <th>Phone</th>
                    <th>Billing Type</th>
                    <th>Status</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {customers.map((customer) => (
                    <tr key={customer.id}>
                      <td>{customer.id}</td>
                      <td>{customer.name}</td>
                      <td>{customer.email}</td>
                      <td>{customer.phone}</td>
                      <td>
                        <span className={`badge ${customer.billingType === 'PREPAID' ? 'prepaid' : 'postpaid'}`}>
                          {customer.billingType || 'N/A'}
                        </span>
                      </td>
                      <td>
                        <span className="badge active">
                          {customer.currentStatus || 'ACTIVE'}
                        </span>
                      </td>
                      <td>
                        <button 
                          className="btn-delete"
                          onClick={() => handleDeleteClick(customer)}
                        >
                          Delete
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </main>
      </div>

      <ConfirmationModal
        isOpen={deleteModal.isOpen}
        onClose={() => setDeleteModal({ isOpen: false, customerId: null, customerName: '' })}
        onConfirm={handleDeleteConfirm}
        title="Delete Customer"
        message={`Are you sure you want to delete customer "${deleteModal.customerName}"? This will also delete all associated connections and data. This action cannot be undone.`}
      />
    </div>
  );
};

export default ViewCustomers;