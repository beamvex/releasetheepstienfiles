#!/bin/bash

# Exit on error
set -e

# Check if bucket name is provided
if [ -z "$1" ]; then
  echo "Usage: $0 <s3-bucket-name>"
  exit 1
fi

BUCKET_NAME=$1

# Build the React app
echo "Building React app..."
cd ..
npm run build

# Upload to S3
echo "Uploading to S3 bucket: $BUCKET_NAME"
export AWS_PROFILE=512752756525_AdministratorAccess
aws s3 sync ./dist/ s3://$BUCKET_NAME/ --delete

echo "Deployment complete!"
echo "Your site will be available via CloudFront in a few minutes."
