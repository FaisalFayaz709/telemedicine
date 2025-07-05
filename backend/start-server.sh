#!/bin/bash

# Kill any existing Node.js processes
echo "Cleaning up existing processes..."
pkill -f node

# Wait a moment for processes to clean up
sleep 2

# Start MongoDB if not running
if ! pgrep -x "mongod" > /dev/null; then
    echo "Starting MongoDB..."
    mongod --dbpath ~/data/db &
    sleep 2
fi

# Start the server
echo "Starting server..."
node server.js 