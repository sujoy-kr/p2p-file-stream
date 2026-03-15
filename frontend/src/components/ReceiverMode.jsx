export default function ReceiverMode() {
    return (
        <div className="card" style={{ textAlign: 'center', padding: '40px 20px' }}>
            <div style={{ marginBottom: '20px' }}>
                <span className="loader" style={{ width: '40px', height: '40px', borderWidth: '4px' }}></span>
            </div>
            <h3>Listening for files...</h3>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', lineHeight: '1.5' }}>
                Your device is now discoverable on the local network.<br/>
                Wait for a sender to initiate a transfer. Files will automatically be saved to your Downloads folder.
            </p>
        </div>
    );
}
