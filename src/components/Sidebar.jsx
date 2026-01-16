import { NavLink } from "react-router-dom";
import { TbReportMedical } from "react-icons/tb";
import { MdHome } from "react-icons/md";import { FaHandsHelping } from "react-icons/fa";

function Sidebar() {

  const activeStyle = ({ isActive }) => ({
    backgroundColor: isActive ? "#164af5" : "#000000",
    color: "white"
  });

  return (
    <div
      className="bg-dark text-white p-3"
      style={{ width: "240px", height: "100vh" }}
    >
      <h5>Menu</h5>

      <NavLink
        to="/"
        className="btn w-100 my-2"
        style={activeStyle}
      >
        Home <MdHome />

      </NavLink>

      <NavLink
        to="/crime-report"
        className="btn w-100 my-2"
        style={activeStyle}
      >
        Report Crime <TbReportMedical />
      </NavLink>
      
      <NavLink
  to="/help"
  className="btn w-100 my-2"
  style={activeStyle}
>
  Help <FaHandsHelping />
</NavLink>
      

    </div>
  );
}

export default Sidebar;
