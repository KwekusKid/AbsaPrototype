import { createContext, useContext, useState, useEffect } from 'react';

export const UserContext = createContext(null);
export const useUser = () => useContext(UserContext);

export const userKey = (key) => {
  const email = localStorage.getItem('userEmail') || 'guest';
  return `user_${email}_${key}`;
};

export const UserProvider = ({ children }) => {

  const [username, setUsernameState] = useState(
    () => localStorage.getItem('username') || ''
  );

  const [financialProfile, setFinancialProfileState] = useState(() => {
    try {
      const email = localStorage.getItem('userEmail') || 'guest';
      const key = `user_${email}_financialProfile`;
      return JSON.parse(localStorage.getItem(key) || 'null');
    } catch {
      return null;
    }
  });

  // Track whether this session is a brand new user
  // home.jsx reads and clears this to decide whether to show the hero
  const [isNewUser, setIsNewUser] = useState(false);

  useEffect(() => {
    if (username) {
      localStorage.setItem('username', username);
    } else {
      localStorage.removeItem('username');
    }
  }, [username]);

  useEffect(() => {
    if (financialProfile && (localStorage.getItem('userEmail') || localStorage.getItem('username'))) {
      localStorage.setItem(userKey('financialProfile'), JSON.stringify(financialProfile));
      localStorage.setItem('financialProfile', JSON.stringify(financialProfile));
    }
  }, [financialProfile]);

  const setUsername = (name) => setUsernameState(name);

  // login — called at the end of financialProfile onboarding
  // Sets isNewUser = true if this account has never had a profile saved
  const login = (name) => {
    setUsernameState(name);
    try {
      const email = localStorage.getItem('userEmail') || 'guest';
      const savedProfile = JSON.parse(localStorage.getItem(`user_${email}_financialProfile`) || 'null');
      setFinancialProfileState(savedProfile);

      // If no saved profile exists this is a brand new account
      // home.jsx will read this flag once then call clearNewUser()
      if (!savedProfile) {
        setIsNewUser(true);
      }
    } catch {
      setFinancialProfileState(null);
    }
  };

  // Called by home.jsx immediately after reading the flag
  // so it never triggers again for subsequent visits
  const clearNewUser = () => setIsNewUser(false);

  const setFinancialProfile = (profileData) => {
    setFinancialProfileState(profileData);
  };

  const logout = () => {
    setUsernameState('');
    setFinancialProfileState(null);
    setIsNewUser(false);
    localStorage.removeItem('username');
    localStorage.removeItem('financialProfile');
  };

  const value = {
    username,
    setUsername,
    login,
    financialProfile,
    setFinancialProfile,
    logout,
    userKey,
    isNewUser,
    clearNewUser,
  };

  return (
    <UserContext.Provider value={value}>
      {children}
    </UserContext.Provider>
  );
};