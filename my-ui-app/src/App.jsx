import React, { useState } from "react";
import InputField from "./components/InputField";
import DataTable from "./components/DataTable";

const App = () => {
  const [inputVal, setInputVal] = useState("");
  const [selectedUsers, setSelectedUsers] = useState([]);

  const users = [
    { id: 1, name: "Alice", age: 25 },
    { id: 2, name: "Bob", age: 30 },
    { id: 3, name: "Charlie", age: 28 },
  ];

  const columns = [
    { key: "name", title: "Name", dataIndex: "name", sortable: true },
    { key: "age", title: "Age", dataIndex: "age", sortable: true },
  ];

  return (
    <div className="p-6 space-y-8">
      <h1 className="text-2xl font-bold">UI Components</h1>

      {/* InputField */}
      <div>
        <h2 className="text-xl font-semibold mb-2">InputField</h2>
        <InputField
          label="Name"
          placeholder="Enter your name"
          value={inputVal}
          onChange={(e) => setInputVal(e.target.value)}
          helperText="This is helper text"
          errorMessage="Too long!"
          invalid={inputVal.length > 10}
          variant="outlined"
          size="md"
          clearable
          type="text"
        />
      </div>

      {/* DataTable */}
      <div>
        <h2 className="text-xl font-semibold mb-2">DataTable</h2>
        <DataTable
          data={users}
          columns={columns}
          selectable
          onRowSelect={setSelectedUsers}
        />
        <p className="mt-2 text-sm">
          Selected Users: {selectedUsers.map((u) => u.name).join(", ")}
        </p>
      </div>
    </div>
  );
};

export default App;
