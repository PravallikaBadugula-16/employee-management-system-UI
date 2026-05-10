import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";

const EmployementDrawer = ({form, updateForm}) => {
  // const [employmentType, setEmploymentType] = useState("");
  // const [dateOfJoining, setDateOfJoining] = useState(new Date());
  // const [salary, setSalary] = useState("");

  return (
    <div>
      <label>
        Employment type
        <br></br>
        <select
          value={form.employmentType}
          onChange={(e) => updateForm("employmentType",e.target.value)}
          style={{padding:"10px"}}
        >
          <option value="">Select</option>
          <option value="fulltime">Full Time</option>
          <option value="intern">Intern</option>
          <option value="contract">Contractual</option>
        </select>
      </label>

      <label>
        Date of Joining
        <DatePicker
          // showIcon // Required to show the icon
          // showMonthYearPicker
          showFullMonthYearPicker
          // showWeekPicker
          selected={form.dateOfJoining}
          preventOpenOnFocus
          onChange={(date) => updateForm("dateOfJoining",date)}
          dateFormat="D/MM/yyyy" // Updated to match month/year picker
          toggleCalendarOnIconClick={true}
          // portalId="react-datepicker-portal" // Remove if you don't have the div in HTML
          popperPlacement="bottom-start"
        />
      </label>

      <label>
        Salary
        <input
          type="number"
          value={form.salary}
          onChange={(e) => updateForm("salary",e.target.value)}
        />
      </label>

    </div>
  );
};

export default EmployementDrawer;
