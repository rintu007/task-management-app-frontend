// src/App.js
import React, { useState, useEffect } from 'react';
import { Route, Switch } from 'react-router-dom';
import Login from './components/Login';
import AdminDashboard from './components/AdminDashboard';
import ManagerDashboard from './components/ManagerDashboard';
import MemberDashboard from './components/MemberDashboard';
import axios from 'axios';

const App = () => {
  const [authToken, setAuthToken] = useState(localStorage.getItem('authToken'));
  const [userRole, setUserRole] = useState('');

  useEffect(() => {
    if (authToken) {
      axios
        .get('http://localhost:5000/api/verify', {
          headers: { Authorization: `Bearer ${authToken}` },
        })
        .then((response) => {
          setUserRole(response.data.role);
        })
        .catch((error) => {
          console.error(error);
          setAuthToken(null);
          setUserRole('');
        });
    }
  }, [authToken]);

  return (
    <div>
      <Switch>
        <Route exact path="/login" component={Login} />
        <Route
          path="/admin"
          render={() => (userRole === 'Admin' ? <AdminDashboard /> : <Login />)}
        />
        <Route
          path="/manager"
          render={() => (userRole === 'Manager' ? <ManagerDashboard /> : <Login />)}
        />
        <Route
          path="/member"
          render={() => (userRole === 'Member' ? <MemberDashboard /> : <Login />)}
        />
      </Switch>
    </div>
  );
};

export default App;
