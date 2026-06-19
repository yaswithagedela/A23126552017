import { useParams, Link } from "react-router-dom";

import Navbar from "../components/Navbar";

import jobs from "../data/jobs";

import {
  Paper,
  Typography,
  Button,
  Chip,
  Stack
} from "@mui/material";

import {
  Business,
  LocationOn,
  CurrencyRupee
} from "@mui/icons-material";

function JobDetails() {

  const { id } = useParams();

  const job = jobs.find(
    (item) => item.id === Number(id)
  );

  if (!job) {

    return (
      <>
        <Navbar />

        <div className="empty-state">
          <h2>Job Not Found</h2>
        </div>
      </>
    );
  }

  return (
    <>
      <Navbar />

      <div className="page-container">

        <Paper
          elevation={5}
          sx={{
            padding: "30px",
            borderRadius: "20px"
          }}
        >

          <Typography
            variant="h4"
            fontWeight="bold"
            gutterBottom
          >
            {job.title}
          </Typography>

          <Typography
            sx={{
              display: "flex",
              alignItems: "center",
              mb: 2
            }}
          >
            <Business sx={{ mr: 1 }} />
            {job.company}
          </Typography>

          <Typography
            sx={{
              display: "flex",
              alignItems: "center",
              mb: 2
            }}
          >
            <LocationOn sx={{ mr: 1 }} />
            {job.location}
          </Typography>

          <Typography
            sx={{
              display: "flex",
              alignItems: "center",
              mb: 3,
              color: "green",
              fontWeight: "bold"
            }}
          >
            <CurrencyRupee sx={{ mr: 1 }} />
            {job.salary}
          </Typography>

          <Stack
            direction="row"
            spacing={1}
            sx={{ mb: 3 }}
          >
            <Chip label="React" />
            <Chip label="JavaScript" />
            <Chip label="API" />
          </Stack>

          <Typography
            variant="h6"
            gutterBottom
          >
            Job Description
          </Typography>

          <Typography
            paragraph
          >
            {job.description}
          </Typography>

          <Typography
            paragraph
          >
            We are looking for talented
            developers who are passionate
            about building modern web
            applications and solving
            real-world problems.
          </Typography>

          <Button
            component={Link}
            to={`/apply/${job.id}`}
            variant="contained"
            size="large"
          >
            Apply Now
          </Button>

        </Paper>

      </div>
    </>
  );
}

export default JobDetails;