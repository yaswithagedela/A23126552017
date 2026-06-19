import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import { TextField, Button, Paper } from "@mui/material";

function AddJob() {

  const navigate = useNavigate();

  const [title, setTitle] = useState("");
  const [company, setCompany] = useState("");
  const [location, setLocation] = useState("");
  const [salary, setSalary] = useState("");
  const [description, setDescription] = useState("");

  const handleSubmit = () => {

    if (
      !title ||
      !company ||
      !location ||
      !salary ||
      !description
    ) {
      alert("Please fill all fields");
      return;
    }

    const newJob = {
      id: Date.now(),
      title,
      company,
      location,
      salary,
      description
    };

    const existingJobs =
      JSON.parse(
        localStorage.getItem("jobs")
      ) || [];

    existingJobs.push(newJob);

    localStorage.setItem(
      "jobs",
      JSON.stringify(existingJobs)
    );

    alert("Job Added Successfully");

    navigate("/");
  };

  return (
    <>
      <Navbar />

      <Paper
        elevation={3}
        sx={{
          width: "70%",
          margin: "30px auto",
          padding: "25px",
          borderRadius: "15px"
        }}
      >
        <h2>Add New Job</h2>

        <TextField
          fullWidth
          label="Job Title"
          value={title}
          onChange={(e) =>
            setTitle(e.target.value)
          }
        />

        <br /><br />

        <TextField
          fullWidth
          label="Company Name"
          value={company}
          onChange={(e) =>
            setCompany(e.target.value)
          }
        />

        <br /><br />

        <TextField
          fullWidth
          label="Location"
          value={location}
          onChange={(e) =>
            setLocation(e.target.value)
          }
        />

        <br /><br />

        <TextField
          fullWidth
          label="Salary"
          value={salary}
          onChange={(e) =>
            setSalary(e.target.value)
          }
        />

        <br /><br />

        <TextField
          fullWidth
          multiline
          rows={4}
          label="Job Description"
          value={description}
          onChange={(e) =>
            setDescription(e.target.value)
          }
        />

        <br /><br />

        <Button
          variant="contained"
          onClick={handleSubmit}
        >
          Post Job
        </Button>

      </Paper>
    </>
  );
}

export default AddJob;