#!/bin/bash

# Firebase Deployment Script
# This script builds and deploys the portfolio to Firebase Hosting

set -e

echo "🚀 Starting Firebase deployment..."

# Build for Firebase
echo "📦 Building for Firebase..."
npm run build:firebase

# Check if Firebase project is set
if grep -q "your-firebase-project-id" .firebaserc; then
  echo ""
  echo "⚠️  Please set your Firebase project ID first!"
  echo "   Edit .firebaserc and replace 'your-firebase-project-id' with your actual project ID"
  echo "   Or run: firebase use YOUR-PROJECT-ID"
  exit 1
fi

# Deploy to Firebase
echo ""
echo "🔥 Deploying to Firebase Hosting..."
firebase deploy --only hosting

echo ""
echo "✅ Deployment complete!"
echo "🌐 Your portfolio is now live on Firebase!"






