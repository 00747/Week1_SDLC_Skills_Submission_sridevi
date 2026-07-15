import { fireEvent, render, screen } from '@testing-library/react';
import { vi } from 'vitest';
import { StudentForm } from './StudentForm';

describe('StudentForm', () => {
  it('renders input fields and submits form', () => {
    const handleSubmit = vi.fn();
    render(<StudentForm onSubmit={handleSubmit} />);

    fireEvent.change(screen.getByLabelText(/First Name/i), { target: { value: 'John' } });
    fireEvent.change(screen.getByLabelText(/Last Name/i), { target: { value: 'Doe' } });
    fireEvent.change(screen.getByLabelText(/Email/i), { target: { value: 'john.doe@example.com' } });
    fireEvent.change(screen.getByLabelText(/Course/i), { target: { value: 'Math' } });

    fireEvent.click(screen.getByRole('button', { name: /Register Student/i }));

    expect(handleSubmit).toHaveBeenCalledWith({
      firstName: 'John',
      lastName: 'Doe',
      email: 'john.doe@example.com',
      course: 'Math',
    });
  });
});
