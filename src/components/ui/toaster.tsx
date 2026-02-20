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
    <ToastProvider data-oid="jw7yv_a">
      {toasts.map(function ({ id, title, description, action, ...props }) {
        return (
          <Toast key={id} {...props} data-oid="a._ncyv">
            <div className="grid gap-1" data-oid="g1.8i0-">
              {title && <ToastTitle data-oid="_i927qz">{title}</ToastTitle>}
              {description && (
                <ToastDescription data-oid="q-n5ji_">
                  {description}
                </ToastDescription>
              )}
            </div>
            {action}
            <ToastClose data-oid="fdoesse" />
          </Toast>
        );
      })}
      <ToastViewport data-oid="odyh9bj" />
    </ToastProvider>
  );
}
