// Import Firebase modules
import { initializeApp } from 'https://www.gstatic.com/firebasejs/9.22.0/firebase-app.js';
import { getAuth, onAuthStateChanged, GoogleAuthProvider, signInWithPopup, signOut } from 'https://www.gstatic.com/firebasejs/9.22.0/firebase-auth.js';
import { getFirestore, collection, addDoc, onSnapshot, query, orderBy, limit, serverTimestamp, enableIndexedDbPersistence } from 'https://www.gstatic.com/firebasejs/9.22.0/firebase-firestore.js';
import { getStorage, ref, uploadBytesResumable, getDownloadURL } from 'https://www.gstatic.com/firebasejs/9.22.0/firebase-storage.js';

// Import config
import { getFirebaseConfig } from './firebase-config.js';

const firebaseConfig = getFirebaseConfig();
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);
const storage = getStorage(app);

// Enable offline persistence
enableIndexedDbPersistence(db).catch((err) => {
  if (err.code == 'failed-precondition') {
    console.log('Multiple tabs open, persistence can only be enabled in one tab at a time.');
  } else if (err.code == 'unimplemented') {
    console.log('The current browser does not support all of the features required to enable persistence');
  }
});

// Auth elements
const signInBtn = document.getElementById('sign-in');
const signOutBtn = document.getElementById('sign-out');
const userPic = document.getElementById('user-pic');
const userName = document.getElementById('user-name');

// Auth provider
const provider = new GoogleAuthProvider();

// Sign in
signInBtn.addEventListener('click', () => {
  signInWithPopup(auth, provider);
});

// Sign out
signOutBtn.addEventListener('click', () => {
  signOut(auth);
});

// Auth state listener
onAuthStateChanged(auth, (user) => {
  if (user) {
    // User is signed in
    signInBtn.setAttribute('hidden', 'true');
    signOutBtn.removeAttribute('hidden');
    userPic.removeAttribute('hidden');
    userPic.style.backgroundImage = `url(${user.photoURL})`;
    userName.removeAttribute('hidden');
    userName.textContent = user.displayName;
    loadMessages();
  } else {
    // User is signed out
    signInBtn.removeAttribute('hidden');
    signOutBtn.setAttribute('hidden', 'true');
    userPic.setAttribute('hidden', 'true');
    userName.setAttribute('hidden', 'true');
    unloadMessages();
  }
});

// Messages
const messagesRef = collection(db, 'messages');
const messageForm = document.getElementById('message-form');
const messageInput = document.getElementById('message');
const submitBtn = document.getElementById('submit');
const messagesDiv = document.getElementById('messages');

let unsubscribe;

// Load messages
function loadMessages() {
  const q = query(messagesRef, orderBy('timestamp', 'desc'), limit(12));
  unsubscribe = onSnapshot(q, (snapshot) => {
    snapshot.docChanges().forEach((change) => {
      if (change.type === 'added') {
        displayMessage(change.doc.id, change.doc.data());
      }
    });
  });
}

// Unload messages
function unloadMessages() {
  if (unsubscribe) {
    unsubscribe();
  }
  messagesDiv.innerHTML = '';
}

// Send message
messageForm.addEventListener('submit', (e) => {
  e.preventDefault();
  if (messageInput.value && auth.currentUser) {
    addDoc(messagesRef, {
      name: auth.currentUser.displayName,
      text: messageInput.value,
      profilePicUrl: auth.currentUser.photoURL,
      timestamp: serverTimestamp()
    });
    messageInput.value = '';
  }
});

// Display message
function displayMessage(id, data) {
  const div = document.createElement('div');
  div.className = 'message-container visible';
  div.innerHTML = `
    <div class="pic" style="background-image: url(${data.profilePicUrl || 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAiIGhlaWdodD0iNDAiIHZpZXdCb3g9IjAgMCA0MCA0MCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPGNpcmNsZSBjeD0iMjAiIGN5PSIyMCIgcj0iMjAiIGZpbGw9IiM5OTk5OTkiLz4KPHBhdGggZD0iTTIwIDIwQzIyLjIwOTEgMjAgMjQgMTcuOTA5MSAyNCAxNUMyNCAxMi4wOTA5IDIyLjIwOTEgMTAgMjAgMTBDMTcuNzkwOSAxMCAxNiAxMi4wOTA5IDE2IDE1QzE2IDE3LjkwOTEgMTcuNzkwOSAyMCAyMCAyMFoiIGZpbGw9IiNGRkYiLz4KPHBhdGggZD0iTTMwIDI4QzMwIDI0LjY4NjMgMjYuNDI3MSAyMiAyMiAyMkgxOEMxMy41NzI5IDIyIDEwIDI0LjY4NjMgMTAgMjhWMzBIMzBWMjhaIiBmaWxsPSIjRkZGRkYiLz4KPHN2Zz4='});"></div>
    <div class="message">
      <div class="name">${data.name}</div>
      <div class="text">${data.text}</div>
      ${data.imageUrl ? `<img src="${data.imageUrl}" />` : ''}
    </div>
    <div class="spacing"></div>
  `;
  messagesDiv.appendChild(div);
  messagesDiv.scrollTop = messagesDiv.scrollHeight;
}

// Image upload
const imageForm = document.getElementById('image-form');
const mediaCapture = document.getElementById('mediaCapture');
const submitImageBtn = document.getElementById('submitImage');

imageForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const file = mediaCapture.files[0];
  if (file && auth.currentUser) {
    const storageRef = ref(storage, `chat/${Date.now()}_${file.name}`);
    const uploadTask = uploadBytesResumable(storageRef, file);
    uploadTask.on('state_changed', null, (error) => {
      console.error('Upload failed:', error);
    }, () => {
      getDownloadURL(uploadTask.snapshot.ref).then((downloadURL) => {
        addDoc(messagesRef, {
          name: auth.currentUser.displayName,
          imageUrl: downloadURL,
          profilePicUrl: auth.currentUser.photoURL,
          timestamp: serverTimestamp()
        });
      });
    });
  }
});

// Snackbar
const snackbar = document.getElementById('must-signin-snackbar');

function showSnackbar(text) {
  const data = {
    message: text,
    timeout: 2000
  };
  snackbar.MaterialSnackbar.showSnackbar(data);
}

// Prevent sending without sign in
submitBtn.addEventListener('click', () => {
  if (!auth.currentUser) {
    showSnackbar('You must sign-in first');
  }
});

submitImageBtn.addEventListener('click', () => {
  if (!auth.currentUser) {
    showSnackbar('You must sign-in first');
  }
});