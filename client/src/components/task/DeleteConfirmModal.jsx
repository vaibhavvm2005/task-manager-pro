import { Trash2 } from 'lucide-react';
import Modal from '../ui/Modal';
import Button from '../ui/Button';

/**
 * Confirmation gate before a destructive delete. Keeping this as its
 * own component (rather than inline confirm()) lets it match the
 * app's visual language and stay testable in isolation.
 */
const DeleteConfirmModal = ({ isOpen, onClose, onConfirm, taskTitle, isDeleting }) => {
  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Delete task" size="sm">
      <div className="flex gap-3">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-red-500/10">
          <Trash2 className="h-4.5 w-4.5 text-red-400" />
        </div>
        <p className="text-sm text-surface-50/70">
          Delete <span className="font-medium text-surface-50">&ldquo;{taskTitle}&rdquo;</span>?
          This can&apos;t be undone.
        </p>
      </div>
      <div className="mt-5 flex justify-end gap-2">
        <Button variant="ghost" onClick={onClose} disabled={isDeleting}>
          Cancel
        </Button>
        <Button variant="danger" onClick={onConfirm} loading={isDeleting}>
          Delete task
        </Button>
      </div>
    </Modal>
  );
};

export default DeleteConfirmModal;
