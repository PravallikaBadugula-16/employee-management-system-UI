import React, { useState } from "react";
import "../css/AddEmployee.css";
import EmployementDrawer from "./Employementdrawer";
import EmployeeBasicInformationDrawer from "./EmployeeBasicInformationDrawer";
import { addEmployeeDetails } from "../APIs";


const AddEmployeeDrawer = ({ showModal, onClose, onEmployeeAdd}) => {
  const [activeTab, setActiveTab] = useState("basic");

  const [employeeForm, setEmployeeForm] = useState({
    name: "",
    email: "",
    mobileNo: "",
    location: "",
    domain: "",
    jobTitle: "",
    gender: "",
    salary: "",
    dateOfJoining: "",
    status: "",
  });

  const isBasicTab = activeTab === "basic";
  const isEmploymentTab = activeTab === "employment";

  const tabs = [
    { id: "basic", label: "Basic information" },
    { id: "employment", label: "Employment type" },
  ];

  if (!showModal) {
    return null;
  }

  const handleNext = () => {
    if (activeTab === "basic") {
      setActiveTab("employment");
    }
  };

  const handlePrevious = () => {
    if (activeTab === "employment") {
      setActiveTab("basic");
    }
  };

  const updateEmployeeForm = (field, value) => {
    setEmployeeForm((prev) => ({
      ...prev,
      [field]: value,
    }));
  };
  


const handleAdd = async () => {
  try {
    // ✅ payload is simply your form object
    const payload = {
      name: employeeForm.name,
      email: employeeForm.email,
      mobileNo: employeeForm.mobileNo, // ✅ match backend name
      location: employeeForm.location,
      domain: employeeForm.domain,
      jobTitle: employeeForm.jobTitle,
      gender: employeeForm.gender,
      salary: employeeForm.salary ? Number(employeeForm.salary) : null,
      dateOfJoining: employeeForm.dateOfJoining
        ? employeeForm.dateOfJoining.toISOString().split("T")[0]
        : null,
      status: employeeForm.status,
    };


    // ✅ API call
    const response = await addEmployeeDetails(payload);
    console.log("handle app: ", response)

    // ✅ Optionally update local list (UI optimism)
    // setEmployees((prev) => [...prev, response]); // or payload if API doesn't return object

    // ✅ Reset form (important)
    onEmployeeAdd();
    onClose();
    setEmployeeForm({
      id: "",
      name: "",
      email: "",
      mobileNo: "",
      location: "",
      domain: "",
      jobTitle: "",
      gender: "",
      salary: "",
      dateOfJoining: null,
      status: "",
    });

    
  } catch (error) {
    console.error("Error while adding employee:", error);
  }
};

  return (
    <div className="drawer-overlay" onClick={onClose}>
      <aside className="drawer" onClick={(e) => e.stopPropagation()}>
        {/* HEADER */}
        <header className="drawer-header">
          <div className="header-left">
            {/* <div className="avatar" /> */}
            <h2>Add employee</h2>
          </div>
          <button className="close-btn" onClick={onClose}>
            ✕
          </button>
        </header>

        {/* STEPS */}
        <nav className="drawer-steps">
          {tabs.map((tab) => (
            <span
              key={tab.id}
              className={`step${activeTab === tab.id ? "active" : ""}`}
            >
              {tab.label}
            </span>
          ))}
        </nav>

        <main className="drawer-content">
          {activeTab === "basic" && (
            <EmployeeBasicInformationDrawer
              form={employeeForm}
              updateForm={updateEmployeeForm}
            />
          )}
          {activeTab === "employment" && (
            <EmployementDrawer
              form={employeeForm}
              updateForm={updateEmployeeForm}
            />
          )}
        </main>

        {/* FOOTER */}
        <footer className="drawer-footer">
          <button
            className="btn secondary"
            onClick={handlePrevious}
            disabled={isBasicTab}
          >
            Previous
          </button>
          <button
            className="btn primary"
            onClick={handleNext}
            disabled={isEmploymentTab}
          >
            Next
          </button>
          <button
            className="btn primary"
            onClick={handleAdd}
            disabled={isBasicTab}
          >  
            Add
          </button>
        </footer>
      </aside>
    </div>
  );
};
export default AddEmployeeDrawer;
