import { Avatar, Button, Pagination, Skeleton, Table } from "@heroui/react";
import { Icon } from "@iconify/react";
import { DeleteUserDialog } from "./DeleteUserAlert";

export function UsersTable({
  users,
  total,
  page,
  rowsPerPage,
  loading,
  onPageChange,
  onCopyId,
  onDeleteUser,
}) {
  const totalPages = Math.max(1, Math.ceil(total / rowsPerPage));
  const start = total === 0 ? 0 : (page - 1) * rowsPerPage + 1;
  const end = Math.min(page * rowsPerPage, total);

  // Ventana de máximo 5 páginas alrededor de la actual
  const windowStart = Math.max(1, Math.min(page - 2, totalPages - 4));
  const pages = Array.from(
    { length: Math.min(5, totalPages) },
    (_, i) => windowStart + i
  );

  return (
    <Table>
      <Table.ScrollContainer>
        <Table.Content aria-label="Tabla de usuarios" className="min-w-[1400px]">
          <Table.Header>
            <Table.Column isRowHeader>ID</Table.Column>
            <Table.Column>Usuario</Table.Column>
            <Table.Column>Cargo</Table.Column>
            <Table.Column>Edad</Table.Column>
            <Table.Column>Género</Table.Column>
            <Table.Column>Teléfono</Table.Column>
            <Table.Column>Email</Table.Column>
            <Table.Column>Nacimiento</Table.Column>
            <Table.Column>Dirección</Table.Column>
            <Table.Column className="text-end">Acciones</Table.Column>
          </Table.Header>
          <Table.Body>
            {loading
              ? Array.from({ length: rowsPerPage }).map((_, i) => (
                  <Table.Row key={`skeleton-${i}`} id={`skeleton-${i}`}>
                    <Table.Cell>
                      <Skeleton className="h-3 w-16 rounded" />
                    </Table.Cell>
                    <Table.Cell>
                      <div className="flex items-center gap-3">
                        <Skeleton className="size-8 shrink-0 rounded-full" />
                        <Skeleton className="h-3 w-28 rounded" />
                      </div>
                    </Table.Cell>
                    <Table.Cell>
                      <Skeleton className="h-3 w-40 rounded" />
                    </Table.Cell>
                    <Table.Cell>
                      <Skeleton className="h-3 w-8 rounded" />
                    </Table.Cell>
                    <Table.Cell>
                      <Skeleton className="h-3 w-14 rounded" />
                    </Table.Cell>
                    <Table.Cell>
                      <Skeleton className="h-3 w-32 rounded" />
                    </Table.Cell>
                    <Table.Cell>
                      <Skeleton className="h-3 w-44 rounded" />
                    </Table.Cell>
                    <Table.Cell>
                      <Skeleton className="h-3 w-24 rounded" />
                    </Table.Cell>
                    <Table.Cell>
                      <Skeleton className="h-3 w-48 rounded" />
                    </Table.Cell>
                    <Table.Cell>
                      <div className="flex justify-end gap-1">
                        <Skeleton className="size-8 rounded-lg" />
                        <Skeleton className="size-8 rounded-lg" />
                      </div>
                    </Table.Cell>
                  </Table.Row>
                ))
              : users.map((user) => {
                  const fullName = `${user.firstName} ${user.lastName}`;
                  return (
                    <Table.Row key={user.id} id={user.id}>
                      <Table.Cell className="font-medium">
                        <div className="flex items-center gap-2">
                          #{user.id}
                          <Button
                            isIconOnly
                            aria-label={`Copiar ID #${user.id}`}
                            size="sm"
                            variant="ghost"
                            onPress={() => onCopyId(user.id)}
                          >
                            <Icon className="size-4 text-muted" icon="gravity-ui:copy" />
                          </Button>
                        </div>
                      </Table.Cell>
                      <Table.Cell>
                        <div className="flex items-center gap-3">
                          <Avatar size="sm">
                            <Avatar.Image src={user.image} />
                            <Avatar.Fallback>
                              {user.firstName[0]}
                              {user.lastName[0]}
                            </Avatar.Fallback>
                          </Avatar>
                          <span className="text-xs">{fullName}</span>
                        </div>
                      </Table.Cell>
                      <Table.Cell className="min-w-52">{user.company.title}</Table.Cell>
                      <Table.Cell>{user.age}</Table.Cell>
                      <Table.Cell>{user.gender}</Table.Cell>
                      <Table.Cell className="min-w-40">{user.phone}</Table.Cell>
                      <Table.Cell className="min-w-56">{user.email}</Table.Cell>
                      <Table.Cell className="min-w-32">{user.birthDate}</Table.Cell>
                      <Table.Cell className="min-w-64">
                        {user.address.address}, {user.address.city}
                      </Table.Cell>
                      <Table.Cell>
                        <div className="flex items-center justify-end gap-1">
                          <Button
                            isIconOnly
                            aria-label={`Editar ${fullName}`}
                            size="sm"
                            variant="tertiary"
                          >
                            <Icon className="size-4" icon="gravity-ui:pencil" />
                          </Button>
                          <DeleteUserDialog user={user} onConfirm={onDeleteUser} />
                        </div>
                      </Table.Cell>
                    </Table.Row>
                  );
                })}
          </Table.Body>
        </Table.Content>
      </Table.ScrollContainer>
      <Table.Footer>
        <Pagination size="sm">
          <Pagination.Summary>
            {start} to {end} of {total} results
          </Pagination.Summary>
          <Pagination.Content>
            <Pagination.Item>
              <Pagination.Previous
                isDisabled={page === 1}
                onPress={() => onPageChange(Math.max(1, page - 1))}
              >
                <Pagination.PreviousIcon />
                Prev
              </Pagination.Previous>
            </Pagination.Item>
            {pages.map((p) => (
              <Pagination.Item key={p}>
                <Pagination.Link isActive={p === page} onPress={() => onPageChange(p)}>
                  {p}
                </Pagination.Link>
              </Pagination.Item>
            ))}
            <Pagination.Item>
              <Pagination.Next
                isDisabled={page === totalPages}
                onPress={() => onPageChange(Math.min(totalPages, page + 1))}
              >
                Next
                <Pagination.NextIcon />
              </Pagination.Next>
            </Pagination.Item>
          </Pagination.Content>
        </Pagination>
      </Table.Footer>
    </Table>
  );
}