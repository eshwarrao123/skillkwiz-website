"use client";

import { CheckCircle } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

export interface ThankYouDetail {
  label: string;
  value: string;
}

interface ThankYouDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title: string;
  message: string;
  details?: ThankYouDetail[];
  demoNote?: string;
}

export default function ThankYouDialog({
  open,
  onOpenChange,
  title,
  message,
  details = [],
  demoNote = "Frontend demonstration only: no data was transmitted to an external server or stored in a database.",
}: ThankYouDialogProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md bg-white text-slate-900">
        <DialogHeader className="items-center text-center sm:text-center">
          <div className="w-14 h-14 rounded-full bg-emerald-100 flex items-center justify-center mb-2">
            <CheckCircle className="w-8 h-8 text-emerald-600" aria-hidden="true" />
          </div>
          <DialogTitle className="text-2xl font-bold text-[#00418d]">
            {title}
          </DialogTitle>
          <DialogDescription className="text-slate-600 text-sm pt-1">
            {message}
          </DialogDescription>
        </DialogHeader>

        {details.length > 0 && (
          <dl className="bg-slate-50 border border-slate-200 rounded-lg p-4 space-y-2 text-sm">
            {details.map((item) => (
              <div
                key={item.label}
                className="flex justify-between gap-4 border-b border-slate-100 last:border-b-0 pb-1.5 last:pb-0"
              >
                <dt className="font-medium text-slate-500">{item.label}</dt>
                <dd className="text-slate-900 font-semibold text-right break-all">
                  {item.value}
                </dd>
              </div>
            ))}
          </dl>
        )}

        <p className="text-xs text-slate-600 bg-blue-50 border border-blue-200 rounded-md px-3 py-2 text-center">
          {demoNote}
        </p>

        <DialogFooter className="sm:justify-center">
          <button
            type="button"
            onClick={() => onOpenChange(false)}
            className="w-full sm:w-auto px-8 py-2.5 rounded-md bg-[#00418d] text-white font-medium hover:bg-[#042578] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#00418d]"
          >
            Close
          </button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
