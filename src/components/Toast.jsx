import React from 'react';

/**
 * Komponen notifikasi toast sementara dengan aria-live untuk pembaca layar.
 */
export default function Toast({ message }) {
  if (!message) {
    return null;
  }

  return (
    <div className="toast-container" role="status" aria-live="polite" aria-atomic="true">
      <div className="toast">{message}</div>
    </div>
  );
}
