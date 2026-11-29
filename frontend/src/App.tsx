import { useEffect, useState } from 'react';

interface Book {
  id: string;
  title: string;
  author: string;
  year: number;
  available: boolean;
}

const API_URL = 'http://localhost:3001';

function App() {
  const [books, setBooks] = useState<Book[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchBooks() {
      try {
        setLoading(true);
        setError(null);
        const res = await fetch(`${API_URL}/books`);
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const data: Book[] = await res.json();
        setBooks(data);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Gagal memuat buku');
      } finally {
        setLoading(false);
      }
    }

    fetchBooks();
  }, []);

  async function handleDelete(id: string) {
    try {
      const res = await fetch(`${API_URL}/books/${id}`, {
        method: 'DELETE',
      });
      if (!res.ok) throw new Error(`Gagal menghapus (HTTP ${res.status})`);
      setBooks((prev) => prev.filter((b) => b.id !== id));
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Gagal menghapus buku');
    }
  }

  return (
    <main style={{ maxWidth: 640, margin: '2rem auto', fontFamily: 'sans-serif' }}>
      <h1>Daftar Buku</h1>

      {loading && <p>Memuat data...</p>}
      {error && <p style={{ color: 'red' }}>Error: {error}</p>}

      {!loading && !error && books.length === 0 && (
        <p>Belum ada buku. Tambahkan lewat POST /books.</p>
      )}

      <ul>
        {books.map((book) => (
          <li key={book.id} style={{ marginBottom: '0.75rem' }}>
            <strong>{book.title}</strong> — {book.author} ({book.year}) [
            {book.available ? 'Tersedia' : 'Dipinjam'}]{' '}
            <button onClick={() => handleDelete(book.id)}>Hapus</button>
          </li>
        ))}
      </ul>
    </main>
  );
}

export default App;