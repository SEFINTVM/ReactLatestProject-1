import { Link, Route, Routes } from "react-router-dom";
import Home from "./Components/Home";
import About from "./Components/About";
import Contact from "./Components/Contact";
import Users from "./Components/Users";
import UserId from "./Components/UserId";
import NewUser from "./Components/NewUser";

export default function RouterMain() {
  return (
    <>
      <nav>
        <li><Link to="/">Home</Link></li>
        <li><Link to="/about">About</Link></li>
        <li><Link to="/contact">Contact</Link></li>
        <li><Link to="/users">Users</Link></li>
      </nav>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />

        <Route path="/users" element={<Users />}>
          {/* <Route index element={<Users />} /> */}
          <Route path=":id" element={<UserId />} />
          <Route path="new" element={<NewUser />} />
        </Route>
      </Routes>
    </>
  );
}
