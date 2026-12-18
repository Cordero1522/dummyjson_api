import { useRef } from "react";
import { AlertDialog, Button } from "@heroui/react";
import { Icon } from "@iconify/react";
import { UserForm } from "./UserForm";

export function EditUserDialog({ user, onSubmit }) {
  const closeRef = useRef(null);
  const fullName = `${user.firstName} ${user.lastName}`;

  const handleSubmit = async (data) => {
    const ok = await onSubmit(user, data);
    if (ok) closeRef.current?.click();
  };

  return (
    <AlertDialog>
      <Button
        isIconOnly
        aria-label={`Editar ${fullName}`}
        size="sm"
        variant="tertiary"
      >
        <Icon className="size-4" icon="gravity-ui:pencil" />
      </Button>
      <AlertDialog.Backdrop variant="blur">
        <AlertDialog.Container>
          <AlertDialog.Dialog className="max-h-[90vh] overflow-y-auto sm:max-w-[640px]">
            <AlertDialog.CloseTrigger />
            <AlertDialog.Header>
              <AlertDialog.Heading>Editar usuario</AlertDialog.Heading>
            </AlertDialog.Header>
            <AlertDialog.Body>
              <p className="mb-4 text-sm text-muted">
                Estamos consumiendo la API de DummyJSON, por lo que no se modificará realmente pero, puedes simular la edición y ver su comportamiento.
              </p>
              <UserForm user={user} submitLabel="Guardar cambios" onSubmit={handleSubmit} />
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