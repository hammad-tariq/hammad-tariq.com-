#!/bin/bash

# Script to create placeholder project images
# This creates simple colored placeholder images for projects

cd "$(dirname "$0")/../assets/images"

# Colors for different projects (in hex)
declare -A colors=(
  ["mock-first"]="#FFD700"      # Gold
  ["zain"]="#0066CC"            # Blue
  ["telenor"]="#FF6600"         # Orange
  ["farm-to-home"]="#228B22"    # Green
  ["dukaantek"]="#8B4513"       # Brown
  ["easypaisa"]="#4169E1"       # Royal Blue
  ["korek"]="#1E90FF"           # Dodger Blue
  ["zand-bank"]="#000080"       # Navy
)

# Check if ImageMagick is available
if command -v convert &> /dev/null; then
  echo "Creating placeholder images with ImageMagick..."
  
  for project in "${!colors[@]}"; do
    convert -size 800x600 xc:"${colors[$project]}" \
            -gravity center \
            -pointsize 48 \
            -fill white \
            -annotate +0+0 "${project^^}" \
            "${project}.jpg"
    echo "✅ Created ${project}.jpg"
  done
  
  echo ""
  echo "✅ All placeholder images created!"
else
  echo "ImageMagick not found. Creating instructions..."
  echo ""
  echo "To create placeholder images, you can:"
  echo "1. Install ImageMagick: brew install imagemagick"
  echo "2. Or use an online tool to create colored placeholders"
  echo "3. Or add your actual project screenshots"
  echo ""
  echo "Required images:"
  for project in "${!colors[@]}"; do
    echo "  - ${project}.jpg (${colors[$project]})"
  done
fi

