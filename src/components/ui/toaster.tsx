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
    <ToastProvider data-oid="-1xatns">
      {toasts.map(function ({ id, title, description, action, ...props }) {
        return (
          <Toast key={id} {...props} data-oid="zwbr13u">
            <div className="grid gap-1" data-oid="_ks.ymm">
              {title && <ToastTitle data-oid="qvpczmw">{title}</ToastTitle>}
              {description && (
                <ToastDescription data-oid="x_-t92x">
                  {description}
                </ToastDescription>
              )}
            </div>
            {action}
            <ToastClose data-oid="hix8k64" />
          </Toast>
        );
      })}
      <ToastViewport data-oid="vxaa-d_" />
    </ToastProvider>
  );
}
