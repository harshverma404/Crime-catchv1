import { useState, useEffect } from "react";
import { FaMapMarkerAlt, FaCalendarAlt, FaUserSecret } from "react-icons/fa";

function CrimeReport() {


  const [reports, setReports] = useState([]);

  const [title, setTitle] = useState("");
  const [desc, setDesc] = useState("");
  const [place, setPlace] = useState("");
  const [date, setDate] = useState("");
  const [userId, setUserId] = useState("");

  // Load from localStorage
  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("crimeReports"));
    if (saved) {
      setReports(saved);
    }
  }, []);

  // Save to localStorage
  useEffect(() => {
    localStorage.setItem("crimeReports", JSON.stringify(reports));
  }, [reports]);

  // Submit form
  function handleSubmit(e) {
    e.preventDefault();

    const newReport = {
      id: Date.now(),
      title,
      desc,
      place,
      date,
      userId
    };

    setReports([...reports, newReport]);

    // clear form
    setTitle("");
    setDesc("");
    setPlace("");
    setDate("");
    setUserId("");
  }

  // Delete report
  function deleteReport(id) {
    const filtered = reports.filter(r => r.id !== id);
    setReports(filtered);
  }

  function submitted()
  {
      alert("Thank you! Your report has been submitted successfully.")
  }

  return (
    <div className="container mt-4">

      <h3 className="text-center text-primary mb-3">
        🚨 Anonymous Crime Reporting
      </h3>

      <p className="text-center text-muted">
        Your identity will remain private
      </p>

      <form onSubmit={handleSubmit} className="card p-4 shadow">

        <input
          className="form-control mb-3"
          placeholder="Anonymous User ID (Eg: user123)"
          value={userId}
          onChange={(e) => setUserId(e.target.value)}
          required
        />

        <input
          className="form-control mb-3"
          placeholder="Crime Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
        />

        <textarea
          className="form-control mb-3"
          placeholder="Describe the crime..."
          value={desc}
          onChange={(e) => setDesc(e.target.value)}
          required
        ></textarea>

        <input
          type="date"
          className="form-control mb-3"
          value={date}
          onChange={(e) => setDate(e.target.value)}
          required
        />

        <input
          className="form-control mb-3"
          placeholder="Location"
          value={place}
          onChange={(e) => setPlace(e.target.value)}
          required
        />

        

        <button className="btn btn-primary w-100"
        onClick={submitted}>
          Submit Anonymously
        </button>

      </form>

      <hr />

      <h5 className="text-center">📋 Reported Crimes</h5>

      {reports.map(r => (
        <div key={r.id} className="card p-3 my-3 shadow-sm">

          <h6 className="text-danger">{r.title}</h6>

          <p>{r.desc}</p>

          <small className="text-muted d-block">
            <FaMapMarkerAlt /> {r.place}
          </small>

          <small className="text-muted d-block">
            <FaCalendarAlt /> {r.date}
          </small>

          <small className="text-muted d-block">
            <FaUserSecret /> {r.userId}
          </small>

          <button
            className="btn btn-sm btn-outline-danger mt-2"
            onClick={() => deleteReport(r.id)}
          >
            Delete
          </button>

        </div>
      ))}

    </div>
  );
}

export default CrimeReport;
