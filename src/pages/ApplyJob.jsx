import { useState } from "react";

import Navbar from "../components/Navbar";

import {
  TextField,
  Button,
  Paper,
  Typography
} from "@mui/material";

function ApplyJob() {

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [skills, setSkills] = useState("");
  const [resume, setResume] = useState("");

  const handleApply = () => {

    if (
      !name ||
      !email ||
      !phone ||
      !skills ||
      !resume
    ) {
      alert("Please fill all fields");
      return;
    }

    const applicant = {
      id: Date.now(),
      name,
      email,
      phone,
      skills,
      resume
    };

    const applicants =
      JSON.parse(
        localStorage.getItem("applicants")
      ) || [];

    applicants.push(applicant);

    localStorage.setItem(
      "applicants",
      JSON.stringify(applicants)
    );

    alert(
      "Application Submitted Successfully 🎉"
    );

    setName("");
    setEmail("");
    setPhone("");
    setSkills("");
    setResume("");
  };

  return (
    <>
      <Navbar />

      <div className="page-container">

        <Paper
          elevation={5}
          sx={{
            maxWidth: "700px",
            margin: "auto",
            padding: "30px",
            borderRadius: "20px"
          }}
        >

          <Typography
            variant="h4"
            textAlign="center"
            gutterBottom
          >
            Apply For Job
          </Typography>

          <TextField
            fullWidth
            label="Full Name"
            value={name}
            onChange={(e) =>
              setName(e.target.value)
            }
            sx={{ mb: 2 }}
          />

          <TextField
            fullWidth
            label="Email Address"
            value={email}
            onChange={(e) =>
              setEmail(e.target.value)
            }
            sx={{ mb: 2 }}
          />

          <TextField
            fullWidth
            label="Phone Number"
            value={phone}
            onChange={(e) =>
              setPhone(e.target.value)
            }
            sx={{ mb: 2 }}
          />

          <TextField
            fullWidth
            label="Skills"
            placeholder="React, Java, Spring Boot..."
            value={skills}
            onChange={(e) =>
              setSkills(e.target.value)
            }
            sx={{ mb: 2 }}
          />

          <TextField
            fullWidth
            label="Resume Link"
            placeholder="Google Drive Resume Link"
            value={resume}
            onChange={(e) =>
              setResume(e.target.value)
            }
            sx={{ mb: 3 }}
          />

          <Button
            fullWidth
            variant="contained"
            size="large"
            onClick={handleApply}
            sx={{
              background:
                "linear-gradient(90deg,#2563eb,#7c3aed)"
            }}
          >
            Submit Application
          </Button>

        </Paper>

      </div>
    </>
  );
}

export default ApplyJob;