import React from 'react';
import { render, screen } from '@testing-library/react';
import App from './App';

test('renders portfolio identity', () => {
  render(<App />);
  expect(screen.getByRole("heading", { name: "Eliezer Peña", level: 1 })).toBeInTheDocument();
});
