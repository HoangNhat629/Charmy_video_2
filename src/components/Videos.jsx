import React from "react";
import { Stack, Box } from "@mui/material";

import { ChannelCard, VideoCard } from "./";
import { DotLoading } from "./Loading";

const Videos = ({ videos, direction }) => {
  if (!videos?.length)
    return (
      <Box
        minHeight="60vh"
        width="100%"
        display="flex"
        justifyContent="center"
        alignItems="center"
      >
        <DotLoading />
      </Box>
    );

  return (
    <Stack
      direction={direction || "row"}
      flexWrap="wrap"
      justifyContent="center"
      alignItems="start"
      gap={4}
    >
      {videos.map((item, idx) => (
        <Box key={idx}>
          {item.id.videoId && <VideoCard video={item} />}
          {item.id.channelId && <ChannelCard channelDetail={item} />}
        </Box>
      ))}
    </Stack>
  );
};

export default Videos;
