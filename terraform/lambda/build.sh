#!/bin/bash

# Build script for email-forwarder Lambda function

# Ensure we're in the right directory
cd "$(dirname "$0")"

# Install dependencies
echo "Installing dependencies..."
npm install

# Create the deployment package
echo "Creating deployment package..."
zip -r email-forwarder.zip . -x "*.git*" "*.zip" "build.sh"

echo "Deployment package created: email-forwarder.zip"
echo "You can now run terraform apply to deploy the Lambda function."
