import { useState, useEffect } from "react";

import Navbar from "../components/Navbar";
import JobCard from "../components/JobCard";
import SearchBar from "../components/SearchBar";
import Filter from "../components/Filter";

import jobsData from "../data/jobs";


function Home() {


  const [jobs, setJobs] = useState([]);

  const [search, setSearch] = useState("");

  const [location, setLocation] = useState("All");



  // Load Jobs Function

  const loadJobs = () => {


    const existingJobs =
      JSON.parse(
        localStorage.getItem("jobs")
      );


    if(!existingJobs){


      localStorage.setItem(
        "jobs",
        JSON.stringify(jobsData)
      );


      setJobs(jobsData);


    }else{


      setJobs(existingJobs);


    }

  };



  useEffect(()=>{

    loadJobs();

  },[]);




  const filteredJobs =
    jobs.filter((job)=>{


      const matchesSearch =
        job.title
        .toLowerCase()
        .includes(
          search.toLowerCase()
        );



      const matchesLocation =
        location === "All"
        ? true
        : job.location === location;



      return (
        matchesSearch &&
        matchesLocation
      );


    });




  return (

    <>


      <Navbar />


      <div className="page-container">



        {/* Hero */}

        <div className="hero">


          <h1>
            JOBHUB AI
          </h1>


          <p>
            Find. Save. Apply. Grow.
          </p>


        </div>





        {/* Search */}

        <div className="search-section">


          <SearchBar

            search={search}

            setSearch={setSearch}

          />



          <br />



          <Filter

            location={location}

            setLocation={setLocation}

          />


        </div>






        {/* Jobs */}


        {

          filteredJobs.length === 0 ? (


            <div className="empty-state">


              <h2>
                No Jobs Found
              </h2>


              <p>
                Try searching another keyword
              </p>


            </div>



          ) : (


            filteredJobs.map((job)=>(


              <JobCard

                key={job.id}

                job={job}

                refresh={loadJobs}

              />


            ))


          )

        }



      </div>


    </>

  );

}


export default Home;