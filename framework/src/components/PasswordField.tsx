// поле пароля со значком глаза
import { useState } from 'react';
import { Button } from './Button';
import { TextField } from './TextField';

interface PasswordFieldProps {
  value: string;
  error: string;
  shaking: boolean;
  onChange: (value: string) => void;
  onBlur: () => void;
  onShakeEnd: () => void;
}

export function PasswordField(props: PasswordFieldProps) {
  // useState запоминает, виден пароль или скрыт
  const [visible, setVisible] = useState(false);

  let type = 'password';
  let ariaLabel = 'Показать пароль';
  if (visible) {
    type = 'text';
    ariaLabel = 'Скрыть пароль';
  }

  return (
    <TextField
      id="password"
      label="Пароль"
      type={type}
      autoComplete="current-password"
      minLength={8}
      required={true}
      hint="Минимум 8 символов, хотя бы одна буква и одна цифра"
      value={props.value}
      error={props.error}
      shaking={props.shaking}
      onShakeEnd={props.onShakeEnd}
      onChange={props.onChange}
      onBlur={props.onBlur}
      extraButton={
        <Button
          variant="icon"
          id="toggle-password"
          ariaLabel={ariaLabel}
          ariaPressed={visible}
          ariaControls="password"
          onClick={() => {
            setVisible(!visible);
          }}
        >
          {visible ? (
            /* перечеркнутый глаз, пароль сейчас виден */
            <svg
              className="icon-eye-off"
              width="22"
              height="22"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              aria-hidden="true"
              focusable="false"
            >
              <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7z" />
              <circle cx="12" cy="12" r="3" />
              <line x1="4" y1="4" x2="20" y2="20" />
            </svg>
          ) : (
            /* открытый глаз, пароль сейчас скрыт */
            <svg
              className="icon-eye"
              width="22"
              height="22"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              aria-hidden="true"
              focusable="false"
            >
              <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7z" />
              <circle cx="12" cy="12" r="3" />
            </svg>
          )}
        </Button>
      }
    />
  );
}
