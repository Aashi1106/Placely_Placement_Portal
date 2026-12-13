import { createContext, useContext, useState } from 'react';

// shares the logged in user with all components
const AuthContext = createContext(null);

const USERS_STORAGE_KEY = 'placely_users';
const CURRENT_USER_KEY = 'placely_current_user';

function readStorage(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

// details kept for the logged in user (password is left out)
function getSessionUser(account) {
  return {
    id: account.id,
    name: account.name,
    email: account.email,
    college: account.college,
    targetCompany: account.targetCompany
  };
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => readStorage(CURRENT_USER_KEY, null));

  // keep state and localStorage in sync
  const saveCurrentUser = (userData) => {
    setUser(userData);
    if (userData) {
      localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(userData));
    } else {
      localStorage.removeItem(CURRENT_USER_KEY);
    }
  };

  const signup = ({ name, email, college, password, targetCompany = 'tcs' }) => {
    const cleanEmail = email.trim().toLowerCase();
    const users = readStorage(USERS_STORAGE_KEY, []);

    const alreadyExists = users.some((u) => u.email === cleanEmail);
    if (alreadyExists) {
      return {
        ok: false,
        message: 'An account with this email already exists. Please login.'
      };
    }

    const newUser = {
      id: Date.now().toString(),
      name: name.trim(),
      email: cleanEmail,
      college: college.trim(),
      password,
      targetCompany
    };

    localStorage.setItem(USERS_STORAGE_KEY, JSON.stringify([...users, newUser]));

    saveCurrentUser(getSessionUser(newUser));
    return { ok: true };
  };

  const login = ({ email, password }) => {
    const cleanEmail = email.trim().toLowerCase();
    const users = readStorage(USERS_STORAGE_KEY, []);

    const matchedUser = users.find(
      (u) => u.email === cleanEmail && u.password === password
    );

    if (!matchedUser) {
      return {
        ok: false,
        message: 'Invalid email or password. Please check or create a new account.'
      };
    }

    saveCurrentUser({
      ...getSessionUser(matchedUser),
      targetCompany: matchedUser.targetCompany || 'tcs'
    });
    return { ok: true };
  };

  // demo account for quick testing
  const loginDemo = () => {
    const demoUser = {
      id: 'demo-student',
      name: 'Ananya Sharma',
      email: 'student@placely.in',
      college: '2nd Year B.Tech CSE',
      targetCompany: 'tcs'
    };
    saveCurrentUser(demoUser);
    return { ok: true };
  };

  const updateTargetCompany = (companyId) => {
    if (!user) return;

    const updatedSession = { ...user, targetCompany: companyId };
    saveCurrentUser(updatedSession);

    // also update the saved account
    const users = readStorage(USERS_STORAGE_KEY, []);
    const updatedUsers = users.map((u) =>
      u.email === user.email ? { ...u, targetCompany: companyId } : u
    );
    localStorage.setItem(USERS_STORAGE_KEY, JSON.stringify(updatedUsers));
  };

  const logout = () => {
    saveCurrentUser(null);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isLoggedIn: Boolean(user),
        signup,
        login,
        loginDemo,
        logout,
        updateTargetCompany
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used inside AuthProvider');
  }
  return context;
}
