#!/bin/bash

set -e

DEVICE_NAME="$1"

if [ -z "$DEVICE_NAME" ]; then
  echo "ERROR: Missing device name argument." >&2
  echo "Usage: npm run cap:run:ios:device -- \"Device Name\"" >&2
  echo "" >&2
  echo "First, list available devices with: npm run cap:list:ios" >&2
  exit 1
fi

echo "[run-ios-device] Building and running on device: $DEVICE_NAME"

TARGET_ID=$(npx cap run ios --list | awk -v name="$DEVICE_NAME" '
  BEGIN { FS="  +" }
  NR>2 {
    if ($1 == name) {
      print $NF
      exit
    }
  }
')

if [ -z "$TARGET_ID" ]; then
  echo "ERROR: Could not resolve device ID for \"$DEVICE_NAME\"." >&2
  echo "Run: npm run cap:list:ios" >&2
  exit 1
fi

# Build
echo "[run-ios-device] Building web assets..."
npm run build

# Run on device (cap run ios already handles sync automatically)
echo "[run-ios-device] Running on device: $DEVICE_NAME ($TARGET_ID)"
npx cap run ios --target "$TARGET_ID"
