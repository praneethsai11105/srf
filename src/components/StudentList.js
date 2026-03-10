import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

const StudentList = () => {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterCourse, setFilterCourse] = useState('all');

  useEffect(() => {
    // Load students from localStorage
    const loadStudents = () => {
      const savedStudents = localStorage.getItem('students');
      if (savedStudents) {
        setStudents(JSON.parse(savedStudents));
      }
      setLoading(false);
    };

    loadStudents();
  }, []);

  // Filter students based on search term and course
  const filteredStudents = students.filter(student => {
    const matchesSearch = 
      student.firstName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      student.lastName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      student.email.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesCourse = filterCourse === 'all' || student.course === filterCourse;
    
    return matchesSearch && matchesCourse;
  });

  // Get unique courses for filter dropdown
  const uniqueCourses = ['all', ...new Set(students.map(student => student.course).filter(Boolean))];

  if (loading) {
    return <div className="loading">Loading students...</div>;
  }

  return (
    <div>
      <h2>Student List</h2>
      
      {students.length === 0 ? (
        <div className="no-students">
          <p>No students registered yet.</p>
          <Link to="/" className="btn">Register First Student</Link>
        </div>
      ) : (
        <>
          {/* Search and Filter Controls */}
          <div className="controls">
            <div className="search-box">
              <input
                type="text"
                placeholder="Search by name or email..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="form-control"
              />
            </div>
            
            <div className="filter-box">
              <select
                value={filterCourse}
                onChange={(e) => setFilterCourse(e.target.value)}
                className="form-control"
              >
                {uniqueCourses.map(course => (
                  <option key={course} value={course}>
                    {course === 'all' ? 'All Courses' : course}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Student Count */}
          <div className="student-count">
            <p>Showing {filteredStudents.length} of {students.length} students</p>
          </div>

          {/* Student List with Keys */}
          <div className="student-list">
            {filteredStudents.length === 0 ? (
              <p>No students match your search criteria.</p>
            ) : (
              filteredStudents.map((student) => (
                <div key={student.id} className="student-card">
                  <h3>{student.firstName} {student.lastName}</h3>
                  <p><strong>Email:</strong> {student.email}</p>
                  <p><strong>Phone:</strong> {student.phone}</p>
                  <p><strong>Age:</strong> {student.age}</p>
                  <p><strong>Course:</strong> {student.course}</p>
                  <p><strong>Registration Date:</strong> {student.registrationDate}</p>
                  <Link to={`/student/${student.id}`} className="btn">
                    View Details
                  </Link>
                </div>
              ))
            )}
          </div>
        </>
      )}
    </div>
  );
};

export default StudentList;
