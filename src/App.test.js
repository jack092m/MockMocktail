// src/App.test.js
import { render, screen } from '@testing-library/react';
import App from './App';

test('renders MockMocktail title', () => {
    render(<App />);
    const titleElement = screen.getByText(/MockMocktail/i);
    expect(titleElement).toBeInTheDocument();
});
