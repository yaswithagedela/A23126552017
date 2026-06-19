export const getJobs = () => {
  return JSON.parse(
    localStorage.getItem("jobs")
  ) || [];
};

export const saveJobs = (jobs) => {
  localStorage.setItem(
    "jobs",
    JSON.stringify(jobs)
  );
};

export const getApplicants = () => {
  return JSON.parse(
    localStorage.getItem("applicants")
  ) || [];
};

export const saveApplicants = (
  applicants
) => {
  localStorage.setItem(
    "applicants",
    JSON.stringify(applicants)
  );
};

export const getSavedJobs = () => {
  return JSON.parse(
    localStorage.getItem("savedJobs")
  ) || [];
};

export const saveSavedJobs = (
  jobs
) => {
  localStorage.setItem(
    "savedJobs",
    JSON.stringify(jobs)
  );
};