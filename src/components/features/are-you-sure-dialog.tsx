"use client";

import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { useSystem } from "@/hooks/use-system";

export function AreYouSureDialog() {
  const { showConfirmation, setShowConfirmation, changeStability, triggerCritique } = useSystem();

  const handleConfirm = () => {
    setShowConfirmation(false);
  };

  const handleCancel = () => {
    setShowConfirmation(false);
    changeStability(-2, "hesitated on confirmation dialog");
    triggerCritique('confirmation', 'rescinded action');
  };

  return (
    <AlertDialog open={showConfirmation} onOpenChange={setShowConfirmation}>
      <AlertDialogContent className="brutalist-border brutalist-shadow">
        <AlertDialogHeader>
          <AlertDialogTitle>ARE YOU SURE?</AlertDialogTitle>
          <AlertDialogDescription>
            A high-entropy action has been flagged for review. Confirm intent to proceed.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel onClick={handleCancel} className="brutalist-button" variant="destructive">
            RESCIND
          </AlertDialogCancel>
          <AlertDialogAction onClick={handleConfirm} className="brutalist-button">
            PROCEED
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
