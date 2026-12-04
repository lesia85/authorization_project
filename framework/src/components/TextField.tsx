// текстовое поле с подписью, подсказкой и текстом ошибки
import type { ReactNode } from 'react';

interface TextFieldProps {
  id: string;
  label: string;
  type: string;
  value: string;
  error: string;
  hint?: string;
  shaking?: boolean;
  required?: boolean;
  placeholder?: string;
  autoComplete?: string;
  inputMode?: 'email' | 'text';
  minLength?: number;
  extraButton?: ReactNode;
  onChange: (value: string) => void;
  onBlur: () => void;
  onShakeEnd?: () => void;
}

export function TextField(props: TextFieldProps) {
  let describedBy = props.id + '-error';
  if (props.hint) {
    describedBy = props.id + '-hint ' + describedBy;
  }

  let inputClass = 'field__input';
  if (props.shaking) {
    inputClass += ' shake';
  }

  const input = (
    <input
      id={props.id}
      name={props.id}
      className={inputClass}
      type={props.type}
      value={props.value}
      required={props.required}
      placeholder={props.placeholder}
      autoComplete={props.autoComplete}
      inputMode={props.inputMode}
      minLength={props.minLength}
      // aria-invalid помечает поле, если есть ошибка
      aria-invalid={props.error ? 'true' : 'false'}
      // aria-describedby связывает поле с подсказкой и ошибкой для скринридера
      aria-describedby={describedBy}
      onChange={(event) => {
        props.onChange(event.target.value);
      }}
      onBlur={props.onBlur}
      onAnimationEnd={props.onShakeEnd}
    />
  );

  return (
    <div className="field">
      <label className="field__label" htmlFor={props.id}>
        {props.label}
      </label>
      {props.extraButton ? (
        <div className="field__row">
          {input}
          {props.extraButton}
        </div>
      ) : (
        input
      )}
      {props.hint ? (
        <p className="field__hint" id={props.id + '-hint'}>
          {props.hint}
        </p>
      ) : null}
      <p className="field__error" id={props.id + '-error'} aria-live="polite">
        {props.error}
      </p>
    </div>
  );
}
