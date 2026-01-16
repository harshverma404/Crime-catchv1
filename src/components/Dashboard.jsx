import { Link } from "react-router-dom";
import myAudio from "../audio/crime_catch_voice.mp3";

function Dashboard() {
  return (
    <>
      <iframe
        className="iframe"
        src="https://my.spline.design/nexbotrobotcharacterconcept-1FUgBiNrUoBlO5qW8aCCdr22/"
      ></iframe>
  

      <footer
        className="py-3 my-4 f-1 container-11 p-4 rounded"
        style={{
          background: "linear-gradient(to right, #0d6efd, #110d17)",
          color: "white",
        }}
      >
      
        <div className="col-md-6">
          <h1 className="fw-bold">Crime Catch</h1>
          <p className="mt-3">
            A trusted anonymous crime reporting platform. Speak up safely. Make
            your city safer.
          </p>
          <Link className="btn btn-light fw-bold" to="/crime-report">
            🚨 Report Crime Now
          </Link>
        </div>

        <div className="box-2">

          <h6>Hit play to get welcomed 😄</h6>
          <audio class="audio-player" src={myAudio} controls />
          
        </div>
      </footer>
    </>
  );
}

export default Dashboard;
