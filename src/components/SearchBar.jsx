import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Paper, IconButton, Tooltip } from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";
import VideoCallIcon from "@mui/icons-material/VideoCall";

const SearchBar = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const navigate = useNavigate();

  const onhandleSubmit = (e) => {
    e.preventDefault();

    if (searchTerm) {
      navigate(`/search/${searchTerm}`);
      setSearchTerm("");
    }
  };

  return (
    <div className="d-flex justify-content-between align-items-center">
      <div className="action-items-group me-3">
        <Tooltip
          title={
            <span style={{ fontSize: "14px", fontWeight: "bold" }}>
              Create a new video
            </span>
          }
          arrow
          placement="bottom"
          componentsProps={{
            tooltip: {
              sx: {
                backgroundColor: "#d32f2f",
                color: "#ffffff",
                fontSize: "12px",
                borderRadius: "4px",
                boxShadow: "0px 4px 10px rgba(0, 0, 0, 0.2)",
              },
            },
            arrow: {
              sx: {
                color: "#d32f2f",
              },
            },
          }}
        >
          <IconButton
            type="button"
            sx={{ p: "5px", color: "white" }}
            aria-label="create-video"
            onClick={() => navigate("/create-video")}
          >
            <VideoCallIcon sx={{ fontSize: 40 }} />
          </IconButton>
        </Tooltip>
      </div>
      <Paper
        component="form"
        onSubmit={onhandleSubmit}
        sx={{
          borderRadius: 20,
          border: "1px solid #e3e3e3",
          pl: 2,
          boxShadow: "none",
          mr: { sm: 5 },
        }}
      >
        <input
          className="search-bar"
          placeholder="Search..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
        <IconButton
          type="submit"
          sx={{ p: "10px", color: "red" }}
          aria-label="search"
        >
          <SearchIcon />
        </IconButton>
      </Paper>
    </div>
  );
};

export default SearchBar;
