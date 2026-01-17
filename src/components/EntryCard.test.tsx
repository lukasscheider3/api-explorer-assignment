import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import EntryCard from './EntryCard';
import type { APIEntry } from '../types';

describe('EntryCard', () => {
  const mockEntry: APIEntry = {
    API: 'Test API',
    Description: 'This is a test description.',
    Auth: 'apiKey',
    HTTPS: true,
    Cors: 'yes',
    Link: 'https://example.com',
    Category: 'Testing',
  };

  it('renders all entry details correctly', () => {
    // MEIN TEIL DES DEALS: Hier steht jetzt mockEntry drin!
    render(<EntryCard entry={mockEntry} />);

    expect(screen.getByRole('heading', { name: /test api/i })).toBeInTheDocument();
    expect(screen.getByText('This is a test description.')).toBeInTheDocument();
    expect(screen.getByText('Testing')).toBeInTheDocument();
    expect(screen.getByText(/Auth:/i)).toHaveTextContent('Auth: apiKey');
    expect(screen.getByText(/HTTPS:/i)).toHaveTextContent('HTTPS: Yes');
    expect(screen.getByText('Yes')).toHaveClass('text-green-400');
    expect(screen.getByText(/CORS:/i)).toHaveTextContent('CORS: yes');
    expect(screen.getByText('yes')).toHaveClass('text-green-400');

    const linkElement = screen.getByRole('link', { name: /visit api/i });
    expect(linkElement).toBeInTheDocument();
    expect(linkElement).toHaveAttribute('href', 'https://example.com');
  });

  it('handles missing auth correctly', () => {
    const entryWithoutAuth = { ...mockEntry, Auth: '' };
    
    // DEIN TEIL DES DEALS: Hier musst du jetzt entryWithoutAuth reinschreiben!
    render(<EntryCard entry={entryWithoutAuth} />);
    
    expect(screen.getByText(/Auth:/i)).toHaveTextContent('Auth: None');
  });
});