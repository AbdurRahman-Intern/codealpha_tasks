import React from 'react';
import { AlertTriangle } from 'lucide-react';
import Modal from './Modal';
import Button from './Button';

/**
 * Reusable "are you sure?" dialog for every destructive action in the app
 * (delete project, delete task, remove member, delete comment...). Callers
 * just supply a title/message/onConfirm — no need to build a new modal
 * each time a delete button is added.
 */
const ConfirmationModal = ({
  isOpen,
  onClose,
  onConfirm,
  title = 'Are you sure?',
  message = 'This action cannot be undone.',
  confirmLabel = 'Delete',
  isLoading = false,
  variant = 'danger',
}) => {
  return (
    <Modal isOpen={isOpen} onClose={onClose} title={title} size="sm">
      <div className="flex gap-3">
        <div className="w-10 h-10 rounded-full bg-priority-urgent/10 flex items-center justify-center shrink-0">
          <AlertTriangle className="w-5 h-5 text-priority-urgent" />
        </div>
        <p className="text-sm text-ink-muted pt-1.5">{message}</p>
      </div>
      <div className="flex justify-end gap-2 mt-6">
        <Button variant="outline" onClick={onClose} disabled={isLoading}>
          Cancel
        </Button>
        <Button variant={variant} onClick={onConfirm} isLoading={isLoading}>
          {confirmLabel}
        </Button>
      </div>
    </Modal>
  );
};

export default ConfirmationModal;
