export const uploadVideo = async (videoFile) => {
  const formData = new FormData();
  formData.append('video', videoFile);

  const response = await fetch('/api/upload/video', {
    method: 'POST',
    body: formData,
  });

  if (!response.ok) {
    throw new Error('Failed to upload video');
  }

  return response.json();
};

export const uploadTranscript = async (transcriptFile) => {
  const formData = new FormData();
  formData.append('transcript', transcriptFile);

  const response = await fetch('/api/upload/transcript', {
    method: 'POST',
    body: formData,
  });

  if (!response.ok) {
    throw new Error('Failed to upload transcript');
  }

  return response.json();
};

export const selectVoice = async (voiceId) => {
  const response = await fetch(`/api/voice/${voiceId}`, {
    method: 'GET',
  });

  if (!response.ok) {
    throw new Error('Failed to fetch voice options');
  }

  return response.json();
};

export const setVideoQuality = async (quality) => {
  const response = await fetch('/api/quality', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ quality }),
  });

  if (!response.ok) {
    throw new Error('Failed to set video quality');
  }

  return response.json();
};