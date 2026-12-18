import { useEffect, useState } from "react";
import { Input } from "@heroui/react";
import { getUsers } from "./api/users";
import { UsersTable } from "./components/UsersTable";
import { Notice } from "./components/SuccesCopyAlert";

const ROWS_PER_PAGE = 10;

export default function App() {
  const [users, setUsers] = useState([]);
  const [total, setTotal] = useState(0);
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState("");
  const [query, setQuery] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [notice, setNotice] = useState(null);

  useEffect(() => {
    const timer = setTimeout(() => {
      setQuery(search.trim());
      setPage(1);
    }, 400);
    return () => clearTimeout(timer);
  }, [search]);

  useEffect(() => {
    let ignore = false;
    setLoading(true);
    setError(null);

    getUsers({
      limit: ROWS_PER_PAGE,
      skip: (page - 1) * ROWS_PER_PAGE,
      q: query,
    })
      .then((data) => {
        if (ignore) return;
        setUsers(data.users);
        setTotal(data.total);
      })
      .catch((err) => {
        if (!ignore) setError(err.message);
      })
      .finally(() => {
        if (!ignore) setLoading(false);
      });

    return () => {
      ignore = true;
    };
  }, [page, query]);

  useEffect(() => {
    if (!notice) return;
    const timer = setTimeout(() => setNotice(null), 3000);
    return () => clearTimeout(timer);
  }, [notice]);

  const handleCopyId = async (id) => {
    try {
      await navigator.clipboard.writeText(String(id));
      setNotice({
        status: "success",
        title: `ID #${id} copiado`
      });
    } catch {
      setNotice({
        status: "danger",
        title: "No se pudo copiar",
        description: "Tu navegador bloqueó el acceso al portapapeles.",
      });
    }
  };

  return (
    <main className="p-6">
      <Notice notice={notice} onClose={() => setNotice(null)} />

      <div className="mb-4 max-w-sm">
        <Input
          fullWidth
          aria-label="Buscar usuarios"
          placeholder="Buscar usuario..."
          variant="primary"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="border border-black/15 shadow-[0_0_8px_rgba(0,0,0,0.06)] transition-shadow focus:border-black/25 focus:shadow-[0_0_12px_rgba(0,0,0,0.12)]"
        />
      </div>

      {error && <p>{error}</p>}

      <UsersTable
        users={users}
        total={total}
        page={page}
        rowsPerPage={ROWS_PER_PAGE}
        loading={loading}
        onPageChange={setPage}
        onCopyId={handleCopyId}
      />

      {!loading && !error && users.length === 0 && (
        <p className="mt-4 text-muted">
          No se encontraron usuarios para "{query}".
        </p>
      )}
    </main>
  );
}