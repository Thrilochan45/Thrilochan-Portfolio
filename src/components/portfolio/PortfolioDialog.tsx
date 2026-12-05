import { useRef, type ReactNode } from "react";
import * as DialogPrimitive from "@radix-ui/react-dialog";
import { Dialog, DialogOverlay, DialogPortal } from "@/components/ui/dialog";

// Keep the portfolio's custom layouts while Radix owns modal keyboard behavior.
export function PortfolioDialog({ children, onClose, className }: {
  children: ReactNode;
  onClose: () => void;
  className: string;
}) {
  const opener = useRef<HTMLElement | null>(null);

  return (
    <Dialog open onOpenChange={(open) => { if (!open) onClose(); }}>
      <DialogPortal>
        <DialogOverlay className="no-print bg-foreground/50" />
        <DialogPrimitive.Content
          className={className}
          aria-describedby={undefined}
          onOpenAutoFocus={() => {
            opener.current = document.activeElement instanceof HTMLElement ? document.activeElement : null;
          }}
          onCloseAutoFocus={(event) => {
            // These controlled dialogs have several launch buttons, not one DialogTrigger.
            event.preventDefault();
            opener.current?.focus();
          }}
        >
          {children}
        </DialogPrimitive.Content>
      </DialogPortal>
    </Dialog>
  );
}