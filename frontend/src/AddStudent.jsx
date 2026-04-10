import { useState } from "react";
import axios from "axios";

function AddStudent({ refresh }) {

  const [data, setData] = useState({
    name: "",
    email: "",
    course: ""
  });

  const handleChange = (e) => {
    setData({ ...data, [e.target.name]: e.target.value });
  };

  const addStudent = () => {
    axios.post("http://localhost:8080/students", data)
      .then(() => {
        setData({ name: "", email: "", course: "" });
        refresh();
      });
  };

  return (
    <div>
      <h2>Add Student</h2>

      <input name="name" placeholder="Name" value={data.name} onChange={handleChange}/>
      <input name="email" placeholder="Email" value={data.email} onChange={handleChange}/>
      <input name="course" placeholder="Course" value={data.course} onChange={handleChange}/>

      <button onClick={addStudent}>Add</button>
    </div>
  );
}

export default AddStudent;