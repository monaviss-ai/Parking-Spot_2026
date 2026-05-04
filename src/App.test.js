import { render, screen } from '@testing-library/react';
import App from './App';

test('renders learn react link', () => {
  render(<App />);
  const headingElement = screen.getByText(/parking spot finder/i);
  expect(headingElement).toBeInTheDocument();
});
