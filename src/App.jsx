import { useEffect, useState } from "react";
import { getUsers } from "./api/users";
import { UsersTable } from "./components/UsersTable";
import { Notice } from "./components/SuccesCopyAlert";

const ROWS_PER_PAGE = 10;

export default function App() {
  const [users, setUsers] = useState([]);
  const [total, setTotal] = useState(0);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [notice, setNotice] = useState(null);

  useEffect(() => {
    let ignore = false;
    setLoading(true);
    setError(null);

    getUsers({
      limit: ROWS_PER_PAGE,
      skip: (page - 1) * ROWS_PER_PAGE,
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
  }, [page]);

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
        title: `ID #${id} copiado`,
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
      {loading && <p>Cargando...</p>}
      {error && <p>{error}</p>}
      <UsersTable
        users={users}
        total={total}
        page={page}
        rowsPerPage={ROWS_PER_PAGE}
        onPageChange={setPage}
        onCopyId={handleCopyId}
      />
    </main>
  );
}