#!/bin/bash

# Start Frontend Only (for Spring Boot backend)
# This script starts only the Vite development server

echo "Starting Vision Next Learning Frontend..."
echo "Make sure your Spring Boot backend is running!"
echo ""
echo "Configure your backend URL in .env file:"
echo "VITE_API_URL=http://localhost:8080"
echo ""

cd client && vite --host 0.0.0.0 --port 5000
