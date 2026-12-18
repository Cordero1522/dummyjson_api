import { useEffect, useState } from "react";
import { Alert } from "@heroui/react";

const gradients = {
  success: "bg-linear-to-r from-emerald-400 via-emerald-500 to-teal-500",
  danger: "bg-linear-to-r from-red-500 to-rose-700",
};

const DURATION_MS = 600;
const STAY_MS = 4000;

export function Notice({ notice, onClose }) {
  const [renderedNotice, setRenderedNotice] = useState(notice);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (!notice) {
      setVisible(false);
      const unmountTimer = setTimeout(() => setRenderedNotice(null), DURATION_MS);
      return () => clearTimeout(unmountTimer);
    }

    setRenderedNotice(notice);
    const enterFrame = requestAnimationFrame(() => setVisible(true));

    const stayTimer = setTimeout(() => {
      setVisible(false);
    }, STAY_MS);

    const closeTimer = setTimeout(() => {
      onClose?.();
    }, STAY_MS + DURATION_MS);

    return () => {
      cancelAnimationFrame(enterFrame);
      clearTimeout(stayTimer);
      clearTimeout(closeTimer);
    };
  }, [notice, onClose]);

  if (!renderedNotice) return null;

  const handleClose = () => {
    setVisible(false);
    setTimeout(() => {
      onClose?.();
    }, DURATION_MS);
  };

  return (
    <div
      role="button"
      tabIndex={0}
      aria-label="Cerrar alerta"
      onClick={handleClose}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          handleClose();
        }
      }}
      className={`fixed bottom-6 left-1/2 z-50 w-96 max-w-[calc(100vw-2rem)] -translate-x-1/2 cursor-pointer transition-all duration-600 ease-out ${
        visible
          ? "translate-y-0 opacity-100"
          : "pointer-events-none translate-y-3 opacity-0"
      }`}
    >
      <Alert
        status={renderedNotice.status}
        className={`${gradients[renderedNotice.status] ?? ""} border-0 shadow-lg`}
      >
        <Alert.Indicator className="text-white" />
        <Alert.Content>
          <Alert.Title className="text-white">{renderedNotice.title}</Alert.Title>
          {renderedNotice.description && (
            <Alert.Description className="text-white/90">
              {renderedNotice.description}
            </Alert.Description>
          )}
        </Alert.Content>
      </Alert>
    </div>
  );
}