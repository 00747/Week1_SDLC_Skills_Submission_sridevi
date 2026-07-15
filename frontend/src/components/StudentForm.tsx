import { FormEvent, useState } from 'react';

interface Props {
  onSubmit: (student: { firstName: string; lastName: string; email: string; course: string }) => void;
}

export function StudentForm({ onSubmit }: Props) {
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [course, setCourse] = useState('');

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    onSubmit({ firstName, lastName, email, course });
    setFirstName('');
    setLastName('');
    setEmail('');
    setCourse('');
  };

  return (
    <form onSubmit={handleSubmit} className="student-form">
      <div>
        <label htmlFor="firstName">First Name</label>
        <input
          id="firstName"
          value={firstName}
          onChange={(e) => setFirstName(e.target.value)}
          required
        />
      </div>
      <div>
        <label htmlFor="lastName">Last Name</label>
        <input
          id="lastName"
          value={lastName}
          onChange={(e) => setLastName(e.target.value)}
          required
        />
      </div>
      <div>
        <label htmlFor="email">Email</label>
        <input
          id="email"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
      </div>
      <div>
        <label htmlFor="course">Course</label>
        <input id="course" value={course} onChange={(e) => setCourse(e.target.value)} required />
      </div>
      <button type="submit">Register Student</button>
    </form>
  );
}
