// Frontend Component Tests

import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import SearchInput from '../components/SearchInput';

describe('SearchInput Component', () => {
  it('renders search input and button', () => {
    const mockOnSearch = vi.fn();
    render(<SearchInput onSearch={mockOnSearch} isLoading={false} />);

    const input = screen.getByPlaceholderText(/Enter IMDb ID/i);
    const button = screen.getByText(/Get Movie Insights/i);

    expect(input).toBeInTheDocument();
    expect(button).toBeInTheDocument();
  });

  it('validates IMDb ID format and shows error for invalid input', async () => {
    const mockOnSearch = vi.fn();
    render(<SearchInput onSearch={mockOnSearch} isLoading={false} />);

    const input = screen.getByPlaceholderText(/Enter IMDb ID/i);
    const button = screen.getByText(/Get Movie Insights/i);

    // Enter invalid IMDb ID
    fireEvent.change(input, { target: { value: 'invalid123' } });
    fireEvent.click(button);

    await waitFor(() => {
      expect(screen.getByText(/Invalid IMDb ID format/i)).toBeInTheDocument();
    });

    expect(mockOnSearch).not.toHaveBeenCalled();
  });

  it('calls onSearch with valid IMDb ID', async () => {
    const mockOnSearch = vi.fn();
    render(<SearchInput onSearch={mockOnSearch} isLoading={false} />);

    const input = screen.getByPlaceholderText(/Enter IMDb ID/i);
    const button = screen.getByText(/Get Movie Insights/i);

    // Enter valid IMDb ID
    fireEvent.change(input, { target: { value: 'tt0133093' } });
    fireEvent.click(button);

    await waitFor(() => {
      expect(mockOnSearch).toHaveBeenCalledWith('tt0133093');
    });
  });

  it('shows error when input is empty', async () => {
    const mockOnSearch = vi.fn();
    render(<SearchInput onSearch={mockOnSearch} isLoading={false} />);

    const button = screen.getByText(/Get Movie Insights/i);
    fireEvent.click(button);

    await waitFor(() => {
      expect(screen.getByText(/Please enter an IMDb ID/i)).toBeInTheDocument();
    });

    expect(mockOnSearch).not.toHaveBeenCalled();
  });

  it('disables input and button when loading', () => {
    const mockOnSearch = vi.fn();
    render(<SearchInput onSearch={mockOnSearch} isLoading={true} />);

    const input = screen.getByPlaceholderText(/Enter IMDb ID/i) as HTMLInputElement;
    const button = screen.getByText(/Analyzing Movie/i) as HTMLButtonElement;

    expect(input.disabled).toBe(true);
    expect(button.disabled).toBe(true);
  });

  it('formats IMDb ID correctly (removes spaces and lowercase)', async () => {
    const mockOnSearch = vi.fn();
    render(<SearchInput onSearch={mockOnSearch} isLoading={false} />);

    const input = screen.getByPlaceholderText(/Enter IMDb ID/i);
    const button = screen.getByText(/Get Movie Insights/i);

    // Enter IMDb ID with uppercase and spaces
    fireEvent.change(input, { target: { value: ' TT0133093 ' } });
    fireEvent.click(button);

    await waitFor(() => {
      expect(mockOnSearch).toHaveBeenCalledWith('tt0133093');
    });
  });

  it('allows clicking example IMDb IDs', () => {
    const mockOnSearch = vi.fn();
    render(<SearchInput onSearch={mockOnSearch} isLoading={false} />);

    const input = screen.getByPlaceholderText(/Enter IMDb ID/i) as HTMLInputElement;
    const exampleLink = screen.getByText('tt0133093');

    fireEvent.click(exampleLink);

    expect(input.value).toBe('tt0133093');
  });
});
