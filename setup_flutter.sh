#!/bin/bash

# Check if Flutter is installed
if ! command -v flutter &> /dev/null; then
    echo "Flutter not found. Installing Flutter SDK..."
    # Download Flutter
    wget -q https://storage.googleapis.com/flutter_infra_release/releases/stable/linux/flutter_linux_3.24.0-stable.tar.xz
    # Extract
    tar xf flutter_linux_3.24.0-stable.tar.xz
    echo "Flutter installed."
else
    echo "Flutter is already installed."
fi

# Add Flutter to PATH
export PATH="$PATH:/workspaces/flutter/bin"

# Enable web support
flutter config --enable-web

# Navigate to project (assuming it's in /workspaces/abc/offline_learning_app)
cd /workspaces/abc/offline_learning_app

# Get dependencies
flutter pub get

# Run the app on web-server
echo "Starting Flutter web server on port 9000..."
flutter run -d web-server --web-port 9000 --web-hostname 0.0.0.0

# Note: The public URL will be displayed in the output above, e.g., https://<codespace-name>-9000.app.github.dev</content>
<parameter name="filePath">/workspaces/abc/setup_flutter.sh