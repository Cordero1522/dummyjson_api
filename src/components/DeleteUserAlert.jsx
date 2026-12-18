import { AlertDialog, Button } from "@heroui/react";
import { Icon } from "@iconify/react";

export function DeleteUserDialog({ user, onConfirm }) {
  const fullName = `${user.firstName} ${user.lastName}`;

  return (
    <AlertDialog>
      <Button
        isIconOnly
        aria-label={`Borrar ${fullName}`}
        size="sm"
        variant="danger-soft"
      >
        <Icon className="size-4" icon="gravity-ui:trash-bin" />
      </Button>
      <AlertDialog.Backdrop variant="blur">
        <AlertDialog.Container>
          <AlertDialog.Dialog className="sm:max-w-[400px]">
            <AlertDialog.CloseTrigger />
            <AlertDialog.Header>
              <AlertDialog.Icon status="danger" />
              <AlertDialog.Heading>¿Desear eliminar a <strong>{fullName}</strong>?</AlertDialog.Heading>
            </AlertDialog.Header>
            <AlertDialog.Body>
              <p>
                Estamos consumiendo la API de DummyJSON, por lo que no se eliminará realmente pero, puedes simular la eliminación y ver su comportamiento.
              </p>
            </AlertDialog.Body>
            <AlertDialog.Footer>
              <Button slot="close" variant="tertiary">
                Cancelar
              </Button>
              <Button
                slot="close"
                variant="danger"
                onPress={() => onConfirm(user)}
              >
                Eliminar
              </Button>
            </AlertDialog.Footer>
          </AlertDialog.Dialog>
        </AlertDialog.Container>
      </AlertDialog.Backdrop>
    </AlertDialog>
  );
}