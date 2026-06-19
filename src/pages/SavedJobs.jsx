import Navbar from "../components/Navbar";
import JobCard from "../components/JobCard";

function SavedJobs() {

  const savedJobs =
    JSON.parse(
      localStorage.getItem("savedJobs")
    ) || [];

  return (
    <>
      <Navbar />

      <div className="page-container">

        <div className="hero">

          <h1>Saved Jobs</h1>

          <p>
            Your favorite opportunities in one place
          </p>

        </div>

        {
          savedJobs.length === 0 ? (

            <div className="empty-state">

              <h1>❤️</h1>

              <h2>
                No Saved Jobs Yet
              </h2>

              <p>
                Save jobs from the Home page
                and they will appear here.
              </p>

            </div>

          ) : (

            savedJobs.map((job) => (

              <JobCard
                key={job.id}
                job={job}
              />

            ))

          )
        }

      </div>
    </>
  );
}

export default SavedJobs;