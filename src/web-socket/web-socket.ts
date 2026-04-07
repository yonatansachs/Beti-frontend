// 1. Define the URL (trying /ws first as it's the most common default)
const WS_URL = 'ws://localhost:3002/ws'; 

function connectTelemetry() {
    const socket = new WebSocket(WS_URL);

    // Connection opened
    socket.onopen = () => {
        console.log('✅ Connected to Backend WebSocket');
    };

    // Listen for messages
    socket.onmessage = (event) => {
        try {
            const data = JSON.parse(event.data);

            // Based on your Swagger: look for the 'type' field
            if (data.type === 'WsTelemetryMessage') {
                console.log('📡 Telemetry Received:', data.payload);
            } else {
                console.log('ℹ️ Other message type received:', data.type);
            }
        } catch (error) {
            console.error('❌ Error parsing WebSocket message:', error);
        }
    };

    // Handle closure (useful if the emulator/backend restarts)
    socket.onclose = (e) => {
        console.log('🔌 WebSocket closed. Reconnecting in 3s...', e.reason);
        setTimeout(connectTelemetry, 3000); 
    };

    // Handle errors
    socket.onerror = (err) => {
        console.error('⚠️ WebSocket Error:', err);
        socket.close();
    };
}

// Start the connection
connectTelemetry();