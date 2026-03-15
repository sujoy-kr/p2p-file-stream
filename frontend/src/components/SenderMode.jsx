import { useState, useRef } from 'react';
import { sendFile } from '../services/api';

export default function SenderMode({ peers, setStatus }) {
    const fileInputRef = useRef(null);
    const [sendingTo, setSendingTo] = useState(null);
    const [uploadProgress, setUploadProgress] = useState(0);

    const handleSendFile = async (peer) => {
        const file = fileInputRef.current?.files[0];
        if (!file) return alert('Please select a file first.');

        setSendingTo(peer.ip);
        setStatus(`Sending request to ${peer.name}...`);
        setUploadProgress(0);

        try {
            const result = await sendFile(file, peer.ip, peer.port, (percent) => {
                setStatus(`Uploading to ${peer.name}... ${percent}%`);
                setUploadProgress(percent);
            });
            setStatus(result.message);
        } catch (err) {
            setStatus('Failed to connect to peer.');
        } finally {
            setSendingTo(null);
            setTimeout(() => setUploadProgress(0), 3000); // Clear progress after a bit
        }
    };

    return (
        <div className="card">
            <h3>Select a File</h3>
            <div className="file-input-wrapper">
                <input type='file' ref={fileInputRef} />
            </div>

            <h3>Available Receivers</h3>
            {peers.length === 0 ? (
                <p style={{ color: 'var(--text-muted)' }}>
                    <span className="loader" style={{ borderColor: 'rgba(59, 130, 246, 0.3)', borderTopColor: 'var(--primary)' }}></span>
                    Scanning for devices on network...
                </p>
            ) : (
                <ul className="peer-list">
                    {peers.map((peer, idx) => (
                        <li key={idx} className="peer-item">
                            <div className="peer-info">
                                <span className="peer-name">{peer.name}</span>
                                <span className="peer-ip">{peer.ip}:{peer.port}</span>
                            </div>
                            <button
                                onClick={() => handleSendFile(peer)}
                                disabled={sendingTo === peer.ip}
                            >
                                {sendingTo === peer.ip ? 'Sending...' : 'Send Here'}
                            </button>
                        </li>
                    ))}
                </ul>
            )}

            {uploadProgress > 0 && uploadProgress < 100 && (
                <div className="progress-container">
                    <div className="progress-bar">
                        <div 
                            className="progress-fill" 
                            style={{ width: `${uploadProgress}%` }}
                        ></div>
                    </div>
                </div>
            )}
        </div>
    );
}
