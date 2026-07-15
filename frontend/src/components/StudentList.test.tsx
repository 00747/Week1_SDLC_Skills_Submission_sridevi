import { render, screen } from '@testing-library/react';
import { StudentList } from './StudentList';

const students = [
  {
    id: 1,
    firstName: 'Jane',
    lastName: 'Doe',
    email: 'jane.doe@example.com',
    course: 'Physics',
    registrationDate: '2026-07-13T00:00:00Z',
  },
];

describe('StudentList', () => {
  it('renders student table rows', () => {
    render(<StudentList students={students} />);

    expect(screen.getByText(/Jane Doe/i)).toBeInTheDocument();
    expect(screen.getByText(/jane.doe@example.com/i)).toBeInTheDocument();
    expect(screen.getByText(/Physics/i)).toBeInTheDocument();
  });

  it('shows empty message when no students exist', () => {
    render(<StudentList students={[]} />);

    expect(screen.getByText(/No students registered yet/i)).toBeInTheDocument();
  });
});
