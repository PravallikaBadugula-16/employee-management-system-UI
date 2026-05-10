const EmployeeBasicInformationDrawer = ({ form, updateForm }) => {
  return (
    <>
      <label>
        Employee name
        <input
          placeholder="John Doe Pandey"
          value={form.name}
          onChange={(e) => updateForm("name", e.target.value)}
        />
      </label>

      <label>
        Job title
        <input
          placeholder="Product Designer"
          value={form.jobTitle}
          onChange={(e) => updateForm("jobTitle", e.target.value)}
        />
      </label>

      <div className="row">
        <label>
          Email address
          <input
            placeholder="abc@example.com"
            value={form.email}
            onChange={(e) => updateForm("email", e.target.value)}
          />
        </label>

        <label>
          MobileNo
          <input
            placeholder="+123 456 789"
            value={form.mobileNo}
            onChange={(e) => updateForm("mobileNo", e.target.value)}
          />
        </label>
      </div>

      <div style={{ display: "flex", gap: "20px", alignItems: "flex-start" }}>
        {/* Gender */}
        <div>
          <span>Gender</span> <br />
          <select
            value={form.gender}
            onChange={(e) => updateForm("gender", e.target.value)}
            style={{ padding: "8px", width: "180px" }}
          >
            <option value="">Select</option>
            <option value="male">Male</option>
            <option value="female">Female</option>
            <option value="other">Other</option>
            <option value="preferNotToSay">Prefer not to say</option>
          </select>
        </div>

        {/* Domain */}
        <div>
          <span>Domain</span> <br />
          <select
            value={form.domain}
            onChange={(e) => updateForm("domain", e.target.value)}
            style={{ padding: "8px", width: "180px" }}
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
        </div>
      </div>
      <br/>

      <div>
        <label>
          Location
          <input
            placeholder="1-23, suryapet"
            value={form.location}
            onChange={(e) => updateForm("location", e.target.value)}
          />
        </label>
      </div>
    </>
  );
};

export default EmployeeBasicInformationDrawer;
