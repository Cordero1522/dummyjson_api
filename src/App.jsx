import { useEffect, useRef, useState } from "react";
import { Input } from "@heroui/react";
import {
  getUsers,
  deleteUser,
  createUser,
  updateUser,
  getLastUserId,
} from "./api/users";
import { UsersTable } from "./components/UsersTable";
import { CreateUserDialog } from "./components/CreateUserDialog";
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
  const lastCreatedId = useRef(0);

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
        title: `ID #${id} copiado correctamente.`,
      });
    } catch {
      setNotice({
        status: "danger",
        title: "No se pudo copiar",
        description: "Tu navegador bloqueó el acceso al portapapeles.",
      });
    }
  };

  const handleCreateUser = async (data) => {
    try {
      const lastServerId = await getLastUserId();
      const id = Math.max(lastServerId, lastCreatedId.current) + 1;

      await createUser({ ...data, id });
      lastCreatedId.current = id;

      setUsers((prev) => [{ ...data, id }, ...prev]);
      setTotal((prev) => prev + 1);
      setNotice({
        status: "success",
        title: "Usuario creado correctamente",
      });
      return true;
    } catch (err) {
      setNotice({
        status: "danger",
        title: "No se pudo crear",
        description: err.message,
      });
      return false;
    }
  };

  const handleEditUser = async (user, data) => {
    try {
      await updateUser(user.id, data);
      setUsers((prev) =>
        prev.map((u) =>
          u.id === user.id
            ? {
                ...u,
                ...data,
                address: { ...u.address, ...data.address },
                company: { ...u.company, ...data.company },
              }
            : u
        )
      );
      setNotice({
        status: "success",
        title: "Usuario actualizado correctamente",
      });
      return true;
    } catch (err) {
      setNotice({
        status: "danger",
        title: "No se pudo actualizar",
        description: err.message,
      });
      return false;
    }
  };

  const handleDeleteUser = async (user) => {
    try {
      await deleteUser(user.id);
      setUsers((prev) => prev.filter((u) => u.id !== user.id));
      setTotal((prev) => prev - 1);
      setNotice({
        status: "success",
        title: "Usuario eliminado",
        description: `${user.firstName} ${user.lastName} fue eliminado.`,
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

        <section className="mb-6 max-w-3xl space-y-2">
  <h1 className="text-xl font-semibold">Demostración del consumo de una API con DummyJSON</h1>
  <p>
    Esta página es un ejercicio de práctica. Consume la API de DummyJSON, un
    servicio gratuito que ofrece usuarios de prueba, y con ella se puede
    listar, buscar, crear, editar y eliminar usuarios.
  </p>
  <p className="text-muted">
    Los cambios que hagas no se guardan de verdad: DummyJSON los simula, pero
    no los almacena. Por eso, al recargar la página, se vuelven a tomar los
    mismos datos originales.
  </p>
</section>

      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <div className="w-full max-w-sm">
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
        <CreateUserDialog onSubmit={handleCreateUser} />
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
        onEditUser={handleEditUser}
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