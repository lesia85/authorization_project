// общая кнопка, вид задается пропсом variant
import type { ReactNode } from 'react';

interface ButtonProps {
  variant: string;
  type?: 'button' | 'submit';
  id?: string;
  className?: string;
  loading?: boolean;
  disabled?: boolean;
  onClick?: () => void;
  ariaLabel?: string;
  ariaPressed?: boolean;
  ariaControls?: string;
  children: ReactNode;
}

export function Button(props: ButtonProps) {
  let className = 'btn btn--' + props.variant;
  if (props.loading) {
    className += ' btn--loading';
  }
  if (props.className) {
    className += ' ' + props.className;
  }

  let type: 'button' | 'submit' = 'button';
  if (props.type) {
    type = props.type;
  }

  return (
    <button
      type={type}
      className={className}
      id={props.id}
      disabled={props.disabled}
      onClick={props.onClick}
      aria-label={props.ariaLabel}
      aria-pressed={props.ariaPressed}
      aria-controls={props.ariaControls}
    >
      {props.children}
    </button>
  );
}
