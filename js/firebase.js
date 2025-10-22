const firebaseConfig = {
    apiKey: "AIzaSyC7eqgoDR_g-6K90MzLXewFl0ZZhZ09MkI",
    authDomain: "mi-red-social-1253f.firebaseapp.com",
    projectId: "mi-red-social-1253f",
    storageBucket: "mi-red-social-1253f.firebasestorage.app",
    messagingSenderId: "599310648107",
    appId: "1:599310648107:web:5cac646e214b90aac2fb6e"
};

//inicialización de Firebase
const firebaseApp = firebase.initializeApp(firebaseConfig);

//referencias a autenticación y firestore
const auth = firebaseApp.auth();
const db = firebaseApp.firestore();

console.log("Auth:" , auth);
console.log("DB:", db);