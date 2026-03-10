import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import StudentRegistrationForm from './components/StudentRegistrationForm';
import StudentList from './components/StudentList';
import StudentDetail from './components/StudentDetail';
import './App.css';

function App() {
  return (
    <Router>
      <div className="App">
        <nav className="navbar">
          <h1>Student Registration System</h1>
          <div className="nav-links">
            <Link to="/">Register</Link>
            <Link to="/students">Student List</Link>
          </div>
        </nav>
        
        <main className="main-content">
          <Routes>
            <Route path="/" element={<StudentRegistrationForm />} />
            <Route path="/students" element={<StudentList />} />
            <Route path="/student/:id" element={<StudentDetail />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;
