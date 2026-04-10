import { useState } from "react";
import AddStudent from "./AddStudent";
import StudentList from "./StudentList";

function App() {

  const [refresh, setRefresh] = useState(false);

  const reload = () => {
    setRefresh(!refresh);
  };

  return (
    <div>
      <AddStudent refresh={reload} />
      <StudentList refreshFlag={refresh} />
    </div>
  );
}

export default App;