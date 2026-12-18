import { useEffect, useState } from "react";
import { Input } from "@heroui/react";
import { getUsers, deleteUser } from "./api/users";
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

  // Espera 400 ms sin escribir antes de buscar
  useEffect(() => {
    const timer = setTimeout(() => {
      setQuery(search.trim());
      setPage(1);
    }, 400);
    return () => clearTimeout(timer);
  }, [search]);

  // Pide los usuarios cada vez que cambia la página o la búsqueda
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

  // Cierra el aviso solo a los 3 segundos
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

  const handleDeleteUser = async (user) => {
    try {
      await deleteUser(user.id);
      setUsers((prev) => prev.filter((u) => u.id !== user.id));
      setTotal((prev) => prev - 1);
      setNotice({
        status: "success",
        title: `${user.firstName} ${user.lastName} eliminado correctamente.`,
      });
    } catch (err) {
      setNotice({
        status: "danger",
        title: "No se pudo eliminar",
        description: err.message,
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
          className="border border-black/80 shadow-[0_0_8px_rgba(0,0,0,0.45)] focus:shadow-[0_0_12px_rgba(0,0,0,0.65)]"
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
        onDeleteUser={handleDeleteUser}
      />

      {!loading && !error && users.length === 0 && (
        <p className="mt-4 text-muted">
          No se encontraron usuarios para "{query}".
        </p>
      )}
    </main>
  );
}