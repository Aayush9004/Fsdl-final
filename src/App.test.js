import { render, screen } from '@testing-library/react';
import App from './App';

test('renders Travel Buddy landing page', () => {
  render(<App />);
  const heading = screen.getByText(/Travel Buddy/i);
  expect(heading).toBeInTheDocument();
});
