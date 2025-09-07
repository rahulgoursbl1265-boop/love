
'use client';

import { initializeApp } from 'firebase/app';
import { getStorage } from 'firebase/storage';

const firebaseConfig = {
  projectId: 'teal-cart',
  appId: '1:261203505400:web:caa69617c51c1390a54b0d',
  storageBucket: 'teal-cart.firebasestorage.app',
  apiKey: 'AIzaSyARvlPJmaRY3zHmXxZa_obbwXV-dVTc8Fk',
  authDomain: 'teal-cart.firebaseapp.com',
  measurementId: '',
  messagingSenderId: '261203505400',
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Get a reference to the storage service, setting a longer timeout for uploads
const storage = getStorage(app, {
  maxUploadRetryTime: 600000, // 10 minutes
  maxOperationRetryTime: 600000, // 10 minutes
});


export { app, storage };
