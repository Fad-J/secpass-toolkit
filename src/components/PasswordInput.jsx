import React, { useState } from 'react';
import CopyButton from './CopyButton';

/**
 * Field input kata sandi bergaya terminal dengan tombol teks tampil/salin/bersihkan.
 */
export default function PasswordInput({
  id = 'password-input',
  label = 'Kata Sandi Target',
  value,
  onChange,
  onClear,
  onNotify,
  placeholder = 'Ketik atau tempel kata sandi...'
}) {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <div>
      <label htmlFor={id} className="section-heading">
        {label}
      </label>
      <input
        id={id}
        type={showPassword ? 'text' : 'password'}
        className="terminal-field"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        autoComplete="off"
        autoCorrect="off"
        autoCapitalize="off"
        spellCheck={false}
      />

      <div className="input-actions-row">
        <button
          type="button"
          className="btn-text"
          onClick={() => setShowPassword((prev) => !prev)}
          aria-pressed={showPassword}
          aria-label={showPassword ? 'Sembunyikan kata sandi' : 'Tampilkan kata sandi'}
        >
          {showPassword ? 'Sembunyikan' : 'Tampilkan'}
        </button>

        <CopyButton text={value} label="Salin" onCopied={onNotify} className="btn-text" />

        {value && (
          <button
            type="button"
            className="btn-text"
            onClick={onClear}
            aria-label="Bersihkan kolom kata sandi"
          >
            Bersihkan
          </button>
        )}
      </div>
    </div>
  );
}
