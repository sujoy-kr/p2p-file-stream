export default function IncomingModal({ incomingRequest, onResponse }) {
    if (!incomingRequest) return null;

    const sizeInMB = (incomingRequest.size / 1024 / 1024).toFixed(2);

    return (
        <div className="modal-overlay">
            <div className="modal-content">
                <h3>Incoming File!</h3>
                
                <div className="file-details">
                    <p style={{ fontWeight: 'bold', wordBreak: 'break-all', marginBottom: '8px' }}>
                        {incomingRequest.filename}
                    </p>
                    <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>
                        Size: {sizeInMB} MB
                    </p>
                </div>

                <div className="modal-buttons">
                    <button
                        className="btn-accept"
                        onClick={() => onResponse(true)}
                    >
                        Accept
                    </button>
                    <button 
                        className="btn-reject"
                        onClick={() => onResponse(false)}
                    >
                        Reject
                    </button>
                </div>
            </div>
        </div>
    );
}
