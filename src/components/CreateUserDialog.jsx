import { useRef } from "react";
import { AlertDialog, Button } from "@heroui/react";
import { Icon } from "@iconify/react";
import { CreateUserForm } from "./CreateUserForm";

export function CreateUserDialog({ onSubmit }) {
  const closeRef = useRef(null);

  const handleSubmit = async (data) => {
    const ok = await onSubmit(data);
    // Solo cierra si se guardó bien; si falló, el formulario sigue abierto
    if (ok) closeRef.current?.click();
  };

  return (
    <AlertDialog>
      <Button>
        <Icon className="size-4" icon="gravity-ui:plus" />
        Nuevo usuario
      </Button>
      <AlertDialog.Backdrop variant="blur">
        <AlertDialog.Container>
          <AlertDialog.Dialog className="max-h-[90vh] overflow-y-auto sm:max-w-[640px]">
            <AlertDialog.CloseTrigger />
            <AlertDialog.Header>
              <AlertDialog.Heading>Nuevo usuario</AlertDialog.Heading>
            </AlertDialog.Header>
            <AlertDialog.Body>
              <p className="mb-4 text-sm text-muted">
                Estamos consumiendo la API de DummyJSON, por lo que no se creara realmente pero, puedes simular la creación y ver su comportamiento.
              </p>
              <CreateUserForm onSubmit={handleSubmit} />
              <Button
                ref={closeRef}
                slot="close"
                aria-hidden="true"
                tabIndex={-1}
                className="hidden"
              />
            </AlertDialog.Body>
          </AlertDialog.Dialog>
        </AlertDialog.Container>
      </AlertDialog.Backdrop>
    </AlertDialog>
  );
}