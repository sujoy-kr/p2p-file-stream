import axios from 'axios';

export const sendFile = async (file, targetIp, targetPort, onProgress) => {
  try {
    // If the React app is running on localhost, attempt to use localhost
    // for local port testing to avoid hairpinning issues on loopback IPs.
    const isLocalTest = window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1';
    
    // We construct the base URL. If we are testing locally, we'll try to hit the port directly via localhost.
    // Otherwise, we use the mDNS discovered IP address.
    const baseUrl = isLocalTest 
      ? `http://localhost:${targetPort}` 
      : `http://${targetIp}:${targetPort}`;

    // 1. Send Handshake directly to receiver
    const handshakeReq = await axios.post(`${baseUrl}/p2p/handshake`, {
      filename: file.name,
      size: file.size,
    });

    if (!handshakeReq.data.accepted) {
      return { success: false, message: 'Transfer rejected by peer.' };
    }

    // 2. Upload file directly to receiver
    const formData = new FormData();
    formData.append('file', file);

    await axios.post(`${baseUrl}/p2p/receive`, formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
      onUploadProgress: (progressEvent) => {
        if (onProgress && progressEvent.total) {
          const percentCompleted = Math.round((progressEvent.loaded * 100) / progressEvent.total);
          onProgress(percentCompleted, progressEvent.loaded, progressEvent.total);
        }
      }
    });

    return { success: true, message: 'Transfer complete!' };
  } catch (err) {
    console.error("Direct transfer error:", err);
    throw new Error('Transfer failed');
  }
};
