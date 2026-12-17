import { afterEach, describe, expect, it, vi } from 'vitest';
import { cleanup, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import App from './App.jsx';

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});

describe('student registration (integration tests)', () => {
  it('loads students from the API and registers a new student', async () => {
    const fetchMock = vi.fn()
      .mockResolvedValueOnce({ ok: true, json: async () => [] })
      .mockResolvedValueOnce({
        ok: true,
        json: async () => ({ id: 1, name: 'Umar' }),
      });
    vi.stubGlobal('fetch', fetchMock);

    const user = userEvent.setup();
    render(<App />);

    await user.type(screen.getByLabelText(/student name/i), 'Umar');
    await user.click(screen.getByRole('button', { name: /register/i }));

    expect(await screen.findByRole('status')).toHaveTextContent(
      'Umar was registered successfully!',
    );
    expect(screen.getByText('Umar')).toBeInTheDocument();
    expect(fetchMock).toHaveBeenCalledTimes(2);
    expect(fetchMock).toHaveBeenLastCalledWith('/api/students', expect.objectContaining({
      method: 'POST',
    }));
  });

  it('shows validation feedback and does not call the API for a one-letter name', async () => {
    const fetchMock = vi.fn().mockResolvedValue({ ok: true, json: async () => [] });
    vi.stubGlobal('fetch', fetchMock);
    const user = userEvent.setup();
    render(<App />);

    await user.type(screen.getByLabelText(/student name/i), 'A');
    await user.click(screen.getByRole('button', { name: /register/i }));

    expect(await screen.findByRole('alert')).toHaveTextContent('at least 2 characters');
    expect(fetchMock).toHaveBeenCalledTimes(1); // Only the initial GET; no POST.
  });
});
