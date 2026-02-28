import { Link } from "react-router-dom";

export default function UserDashboard() {
  return (
    <div>
      <h2>User Dashboard</h2>
      <Link to="/user/complaints">My Complaints</Link>
      <br />
      <Link to="/user/new">Register Complaint</Link>
      <br />
      <Link to="/notices">Public Notices</Link>
    </div>
  );
}