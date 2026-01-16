import { Link } from "react-router-dom";
import { GiHandcuffs } from "react-icons/gi";
import { FcAbout } from "react-icons/fc";
import { MdAccountCircle } from "react-icons/md";


function Topbar() {

  function handleLogoClick() {
    alert("Welcome to Crime Catch 🚔");
  }

  return (
    <nav className="navbar navbar-dark bg-dark px-4 d-flex">

     
      <span 
        className="navbar-brand d-flex align-items-center logo"
        onClick={handleLogoClick}
        style={{cursor:"pointer"}}
      >
        <h4>Crime Catch</h4> 
        <GiHandcuffs 
          color="white" 
          size={30}
          className="ms-2 handcuff-icon"
        />
      </span>

      
      <div className="ms-auto">

        <Link className="btn btn-outline-light me-2" to="/auth">
          Create Account <MdAccountCircle />

        </Link>

        <Link className="btn btn-outline-light me-2" to="/about">
          About <FcAbout />
        </Link>

      </div>


    </nav>
  
  );
}

export default Topbar;
