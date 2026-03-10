#!/bin/bash

# GitHub Pages deployment script
# This script builds and deploys the React app to GitHub Pages

# Exit on any error
set -e

# Check if we're on the main branch
if [ "$(git branch --show-current)" != "main" ]; then
    echo "Error: You must be on the main branch to deploy"
    exit 1
fi

# Check if the working directory is clean
if [ -n "$(git status --porcelain)" ]; then
    echo "Error: Working directory is not clean. Please commit your changes first."
    exit 1
fi

echo "Starting deployment to GitHub Pages..."

# Build the project (if using npm)
if [ -f "package.json" ]; then
    echo "Installing dependencies..."
    npm install
    
    echo "Building project..."
    npm run build
    
    # Copy the build files to the root directory
    echo "Copying build files..."
    cp -r build/* ./
    rm -rf build
fi

# Add all files and commit
echo "Adding files to git..."
git add .
git commit -m "Deploy to GitHub Pages"

# Push to GitHub
echo "Pushing to GitHub..."
git push origin main

echo "Deployment complete!"
echo "Your site should be available at: https://[your-username].github.io/[repository-name]/"
