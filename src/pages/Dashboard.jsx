import Navbar from "../components/Navbar";

import {
  Work,
  Favorite,
  People
} from "@mui/icons-material";

function Dashboard() {

  const jobs =
    JSON.parse(
      localStorage.getItem("jobs")
    ) || [];

  const applicants =
    JSON.parse(
      localStorage.getItem("applicants")
    ) || [];

  const savedJobs =
    JSON.parse(
      localStorage.getItem("savedJobs")
    ) || [];

  return (
    <>
      <Navbar />

      <div className="page-container">

        <div className="hero">

          <h1>Dashboard</h1>

          <p>
            Track your job portal statistics
          </p>

        </div>

        <div className="dashboard-grid">

          <div
            className="dashboard-card"
            style={{
              background:
                "linear-gradient(135deg,#2563eb,#1d4ed8)",
              color: "white"
            }}
          >

            <Work
              sx={{
                fontSize: 50
              }}
            />

            <h2>Total Jobs</h2>

            <h1
              style={{
                color: "white"
              }}
            >
              {jobs.length}
            </h1>

          </div>

          <div
            className="dashboard-card"
            style={{
              background:
                "linear-gradient(135deg,#ec4899,#db2777)",
              color: "white"
            }}
          >

            <Favorite
              sx={{
                fontSize: 50
              }}
            />

            <h2>Saved Jobs</h2>

            <h1
              style={{
                color: "white"
              }}
            >
              {savedJobs.length}
            </h1>

          </div>

          <div
            className="dashboard-card"
            style={{
              background:
                "linear-gradient(135deg,#22c55e,#16a34a)",
              color: "white"
            }}
          >

            <People
              sx={{
                fontSize: 50
              }}
            />

            <h2>Applications</h2>

            <h1
              style={{
                color: "white"
              }}
            >
              {applicants.length}
            </h1>

          </div>

        </div>

        <br />

        <div
          style={{
            background: "white",
            padding: "25px",
            borderRadius: "20px",
            marginTop: "20px"
          }}
        >

          <h2
            style={{
              color: "#0f172a",
              marginBottom: "15px"
            }}
          >
            Recent Activity
          </h2>

          <ul
            style={{
              color: "#334155",
              lineHeight: "2"
            }}
          >
            <li>
              Total jobs available:
              {jobs.length}
            </li>

            <li>
              Jobs saved:
              {savedJobs.length}
            </li>

            <li>
              Applications submitted:
              {applicants.length}
            </li>
          </ul>

        </div>

      </div>
    </>
  );
}

export default Dashboard;