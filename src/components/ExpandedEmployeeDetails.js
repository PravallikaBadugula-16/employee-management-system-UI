import React, { useState, useEffect } from "react";
import { updateEmployeeDetails, deleteEmployeeDetails } from "../APIs";
const ExpandedEmployeeDetails = ({ employee, onUpdated, onDeleted, onClose }) => {
  const [form, setForm] = useState({ ...employee });

  // Sync form when employee data updates
  useEffect(() => {
    setForm({ ...employee });
  }, [employee]);

  const updateForm = (field, value) => {
    setForm((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const handleUpdate = async () => {
    try {
      const response = await updateEmployeeDetails(employee.id, form);
      if (response) {
        setForm(response);
        onUpdated();
        onClose();
      }
    } catch (error) {
      console.error("✗ Error while updating details: ", error);
      alert("Failed to update employee: " + error.message);
    }
  };

  const handleDelete = async () => {
    if (!window.confirm("Are you sure you want to delete this employee?")) {
      return;
    } 
    try {      
      await deleteEmployeeDetails(employee.id);
      onDeleted();
      onClose();
    } catch (error) {
      console.error("✗ Error while deleting details: ", error);
      alert("Failed to delete employee: " + error.message);
    }
  };


  return (
    <div className="expanded-panel">
      <div className="input-row">
        <label>
          Employee name
          <input
            placeholder="John Doe Pandey"
            value={form.name}
            onChange={(e) => updateForm("name", e.target.value)}
            className="input-row input"
          />
        </label>

        <label>
          Job title
          <input
            placeholder="Product Designer"
            value={form.jobTitle}
            onChange={(e) => updateForm("jobTitle", e.target.value)}
            className="input-row input"
          />
        </label>

        <label>
          Email address
          <input
            placeholder="abc@example.com"
            value={form.email}
            onChange={(e) => updateForm("email", e.target.value)}
            className="input-row input"
          />
        </label>
      </div>

      <div className="input-row">
        <label>
          MobileNo
          <input
            placeholder="+123 456 789"
            value={form.mobileNo}
            onChange={(e) => updateForm("mobileNo", e.target.value)}
            className="input-row input"
          />
        </label>
        <label>
          Salary
          <input
            type="number"
            placeholder="$1000"
            value={form.salary}
            onChange={(e) => updateForm("salary", e.target.value)}
            className="input-row input"
          />
        </label>

        <label>
          Status
          <select
            value={form.status || ""}
            onChange={(e) => {
              console.log("Status changed to: ", e.target.value);
              updateForm("status", e.target.value);
            }}
          >
            <option value="">Select Status</option>
            <option value="Full Time">Full Time</option>
            <option value="Intern">Intern</option>
            <option value="Contract">Contract</option>
          </select>
        </label>
      </div>
      <div className="action-row">
        <button onClick={handleUpdate}>Update</button>
        <button onClick={handleDelete}>Delete</button>
        <button onClick={onClose}>Close</button>
      </div>
    </div>
  );
};
export default ExpandedEmployeeDetails;
