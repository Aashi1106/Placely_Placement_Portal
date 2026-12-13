
import { initializeApp } from 'firebase/app';
import { getDatabase } from 'firebase/database';
import { getAuth } from 'firebase/auth';

const firebaseConfig = {
  apiKey: "AIzaSyC_O5gtYqKhSx3TO-4duYEQ66mW1eD8yAY",
  authDomain: "placely-59917.firebaseapp.com",
  databaseURL: "https://placely-59917-default-rtdb.firebaseio.com",
  projectId: "placely-59917",
  storageBucket: "placely-59917.firebasestorage.app",
  messagingSenderId: "105798541079",
  appId: "1:105798541079:web:66af18e11db5df79f72152"
};

const app = initializeApp(firebaseConfig);

const database = getDatabase(app);
const auth = getAuth(app);

export { database, auth };
