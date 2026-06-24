function LeaveHistory() {

  const leaves =
    JSON.parse(localStorage.getItem("leaves")) || [];

  return (
    <div>

      <h3>Leave History</h3>

      <table className="table table-bordered">

        <thead>

          <tr>
            <th>Employee</th>
            <th>Leave Type</th>
            <th>Status</th>
          </tr>

        </thead>

        <tbody>

          {
            leaves.map((leave) => (
              <tr key={leave.id}>
                <td>{leave.employeeName}</td>
                <td>{leave.leaveType}</td>
                <td>{leave.status}</td>
              </tr>
            ))
          }

        </tbody>

      </table>

    </div>
  );
}

export default LeaveHistory;