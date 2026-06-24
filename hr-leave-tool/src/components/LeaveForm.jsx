import { useState } from "react";

function LeaveForm({ setRefresh }) {

  const [employeeId, setEmployeeId] = useState("");
  const [employeeName, setEmployeeName] = useState("");
  const [leaveType, setLeaveType] = useState("");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [reason, setReason] = useState("");

  const handleSubmit = () => {

    if (
      !employeeId ||
      !employeeName ||
      !leaveType ||
      !startDate ||
      !endDate ||
      !reason
    ) {
      alert("Fill all fields");
      return;
    }

    const leave = {
      id: Date.now(),
      employeeId,
      employeeName,
      leaveType,
      startDate,
      endDate,
      reason,
      status: "Pending"
    };

    const data =
      JSON.parse(localStorage.getItem("leaves")) || [];

    data.push(leave);

    localStorage.setItem(
      "leaves",
      JSON.stringify(data)
    );

    alert("Leave Applied Successfully");

    setEmployeeId("");
    setEmployeeName("");
    setLeaveType("");
    setStartDate("");
    setEndDate("");
    setReason("");

    setRefresh(prev => !prev);
  };

  return (
    <div className="card p-3">

      <h3>Apply Leave</h3>

      <input
        className="form-control mb-2"
        placeholder="Employee ID"
        value={employeeId}
        onChange={(e) => setEmployeeId(e.target.value)}
      />

      <input
        className="form-control mb-2"
        placeholder="Employee Name"
        value={employeeName}
        onChange={(e) => setEmployeeName(e.target.value)}
      />

      <select
        className="form-control mb-2"
        value={leaveType}
        onChange={(e) => setLeaveType(e.target.value)}
      >
        <option value="">Select Leave Type</option>
        <option>Casual Leave</option>
        <option>Sick Leave</option>
        <option>Annual Leave</option>
      </select>

      <input
        type="date"
        className="form-control mb-2"
        value={startDate}
        onChange={(e) => setStartDate(e.target.value)}
      />

      <input
        type="date"
        className="form-control mb-2"
        value={endDate}
        onChange={(e) => setEndDate(e.target.value)}
      />

      <textarea
        className="form-control mb-2"
        placeholder="Reason"
        value={reason}
        onChange={(e) => setReason(e.target.value)}
      />

      <button
        className="btn btn-primary"
        onClick={handleSubmit}
      >
        Apply Leave
      </button>

    </div>
  );
}

export default LeaveForm;