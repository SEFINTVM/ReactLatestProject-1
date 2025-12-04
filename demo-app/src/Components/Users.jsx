import { Link, Outlet } from "react-router-dom";

export default function Users() {
  return (
    <>
      <nav>
        <li><Link to="/users/1">User 1</Link></li>
        <li><Link to="/users/new">Add User</Link></li>
      </nav>

      <div>
        <h1>Users List</h1>
      </div>
      <Outlet />
    </>
  );
}
