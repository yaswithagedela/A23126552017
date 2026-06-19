import {
  FormControl,
  Select,
  MenuItem,
  InputLabel
} from "@mui/material";

import LocationOnIcon from "@mui/icons-material/LocationOn";

function Filter({ location, setLocation }) {

  return (

    <FormControl fullWidth>

      <InputLabel>
        Location
      </InputLabel>

      <Select
        value={location}
        label="Location"

        onChange={(e) =>
          setLocation(e.target.value)
        }

        sx={{
          backgroundColor: "white",
          borderRadius: "15px"
        }}
      >

        <MenuItem value="All">
          🌍 All Locations
        </MenuItem>

        <MenuItem value="Hyderabad">
          📍 Hyderabad
        </MenuItem>

        <MenuItem value="Bangalore">
          📍 Bangalore
        </MenuItem>

        <MenuItem value="Chennai">
          📍 Chennai
        </MenuItem>

        <MenuItem value="Pune">
          📍 Pune
        </MenuItem>

      </Select>

    </FormControl>

  );
}

export default Filter;