import { TextField, InputAdornment } from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";

function SearchBar({ search, setSearch }) {

  return (

    <TextField
      fullWidth
      variant="outlined"
      placeholder="Search jobs, companies, skills..."

      value={search}

      onChange={(e) =>
        setSearch(e.target.value)
      }

      InputProps={{
        startAdornment: (
          <InputAdornment position="start">
            <SearchIcon />
          </InputAdornment>
        ),
      }}

      sx={{
        backgroundColor: "white",
        borderRadius: "15px",

        "& .MuiOutlinedInput-root": {
          borderRadius: "15px",
        },
      }}
    />

  );
}

export default SearchBar;