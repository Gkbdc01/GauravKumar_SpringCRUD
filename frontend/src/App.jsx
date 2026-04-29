import React, { useState, useEffect } from 'react';
import './App.css';

function App() {
  const [students, setStudents] = useState([]);
  const [formData, setFormData] = useState({ id: '', name: '', email: '', course: '' });
  
  const apiUrl = 'http://localhost:8081/students';

  // Fetch students when the component loads
  useEffect(() => {
    fetchStudents();
  }, []);

  const fetchStudents = async () => {
    try {
      const response = await fetch(apiUrl);
      const data = await response.json();
      setStudents(data);
    } catch (error) {
      console.error("Error fetching students:", error);
    }
  };

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    const method = formData.id ? 'PUT' : 'POST';
    const url = formData.id ? `${apiUrl}/${formData.id}` : apiUrl;

    try {
      await fetch(url, {
        method: method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          course: formData.course
        })
      });
      
      // Clear form and refresh table
      setFormData({ id: '', name: '', email: '', course: '' });
      fetchStudents();
    } catch (error) {
      console.error("Error saving student:", error);
    }
  };

  const handleEdit = (student) => {
    setFormData(student);
  };

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this student?")) {
      try {
        await fetch(`${apiUrl}/${id}`, { method: 'DELETE' });
        fetchStudents();
      } catch (error) {
        console.error("Error deleting student:", error);
      }
    }
  };

  return (
    <div className="container">
      <h2>Student Management System</h2>
      
      <form onSubmit={handleSubmit} className="form-container">
        <input 
          type="text" name="name" placeholder="Full Name" 
          value={formData.name} onChange={handleInputChange} required 
        />
        <input 
          type="email" name="email" placeholder="Email Address" 
          value={formData.email} onChange={handleInputChange} required 
        />
        <input 
          type="text" name="course" placeholder="Course Name" 
          value={formData.course} onChange={handleInputChange} required 
        />
        <button type="submit" className="submit-btn">
          {formData.id ? 'Update Student' : 'Add Student'}
        </button>
      </form>

      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Email</th>
            <th>Course</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {students.map((student) => (
            <tr key={student.id}>
              <td>{student.id}</td>
              <td>{student.name}</td>
              <td>{student.email}</td>
              <td>{student.course}</td>
              <td>
                <button className="edit-btn" onClick={() => handleEdit(student)}>Edit</button>
                <button className="delete-btn" onClick={() => handleDelete(student.id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default App;