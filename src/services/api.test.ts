import { describe, it, expect, vi, afterEach, beforeEach } from 'vitest';
import { getAllEntries } from './api';

// 1. Wir erstellen einen Fake-Fetch (Dummy)
const fetchMock = vi.fn();

describe('API Service', () => {
  // 2. Vor jedem Test ersetzen wir das echte Internet durch unseren Dummy
  beforeEach(() => {
    vi.stubGlobal('fetch', fetchMock);
  });

  // 3. Nach jedem Test räumen wir auf
  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it('should return live data when fetch is successful', async () => {
    // Szenario: Das Internet antwortet erfolgreich
    fetchMock.mockResolvedValue({
      ok: true,
      json: () => Promise.resolve({ count: 1, entries: [{ API: 'Live API' }] }),
    });

    const entries = await getAllEntries();

    expect(fetchMock).toHaveBeenCalled();
    expect(entries).toBeInstanceOf(Array);
    expect(entries[0].API).toBe('Live API');
  });

  it('should return fallback data when fetch fails', async () => {
    // Szenario: Das Internet sagt "Fehler" (z.B. 404)
    fetchMock.mockResolvedValue({
      ok: false,
    });

    const entries = await getAllEntries();

    expect(fetchMock).toHaveBeenCalled();
    // Prüfen, ob wir die Backup-Daten bekommen haben (AdoptAPet ist im Backup)
    const isFallbackData = entries.some(entry => entry.API === 'AdoptAPet');
    expect(isFallbackData).toBe(true);
  });

  it('should return fallback data when fetch throws an error', async () => {
    // Szenario: Das Internet ist komplett weg (Kabel gezogen)
    fetchMock.mockRejectedValue(new Error('Network error'));

    const entries = await getAllEntries();

    const isFallbackData = entries.some(entry => entry.API === 'AdoptAPet');
    expect(isFallbackData).toBe(true);
  });
});