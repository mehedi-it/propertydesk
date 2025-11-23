'use client';

import { useState } from 'react';
import { Modal } from './modal';
import { Textarea } from './textarea';
import { Button } from './button';

export interface RejectReasonModalProps {
  open: boolean;
  onClose: () => void;
  onSubmit: (reason: string) => void;
  title?: string;
}

/** Modal with textarea for entering a rejection reason. */
export function RejectReasonModal({
  open,
  onClose,
  onSubmit,
  title = 'Rejection Reason',
}: RejectReasonModalProps) {
  const [reason, setReason] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = () => {
    const trimmed = reason.trim();
    if (!trimmed) {
      setError('Please provide a reason.');
      return;
    }
    onSubmit(trimmed);
    setReason('');
    setError('');
  };

  const handleClose = () => {
    setReason('');
    setError('');
    onClose();
  };

  return (
    <Modal open={open} onClose={handleClose} title={title}>
      <Textarea
        label="Reason"
        placeholder="Enter rejection reason…"
        value={reason}
        onChange={(e) => {
          setReason(e.target.value);
          if (error) setError('');
        }}
        error={error}
        rows={4}
      />
      <div className="flex items-center justify-end gap-3 mt-4">
        <Button variant="outline" size="sm" onClick={handleClose}>
          Cancel
        </Button>
        <Button variant="danger" size="sm" onClick={handleSubmit}>
          Submit
        </Button>
      </div>
    </Modal>
  );
}
