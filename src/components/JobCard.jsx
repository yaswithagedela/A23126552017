import { Link } from "react-router-dom";

import {
  Card,
  CardContent,
  Typography,
  Button,
  Stack,
  Chip
} from "@mui/material";

import {
  LocationOn,
  Delete,
  Favorite,
  Visibility
} from "@mui/icons-material";


function JobCard({ job, refresh }) {


  const saveJob = () => {

    const savedJobs =
      JSON.parse(
        localStorage.getItem("savedJobs")
      ) || [];


    const alreadySaved =
      savedJobs.find(
        (item) => item.id === job.id
      );


    if(!alreadySaved){

      savedJobs.push(job);

      localStorage.setItem(
        "savedJobs",
        JSON.stringify(savedJobs)
      );

      alert("Job Saved ❤️");

    }
    else{

      alert("Already Saved");

    }

  };


  const deleteJob = () => {


    const confirmDelete =
      window.confirm(
        "Delete this job?"
      );


    if(!confirmDelete)
      return;


    const jobs =
      JSON.parse(
        localStorage.getItem("jobs")
      ) || [];


    const updatedJobs =
      jobs.filter(
        (item)=>
          item.id !== job.id
      );


    localStorage.setItem(
      "jobs",
      JSON.stringify(updatedJobs)
    );


    alert(
      "Job Deleted Successfully"
    );


    if(refresh){
      refresh();
    }

    else{
      window.location.reload();
    }

  };



  return (

    <Card
      elevation={5}
      sx={{
        borderRadius:"20px",
        mb:3,
        padding:"10px",
        transition:"0.3s",

        "&:hover":{
          transform:"scale(1.02)"
        }

      }}
    >


      <CardContent>


        <Typography
          variant="h5"
          fontWeight="bold"
        >
          {job.title}
        </Typography>



        <Typography
          color="primary"
          sx={{mt:1}}
        >
          {job.company}
        </Typography>



        <Typography
          sx={{
            display:"flex",
            alignItems:"center",
            mt:1
          }}
        >

          <LocationOn />

          {job.location}

        </Typography>



        <Chip
          label={job.salary}
          sx={{
            mt:2
          }}
        />



        <Typography
          sx={{
            mt:2
          }}
        >
          {job.description}
        </Typography>



        <Stack
          direction="row"
          spacing={2}
          sx={{
            mt:3
          }}
        >


          <Button
            component={Link}
            to={`/details/${job.id}`}
            variant="contained"
            startIcon={<Visibility />}
          >

            View

          </Button>




          <Button
            variant="outlined"
            onClick={saveJob}
            startIcon={<Favorite />}
          >

            Save

          </Button>




          <Button
            variant="contained"
            color="error"
            onClick={deleteJob}
            startIcon={<Delete />}
          >

            Delete

          </Button>


        </Stack>


      </CardContent>


    </Card>

  );

}


export default JobCard;