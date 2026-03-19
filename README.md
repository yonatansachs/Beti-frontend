# Frontend Application

This application serves as a control interface for the emulator. It provides the ability to send commands, receive telemetry data, and monitor the emulator's current state.

🏗 Architecture
The system follows a decoupled Client-Server architecture to ensure the frontend can be developed and tested independently of the physical CNC hardware.

Frontend (The Client): An application built with React and TypeScript. It uses Vite for optimized building and a Proxy configuration to communicate with the API.

Backend (The Emulator): A containerized CNC API (beti-emulator-cnc-api) that simulates real-world hardware responses and exposes a Swagger/OpenAPI interface for testing.

📋 Requirements
Before starting, ensure your environment meets these specifications (as defined in package.json):

Node.js: ^20.0.0 (LTS)

Package Manager: npm ^10.0.0

Docker: Required to run the emulator backend.

Browser: Any modern evergreen browser (Chrome, Firefox, Edge).

🚦 Running Order
To ensure the frontend can successfully handshake with the API, follow this boot sequence:

Start the Backend: The emulator must be active first so the Vite proxy has a target.

Verify API: Check the Swagger docs to ensure the emulator is healthy.

Start the Frontend: Launch the Vite development server.

🚀 Execution Instructions

1. Backend Setup (Docker)
   Run the CNC emulator using Docker. This will expose the API on port 3002.

Bash
docker run -d -p 3002:3002 beti-emulator-cnc-api
link :http://localhost:3002/api-docs

2. Frontend Setup
   Navigate to the root directory and install dependencies.

Bash

# Install packages

npm i

# Start development server

npm run dev
The application will be available at http://localhost:5173.
