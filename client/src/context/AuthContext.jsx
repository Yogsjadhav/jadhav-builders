// import { createContext, useContext, useState, useEffect } from 'react'
// import api from '../services/api'

// const AuthContext = createContext()

// export const AuthProvider = ({ children }) => {
//   const [user, setUser] = useState(null)
//   const [loading, setLoading] = useState(true)
//   const [token, setToken] = useState(localStorage.getItem('jb_token'))

//   useEffect(() => {
//     if (token) {
//       api.defaults.headers.common['Authorization'] = `Bearer ${token}`
//       fetchUser()
//     } else {
//       setLoading(false)
//     }
//   }, [token])

//   const fetchUser = async () => {
//     try {
//       const { data } = await api.get('/auth/me')
//       setUser(data.user)
//     } catch {
//       logout()
//     } finally {
//       setLoading(false)
//     }
//   }

//   // const login = async (email, password) => {
//   //   const { data } = await api.post('/auth/login', { email, password })
//   //   localStorage.setItem('jb_token', data.token)
//   //   api.defaults.headers.common['Authorization'] = `Bearer ${data.token}`
//   //   setToken(data.token)
//   //   setUser(data.user)
//   //   return data
//   // }
//   // Inside your authController.js (Login Route handler)
// const login = async (req, res) => {
//   const { email, password } = req.body;

//   // 1. Find user and explicitly select password if it's hidden by default in schema
//   const user = await User.findOne({ email }).select('+password'); 
//   if (!user) {
//     return res.status(401).json({ message: 'Invalid credentials' });
//   }

//   // 2. Correctly compare plain text password from frontend with DB hash
//   const isMatch = await bcrypt.compare(password, user.password);
//   if (!isMatch) {
//     return res.status(401).json({ message: 'Invalid credentials' });
//   }

//   // 3. Generate token and return data...
// };

//   const logout = () => {
//     localStorage.removeItem('jb_token')
//     delete api.defaults.headers.common['Authorization']
//     setToken(null)
//     setUser(null)
//   }

//   return (
//     <AuthContext.Provider value={{ user, loading, token, login, logout, setUser }}>
//       {children}
//     </AuthContext.Provider>
//   )
// }

// export const useAuth = () => useContext(AuthContext)

import { createContext, useContext, useEffect, useState } from 'react';
import api from '../services/api';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(
    localStorage.getItem('jb_token')
  );
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (token) {
      api.defaults.headers.common[
        'Authorization'
      ] = `Bearer ${token}`;

      fetchUser();
    } else {
      setLoading(false);
    }
  }, [token]);

  const fetchUser = async () => {
    try {
      const { data } = await api.get('/auth/me');

      setUser(data.user);
    } catch (error) {
      logout();
    } finally {
      setLoading(false);
    }
  };

  const login = async (email, password) => {
    const { data } = await api.post('/auth/login', {
      email,
      password,
    });

    localStorage.setItem('jb_token', data.token);

    api.defaults.headers.common[
      'Authorization'
    ] = `Bearer ${data.token}`;

    setToken(data.token);
    setUser(data.user);

    return data;
  };

  const logout = () => {
    localStorage.removeItem('jb_token');

    delete api.defaults.headers.common.Authorization;

    setUser(null);
    setToken(null);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        token,
        login,
        logout,
        setUser,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
