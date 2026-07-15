import { useEffect, useState } from 'react';
import { StudentForm } from './components/StudentForm';
import { StudentList } from './components/StudentList';
import { Student } from './types';

const API_BASE = 'http://localhost:8080/api/students';

function App() {
  const [students, setStudents] = useState<Student[]>([]);
  const [error, setError] = useState<string>('');

  useEffect(() => {
    fetchStudents();
  }, []);

  const fetchStudents = async () => {
    try {
      const response = await fetch(API_BASE);
      const data = await response.json();
      setStudents(data);
    } catch (err) {
      setError('Unable to load students');
    }
  };

  const handleSubmit = async (student: Omit<Student, 'id' | 'registrationDate'>) => {
    const response = await fetch(API_BASE, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(student),
    });

    if (!response.ok) {
      setError('Failed to register student');
      return;
    }

    await fetchStudents();
  };

  return (
    <div className="container">
      <h1>Student Registration Form</h1>
      {error && <p className="error">{error}</p>}
      <StudentForm onSubmit={handleSubmit} />
      <StudentList students={students} />
    </div>
  );
}

export default App;
