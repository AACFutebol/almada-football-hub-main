import { useToast } from "@/hooks/use-toast";
import {
  Toast,
  ToastClose,
  ToastDescription,
  ToastProvider,
  ToastTitle,
  ToastViewport,
} from "@/components/ui/toast";

export function Toaster() {
  const { toasts } = useToast();

  return (
    <ToastProvider data-oid="j7scid:">
      {toasts.map(function ({ id, title, description, action, ...props }) {
        return (
          <Toast key={id} {...props} data-oid="itzg.7t">
            <div className="grid gap-1" data-oid="rba2en2">
              {title && <ToastTitle data-oid="30_asuu">{title}</ToastTitle>}
              {description && (
                <ToastDescription data-oid="hoeo5uv">
                  {description}
                </ToastDescription>
              )}
            </div>
            {action}
            <ToastClose data-oid="rao69-x" />
          </Toast>
        );
      })}
      <ToastViewport data-oid="fro7.av" />
    </ToastProvider>
  );
}
