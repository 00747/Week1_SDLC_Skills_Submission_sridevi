import { Student } from '../types';

interface Props {
  students: Student[];
}

export function StudentList({ students }: Props) {
  if (students.length === 0) {
    return <p>No students registered yet.</p>;
  }

  return (
    <div>
      <h2>Registered Students</h2>
      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Email</th>
            <th>Course</th>
            <th>Registered</th>
          </tr>
        </thead>
        <tbody>
          {students.map((student) => (
            <tr key={student.id}>
              <td>{student.id}</td>
              <td>{student.firstName} {student.lastName}</td>
              <td>{student.email}</td>
              <td>{student.course}</td>
              <td>{new Date(student.registrationDate).toLocaleString()}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
