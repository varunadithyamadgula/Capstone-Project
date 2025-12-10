import React, { useState, useEffect } from 'react';
import Navbar from '../../components/Navbar';
import Sidebar from '../../components/Sidebar';
import ConfirmationModal from '../../components/ConfirmationModal';
import { useToast } from '../../context/ToastContext';
import { getAllDunningRules, deleteDunningRule, updateDunningRule, createDunningRule } from '../../api/dunningRuleApi';
import '../../styles/Tables.css';
import '../../styles/DunningRule.css';

const DunningRules = () => {
  const [rules, setRules] = useState([]);
  const [loading, setLoading] = useState(true);
  const [deleteModal, setDeleteModal] = useState({ isOpen: false, ruleId: null });
  const [editingRule, setEditingRule] = useState(null);
  const [addingRule, setAddingRule] = useState(false);
  const [newRule, setNewRule] = useState({
    customerType: 'PREPAID',
    triggerDay: 0,
    action: 'NOTIFY_ONLY',
    notificationType: 'EMAIL'
  });
  const { showToast } = useToast();

  useEffect(() => {
    fetchRules();
  }, []);

  const fetchRules = async () => {
    try {
      const data = await getAllDunningRules();
      setRules(data);
    } catch (error) {
      console.error('Error fetching rules:', error);
      showToast('Failed to load dunning rules', 'error');
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteClick = (ruleId) => {
    setDeleteModal({ isOpen: true, ruleId });
  };

  const handleDeleteConfirm = async () => {
    try {
      await deleteDunningRule(deleteModal.ruleId);
      showToast('Dunning rule deleted successfully', 'success');
      fetchRules();
    } catch (error) {
      console.error('Delete error:', error);
      showToast('Failed to delete dunning rule', 'error');
    } finally {
      setDeleteModal({ isOpen: false, ruleId: null });
    }
  };

  const handleEditClick = (rule) => {
    setEditingRule({ ...rule });
    setAddingRule(false);
  };

  const handleEditChange = (field, value) => {
    setEditingRule(prev => ({ ...prev, [field]: value }));
  };

  const handleEditSave = async () => {
    try {
      await updateDunningRule(editingRule.ruleId, editingRule);
      showToast('Dunning rule updated successfully', 'success');
      setEditingRule(null);
      fetchRules();
    } catch (error) {
      console.error('Update error:', error);
      showToast('Failed to update dunning rule', 'error');
    }
  };

  const handleEditCancel = () => {
    setEditingRule(null);
  };

  const handleAddClick = () => {
    setAddingRule(true);
    setEditingRule(null);
  };

  const handleAddChange = (field, value) => {
    setNewRule(prev => ({ ...prev, [field]: value }));
  };

  const handleAddSave = async () => {
    try {
      await createDunningRule(newRule);
      showToast('Dunning rule added successfully', 'success');
      setAddingRule(false);
      setNewRule({
        customerType: 'PREPAID',
        triggerDay: 0,
        action: 'NOTIFY_ONLY',
        notificationType: 'EMAIL'
      });
      fetchRules();
    } catch (error) {
      console.error('Add error:', error);
      showToast('Failed to add dunning rule', 'error');
    }
  };

  const handleAddCancel = () => {
    setAddingRule(false);
    setNewRule({
      customerType: 'PREPAID',
      triggerDay: 0,
      action: 'NOTIFY_ONLY',
      notificationType: 'EMAIL'
    });
  };

  return (
    <div className="dashboard-layout">
      <Navbar />
      <div className="dashboard-content">
        <Sidebar role="ADMIN" />
        <main className="main-content">
          <div className="page-header">
            <div>
              <h1 className="page-title">Dunning Rules</h1>
              <p className="page-subtitle">Configure payment recovery rules</p>
            </div>
            <button className="add-rule-btn" onClick={handleAddClick}>
              + Add Rule
            </button>
          </div>

          {loading ? (
            <div className="loading-container">
              <div className="loader"></div>
            </div>
          ) : (
            <div className="table-container">
              <table className="data-table">
                <thead>
                  <tr>
                    <th>Rule ID</th>
                    <th>Customer Type</th>
                    <th>Trigger Day</th>
                    <th>Action</th>
                    <th>Notification</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {addingRule && (
                    <tr className="adding-row">
                      <td>New</td>
                      <td>
                        <select
                          value={newRule.customerType}
                          onChange={(e) => handleAddChange('customerType', e.target.value)}
                          className="edit-select"
                        >
                          <option value="PREPAID">PREPAID</option>
                          <option value="POSTPAID">POSTPAID</option>
                        </select>
                      </td>
                      <td>
                        <input
                          type="number"
                          value={newRule.triggerDay}
                          onChange={(e) => handleAddChange('triggerDay', parseInt(e.target.value))}
                          className="edit-input"
                        />
                      </td>
                      <td>
                        <select
                          value={newRule.action}
                          onChange={(e) => handleAddChange('action', e.target.value)}
                          className="edit-select"
                        >
                          <option value="NOTIFY_ONLY">NOTIFY_ONLY</option>
                          <option value="THROTTLE">THROTTLE</option>
                          <option value="BAR">BAR</option>
                          <option value="CURING">CURING</option>
                        </select>
                      </td>
                      <td>
                        <select
                          value={newRule.notificationType}
                          onChange={(e) => handleAddChange('notificationType', e.target.value)}
                          className="edit-select"
                        >
                          <option value="EMAIL">EMAIL</option>
                          <option value="SMS">SMS</option>
                          <option value="APP">APP</option>
                        </select>
                      </td>
                      <td>
                        <button className="btn-save" onClick={handleAddSave}>
                          Save
                        </button>
                        <button className="btn-cancel" onClick={handleAddCancel}>
                          Cancel
                        </button>
                      </td>
                    </tr>
                  )}
                  {rules.map((rule) => (
                    <tr key={rule.ruleId}>
                      {editingRule && editingRule.ruleId === rule.ruleId ? (
                        <>
                          <td>{rule.ruleId}</td>
                          <td>
                            <select
                              value={editingRule.customerType}
                              onChange={(e) => handleEditChange('customerType', e.target.value)}
                              className="edit-select"
                            >
                              <option value="PREPAID">PREPAID</option>
                              <option value="POSTPAID">POSTPAID</option>
                            </select>
                          </td>
                          <td>
                            <input
                              type="number"
                              value={editingRule.triggerDay}
                              onChange={(e) => handleEditChange('triggerDay', parseInt(e.target.value))}
                              className="edit-input"
                            />
                          </td>
                          <td>
                            <select
                              value={editingRule.action}
                              onChange={(e) => handleEditChange('action', e.target.value)}
                              className="edit-select"
                            >
                              <option value="NOTIFY_ONLY">NOTIFY_ONLY</option>
                              <option value="THROTTLE">THROTTLE</option>
                              <option value="BAR">BAR</option>
                              <option value="CURING">CURING</option>
                            </select>
                          </td>
                          <td>
                            <select
                              value={editingRule.notificationType}
                              onChange={(e) => handleEditChange('notificationType', e.target.value)}
                              className="edit-select"
                            >
                              <option value="EMAIL">EMAIL</option>
                              <option value="SMS">SMS</option>
                              <option value="APP">APP</option>
                            </select>
                          </td>
                          <td>
                            <button className="btn-save" onClick={handleEditSave}>
                              Save
                            </button>
                            <button className="btn-cancel" onClick={handleEditCancel}>
                              Cancel
                            </button>
                          </td>
                        </>
                      ) : (
                        <>
                          <td>{rule.ruleId}</td>
                          <td>
                            <span className={`badge ${rule.customerType === 'PREPAID' ? 'prepaid' : 'postpaid'}`}>
                              {rule.customerType}
                            </span>
                          </td>
                          <td>Day {rule.triggerDay}</td>
                          <td>
                            <span className="badge active">{rule.action}</span>
                          </td>
                          <td>{rule.notificationType}</td>
                          <td>
                            <button
                              className="btn-edit"
                              onClick={() => handleEditClick(rule)}
                            >
                              Edit
                            </button>
                            <button
                              className="btn-delete"
                              onClick={() => handleDeleteClick(rule.ruleId)}
                            >
                              Delete
                            </button>
                          </td>
                        </>
                      )}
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
        onClose={() => setDeleteModal({ isOpen: false, ruleId: null })}
        onConfirm={handleDeleteConfirm}
        title="Delete Dunning Rule"
        message="Are you sure you want to delete this dunning rule? This action cannot be undone."
      />
    </div>
  );
};

export default DunningRules;