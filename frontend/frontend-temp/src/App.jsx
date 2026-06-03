import { useEffect, useState } from "react";
import axios from "axios";

function App() {

  const [employees, setEmployees] = useState([]);
  const [name, setName] = useState("");
  const [department, setDepartment] = useState("");

  const API_URL = "http://127.0.0.1:8000";

  useEffect(() => {
    loadEmployees();
  }, []);

  const loadEmployees = async () => {
    const response = await axios.get(
      `${API_URL}/employees`
    );

    setEmployees(response.data);
  };

  const addEmployee = async () => {

    await axios.post(
      `${API_URL}/employees`,
      {},
      {
        params: {
          name: name,
          department: department
        }
      }
    );

    setName("");
    setDepartment("");

    loadEmployees();
  };

  const deleteEmployee = async (id) => {

    await axios.delete(
      `${API_URL}/employees/${id}`
    );

    loadEmployees();
  };

  return (
    <div style={{ padding: "20px" }}>

      <h1>Employee Management</h1>

      <input
        type="text"
        placeholder="Employee Name"
        value={name}
        onChange={(e) =>
          setName(e.target.value)
        }
      />

      <br /><br />

      <input
        type="text"
        placeholder="Department"
        value={department}
        onChange={(e) =>
          setDepartment(e.target.value)
        }
      />

      <br /><br />

      <button onClick={addEmployee}>
        Add Employee
      </button>

      <hr />

      <h2>Employee List</h2>

      {employees.map((emp) => (

        <div key={emp.id}>

          <p>
            <b>ID:</b> {emp.id}
          </p>

          <p>
            <b>Name:</b> {emp.name}
          </p>

          <p>
            <b>Department:</b> {emp.department}
          </p>

          <button
            onClick={() =>
              deleteEmployee(emp.id)
            }
          >
            Delete
          </button>

          <hr />

        </div>

      ))}

    </div>
  );
}

export default App;