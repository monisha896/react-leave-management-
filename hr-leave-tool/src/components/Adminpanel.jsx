import { useState } from "react";

function AdminPanel({ setRefresh }) {

  const [search, setSearch] = useState("");

  const leaves =
    JSON.parse(localStorage.getItem("leaves")) || [];

  const updateStatus = (id, status) => {

    const updated = leaves.map((leave)=>

      leave.id === id
      ? { ...leave, status }
      : leave

    );

    localStorage.setItem(
      "leaves",
      JSON.stringify(updated)
    );

    setRefresh(prev => !prev);
  };

  const filteredLeaves = leaves.filter(
    leave =>
      leave.employeeName
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  return (
    <div>

      <h3>Admin Panel</h3>

      <input
        className="form-control mb-3"
        placeholder="Filter Employee"
        onChange={(e)=>
          setSearch(e.target.value)
        }
      />

      {
        filteredLeaves.map((leave)=>(
          <div
            className="card p-2 mb-2"
            key={leave.id}
          >

            <p>
              <b>{leave.employeeName}</b>
            </p>

            <p>{leave.leaveType}</p>

            <p>Status: {leave.status}</p>

            <button
              className="btn btn-success me-2"
              onClick={()=>
                updateStatus(
                  leave.id,
                  "Approved"
                )
              }
            >
              Approve
            </button>

            <button
              className="btn btn-danger"
              onClick={()=>
                updateStatus(
                  leave.id,
                  "Rejected"
                )
              }
            >
              Reject
            </button>

          </div>
        ))
      }

    </div>
  );
}

export default AdminPanel;