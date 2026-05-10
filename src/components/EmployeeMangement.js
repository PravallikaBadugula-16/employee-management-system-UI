import React, { useState, useCallback, useEffect } from "react";
import "../css/EmployeeManagement.css";
import { searchEmployee } from "../APIs";
import { getEmployeeDetails } from "../APIs";
import AddEmployeeDrawer from "./AddEmployeeDrawer";
import ExpandedEmployeeDetails from "./ExpandedEmployeeDetails";

const EmployeeManagement = (props, ref) => {
  const [domain, setDomain] = useState("");
  const [searchText, setSearchText] = useState("");
  const [employees, setEmployees] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [expandedRowId, setExpandedRowId] = useState(null);

  const fetchEmployees = async () => {
    try {
      const response = await getEmployeeDetails();
      console.log("Employee Details Response: ", response);
      setEmployees(response);
    } catch (error) {
      console.error("Failed to fetch employee details:", error);
    }
  };

  useEffect(() => {
    fetchEmployees();
  }, []);

  const handleClear = () => {
    setDomain("");
    setSearchText("");
  };

  const handleSearch = useCallback(async () => {
    const payload = {
      domain,
      name: searchText,
    };
    console.log("Search Payload: ", payload);

    try {
      const response = await searchEmployee(payload);
      console.log("Search Response: ", response);

      if (response) {
        // setEmployees(Array.isArray(response) ? response : [response]);
        setEmployees(response);
      } else {
        setEmployees([]);
      }
    } catch (error) {
      console.error("Search failed:", error);
      setEmployees([]);
    }
  }, [domain, searchText]);

  return (
    <div className="employee-management">
      {/* 🔹 Search Section */}
      <div className="search-row">
        <select
          value={domain}
          onChange={(e) => setDomain(e.target.value)}
          className="domain-select"
        >
          <option value="">All Categories</option>
          <option value="Java">Java</option>
          <option value="Spring Boot">Spring Boot</option>
          <option value="Full Stack">Full Stack</option>
          <option value="Manual Testing">Manual Testing</option>
          <option value="Automation">Automation</option>
          <option value="DevOps">DevOps</option>
          <option value="Testing">Testing</option>
        </select>

        <input
          type="text"
          placeholder="Search by employee name..."
          value={searchText}
          onChange={(e) => setSearchText(e.target.value)}
          className="search-input"
        />
        <button className="search-btn" onClick={handleClear}>
          Clear fileds
        </button>
        <button className="search-btn" onClick={handleSearch}>
          Search
        </button>

        <button className="add-btn" onClick={() => setShowModal(true)}>
          + Add Employee
        </button>
      </div>

      {/* 🔹 Table Section */}
      <table className="employee-table">
        <thead>
          <tr>
            <th></th>
            <th>Name/Id</th>
            <th>Job Title</th>
            <th>Email</th>
            <th>MobileNo</th>
            <th>Domain</th>
            <th>Status</th>
          </tr>
        </thead>

        <tbody>
          {employees.length > 0 ? (
            employees.map((employee) => (
              <React.Fragment key={employee?.id}>
                <tr>
                  <td>
                    <button
                      onClick={() =>
                        setExpandedRowId(
                          expandedRowId === employee.id ? null : employee.id,
                        )
                      }
                    >
                      {expandedRowId === employee.id ? "▲" : "▼"}
                    </button>
                  </td>

                  <td>
                    {employee?.name}/{employee?.id}
                  </td>
                  <td>{employee?.jobTitle}</td>
                  <td>{employee?.email}</td>
                  <td>{employee?.mobileNo}</td>
                  <td>{employee?.domain}</td>
                  <td>{employee?.status}</td>
                </tr>

                {expandedRowId === employee.id && (
                  <tr>
                    <td colSpan="7">
                      <div className="expanded-row-wrapper">
                        <ExpandedEmployeeDetails
                          employee={employee}
                          onUpdated={fetchEmployees}
                          onDeleted={fetchEmployees}
                          onClose={() => setExpandedRowId(null)}
                        />
                      </div>
                    </td>
                  </tr>
                )}
              </React.Fragment>
            ))
          ) : (
            <tr>
              <td colSpan="6">No results found</td>
            </tr>
          )}
        </tbody>
      </table>
      <AddEmployeeDrawer
        showModal={showModal}
        onClose={() => setShowModal(false)}
        onEmployeeAdd={fetchEmployees}
      />
    </div>
  );
};

export default EmployeeManagement;
