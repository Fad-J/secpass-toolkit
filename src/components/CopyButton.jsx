import React, { useEffect, useRef, useState } from 'react';

/**
 * Tombol salin ke papan klip tanpa ikon emoji; indikator kembali normal setelah 2 detik.
 */
export default function CopyButton({ text, label = 'Salin', onCopied, className = 'btn' }) {
  const [copied, setCopied] = useState(false);
  const timerRef = useRef(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) {
        clearTimeout(timerRef.current);
      }
    };
  }, []);

  const handleCopy = async () => {
    if (!text) return;

    try {
      if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
        await navigator.clipboard.writeText(text);
      } else {
        const textarea = document.createElement('textarea');
        textarea.value = text;
        textarea.setAttribute('readonly', '');
        textarea.style.position = 'absolute';
        textarea.style.left = '-9999px';
        document.body.appendChild(textarea);
        textarea.select();
        document.execCommand('copy');
        document.body.removeChild(textarea);
      }

      setCopied(true);
      if (typeof onCopied === 'function') {
        onCopied('Tersalin ke papan klip');
      }

      if (timerRef.current) {
        clearTimeout(timerRef.current);
      }
      timerRef.current = setTimeout(() => {
        setCopied(false);
      }, 2000);
    } catch {
      if (typeof onCopied === 'function') {
        onCopied('Gagal menyalin teks ke papan klip');
      }
    }
  };

  return (
    <button
      type="button"
      className={className}
      onClick={handleCopy}
      disabled={!text}
      aria-live="polite"
    >
      {copied ? 'Tersalin' : label}
    </button>
  );
}
