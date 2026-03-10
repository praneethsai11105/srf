import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';

const StudentDetail = () => {
  const { id } = useParams();
  const [student, setStudent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [editMode, setEditMode] = useState(false);
  const [editedStudent, setEditedStudent] = useState(null);

  useEffect(() => {
    const loadStudent = () => {
      try {
        const savedStudents = localStorage.getItem('students');
        if (savedStudents) {
          const students = JSON.parse(savedStudents);
          const foundStudent = students.find(s => s.id === id);
          
          if (foundStudent) {
            setStudent(foundStudent);
            setEditedStudent(foundStudent);
          } else {
            setError('Student not found');
          }
        } else {
          setError('No students found');
        }
      } catch (err) {
        setError('Error loading student data');
      } finally {
        setLoading(false);
      }
    };

    loadStudent();
  }, [id]);

  const handleEdit = () => {
    setEditMode(true);
    setEditedStudent(student);
  };

  const handleCancel = () => {
    setEditMode(false);
    setEditedStudent(student);
  };

  const handleSave = () => {
    try {
      const savedStudents = localStorage.getItem('students');
      if (savedStudents) {
        const students = JSON.parse(savedStudents);
        const updatedStudents = students.map(s => 
          s.id === id ? editedStudent : s
        );
        
        localStorage.setItem('students', JSON.stringify(updatedStudents));
        setStudent(editedStudent);
        setEditMode(false);
      }
    } catch (err) {
      setError('Error saving student data');
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setEditedStudent(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleDelete = () => {
    if (window.confirm('Are you sure you want to delete this student?')) {
      try {
        const savedStudents = localStorage.getItem('students');
        if (savedStudents) {
          const students = JSON.parse(savedStudents);
          const updatedStudents = students.filter(s => s.id !== id);
          
          localStorage.setItem('students', JSON.stringify(updatedStudents));
          // Redirect to student list after deletion
          window.location.href = '/students';
        }
      } catch (err) {
        setError('Error deleting student');
      }
    }
  };

  if (loading) {
    return <div className="loading">Loading student details...</div>;
  }

  if (error) {
    return (
      <div className="error-container">
        <div className="error-message">{error}</div>
        <Link to="/students" className="btn">Back to Student List</Link>
      </div>
    );
  }

  if (!student) {
    return (
      <div className="error-container">
        <div className="error-message">Student not found</div>
        <Link to="/students" className="btn">Back to Student List</Link>
      </div>
    );
  }

  return (
    <div className="student-detail">
      <h2>Student Details</h2>
      
      {/* Conditional Rendering: Edit Mode vs View Mode */}
      {editMode ? (
        // Edit Mode Form
        <div className="edit-form">
          <div className="form-group">
            <label>First Name:</label>
            <input
              type="text"
              name="firstName"
              value={editedStudent.firstName}
              onChange={handleChange}
            />
          </div>
          
          <div className="form-group">
            <label>Last Name:</label>
            <input
              type="text"
              name="lastName"
              value={editedStudent.lastName}
              onChange={handleChange}
            />
          </div>
          
          <div className="form-group">
            <label>Email:</label>
            <input
              type="email"
              name="email"
              value={editedStudent.email}
              onChange={handleChange}
            />
          </div>
          
          <div className="form-group">
            <label>Phone:</label>
            <input
              type="tel"
              name="phone"
              value={editedStudent.phone}
              onChange={handleChange}
            />
          </div>
          
          <div className="form-group">
            <label>Age:</label>
            <input
              type="number"
              name="age"
              value={editedStudent.age}
              onChange={handleChange}
              min="16"
              max="100"
            />
          </div>
          
          <div className="form-group">
            <label>Course:</label>
            <select
              name="course"
              value={editedStudent.course}
              onChange={handleChange}
            >
              <option value="Computer Science">Computer Science</option>
              <option value="Engineering">Engineering</option>
              <option value="Medicine">Medicine</option>
              <option value="Business">Business</option>
              <option value="Arts">Arts</option>
              <option value="Science">Science</option>
            </select>
          </div>
          
          <div className="form-group">
            <label>Address:</label>
            <input
              type="text"
              name="address"
              value={editedStudent.address}
              onChange={handleChange}
            />
          </div>
          
          <div className="button-group">
            <button onClick={handleSave} className="btn btn-success">Save</button>
            <button onClick={handleCancel} className="btn">Cancel</button>
          </div>
        </div>
      ) : (
        // View Mode Display
        <div className="student-info">
          <div className="info-grid">
            <div className="info-item">
              <strong>Full Name:</strong> {student.firstName} {student.lastName}
            </div>
            <div className="info-item">
              <strong>Email:</strong> {student.email}
            </div>
            <div className="info-item">
              <strong>Phone:</strong> {student.phone}
            </div>
            <div className="info-item">
              <strong>Age:</strong> {student.age}
            </div>
            <div className="info-item">
              <strong>Course:</strong> {student.course}
            </div>
            <div className="info-item">
              <strong>Address:</strong> {student.address}
            </div>
            <div className="info-item">
              <strong>Registration Date:</strong> {student.registrationDate}
            </div>
            <div className="info-item">
              <strong>Student ID:</strong> {student.id}
            </div>
          </div>
          
          {/* Conditional Rendering: Age-based message */}
          {student.age < 18 && (
            <div className="warning-message">
              Note: This student is a minor (under 18 years old)
            </div>
          )}
          
          {/* Conditional Rendering: Course-specific message */}
          {student.course === 'Medicine' && (
            <div className="info-message">
              Medical students require additional documentation
            </div>
          )}
          
          <div className="button-group">
            <button onClick={handleEdit} className="btn">Edit Student</button>
            <button onClick={handleDelete} className="btn btn-danger">Delete Student</button>
            <Link to="/students" className="btn">Back to List</Link>
          </div>
        </div>
      )}
    </div>
  );
};

export default StudentDetail;
