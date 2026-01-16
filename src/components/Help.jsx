import { FaPhoneAlt, FaShieldAlt, FaAmbulance } from "react-icons/fa";
import { MdChildCare } from "react-icons/md";

function Help() {
  return (
    <div className="container">

      <h3 className="mb-4 text-center text-primary">
        Emergency Help Numbers
      </h3>

      <div className="row">

        <div className="col-md-4">
          <div className="card p-3 shadow text-center">
            <FaShieldAlt size={40} className="text-primary mb-2" />
            <h5>Police</h5>
            <p>Dial: <b>100</b></p>
          </div>
        </div>

        <div className="col-md-4">
          <div className="card p-3 shadow text-center">
            <FaPhoneAlt size={40} className="text-danger mb-2" />
            <h5>Women Helpline</h5>
            <p>Dial: <b>181</b></p>
          </div>
        </div>

        <div className="col-md-4">
          <div className="card p-3 shadow text-center">
            <FaAmbulance size={40} className="text-success mb-2" />
            <h5>Ambulance</h5>
            <p>Dial: <b>108</b></p>
          </div>
        </div>

        <div className="col-md-4 mt-3">
          <div className="card p-3 shadow text-center">
            <MdChildCare size={40} className="text-warning mb-2" />
            <h5>Child Helpline</h5>
            <p>Dial: <b>1098</b></p>
          </div>
        </div>

        <div className="col-md-4 mt-3">
          <div className="card p-3 shadow text-center">
            <FaShieldAlt size={40} className="text-dark mb-2" />
            <h5>Cyber Crime</h5>
            <p>Dial: <b>1930</b></p>
          </div>
        </div>

      </div>

    </div>
  );
}

export default Help;
