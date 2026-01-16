# Pathshala – Role-Based Learning Platform

## Overview
Pathshala is a role-based educational platform designed to improve engagement and learning outcomes through interactive storytelling and art.  
The platform provides secure, role-specific dashboards for Students, Teachers, and Parents.

## Problem Statement
Traditional education platforms often lack:
- Personalization
- Parental visibility
- Engagement in learning materials

Pathshala solves these issues by offering:
- Interactive lessons for students
- Teacher-managed content uploads
- Real-time progress insights for parents

## Solution
- Students: Access lessons, complete quizzes, track learning progress.
- Teachers: Upload lessons, manage assignments and quizzes, view class progress.
- Parents: View child activity, academic progress, and reports.

## Technologies Used
- **Firebase Studio** – UI + logic design
- **Firebase Authentication** – Role-based secure login
- **Cloud Firestore** – Data storage and real-time updates
- **Firebase Cloud Storage** – Media storage (PDFs, audio)
- **Firebase Security Rules** – Role-based access control
- **Firebase Hosting** – Web deployment

## Roles & Features
| Role    | Features                                                                 |
|---------|-------------------------------------------------------------------------|
| Student | Access lessons, quizzes, storytelling, track progress                  |
| Teacher | Upload lessons, manage assignments/quizzes, view student stats          |
| Parent  | Monitor child progress, view reports and insights                        |

## Development Approach
- Fully developed in **Firebase Studio**
- Role-based dashboards with multilingual support
- Lazy loading and offline caching for performance
- Audio backup for all learning content
- Secure Firebase rules for safe data access

## Repository Purpose
This repository documents the Pathshala project architecture, configuration, and application flow.  
It is intended for:
- Hackathon submission
- Open reference for team members
- Deployment and future enhancements

## Folder Structure

```
pathshala/
├── public/                          # Static files for Firebase Hosting
│   ├── index.html                   # Main HTML file
│   ├── manifest.json                # PWA manifest
│   ├── images/                      # Icons and assets
│   │   ├── icons/                   # App icons
│   │   └── placeholders/            # Placeholder images
│   └── scripts/                     # Client-side JavaScript
│       ├── firebase-config.js       # Firebase configuration
│       ├── auth.js                  # Authentication logic
│       ├── firestore.js             # Firestore operations
│       ├── storage.js               # Cloud Storage operations
│       └── main.js                  # Main app logic
├── functions/                       # Firebase Cloud Functions (if needed)
│   └── index.js                     # Function definitions
├── firestore.rules                  # Firestore security rules
├── storage.rules                    # Cloud Storage security rules
├── firebase.json                    # Firebase project configuration
├── .firebaserc                      # Firebase project settings
├── README.md                        # Project documentation
└── .gitignore                       # Git ignore file
```

## Setup Instructions

1. **Clone the repository**:
   ```
   git clone https://github.com/purvasatav/abc.git
   cd abc
   ```

2. **Install Firebase CLI**:
   ```
   npm install -g firebase-tools
   ```

3. **Login to Firebase**:
   ```
   firebase login
   ```

4. **Initialize Firebase project** (if not done):
   ```
   firebase init
   ```

5. **Deploy to Firebase Hosting**:
   ```
   firebase deploy
   ```

## Usage

- Access the platform at the deployed URL.
- Register/Login with appropriate roles.
- Use role-specific features as described.

## Contributing

- Fork the repository
- Create a feature branch
- Submit a pull request

## License

This project is licensed under the MIT License.