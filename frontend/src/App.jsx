import { useState, useEffect } from 'react';
import { socket } from './services/socket';
import SenderMode from './components/SenderMode';
import ReceiverMode from './components/ReceiverMode';
import IncomingModal from './components/IncomingModal';
import './index.css';

export default function App() {
    const [mode, setMode] = useState(null); // 'sender' or 'receiver'
    const [peers, setPeers] = useState([]);
    const [incomingRequest, setIncomingRequest] = useState(null);
    const [status, setStatus] = useState('Select a mode to begin');

    useEffect(() => {
        socket.on('peer_found', (peer) => {
            setPeers((prev) => {
                if (!prev.find((p) => p.ip === peer.ip)) return [...prev, peer];
                return prev;
            });
        });

        socket.on('incoming_request', (requestData) => {
            setIncomingRequest(requestData);
        });

        socket.on('transfer_complete', (data) => {
            setStatus(`Successfully received: ${data.filename}. Saved to Downloads!`);
        });

        return () => {
            socket.off('peer_found');
            socket.off('incoming_request');
            socket.off('transfer_complete');
        };
    }, []);

    const handleStartReceiver = () => {
        setMode('receiver');
        socket.emit('start_receiver', `Desktop-${Math.floor(Math.random() * 1000)}`);
        setStatus('Ready to receive files');
    };

    const handleStartSender = () => {
        setMode('sender');
        setPeers([]);
        socket.emit('start_sender');
        setStatus('Ready to send files');
    };

    const handleTransferResponse = (accepted) => {
        socket.emit('transfer_response', {
            fileId: incomingRequest.fileId,
            accepted,
        });
        setIncomingRequest(null);
        if (accepted) setStatus('Receiving file... Please wait');
        else setStatus('Transfer rejected.');
    };

    return (
        <div className="app-container">
            <h1>AirShare</h1>

            <div className="button-group">
                <button
                    className={mode === 'receiver' ? '' : 'outline'}
                    onClick={handleStartReceiver}
                >
                    Receive File
                </button>
                <button
                    className={mode === 'sender' ? '' : 'outline'}
                    onClick={handleStartSender}
                >
                    Send File
                </button>
            </div>

            <p className="status-text">
                {status}
            </p>

            {mode === 'sender' && <SenderMode peers={peers} setStatus={setStatus} />}
            {mode === 'receiver' && <ReceiverMode />}

            <IncomingModal 
                incomingRequest={incomingRequest} 
                onResponse={handleTransferResponse} 
            />
        </div>
    );
}
