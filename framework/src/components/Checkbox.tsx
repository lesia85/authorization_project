// галочка с подписью, например про сохранение сессии
interface CheckboxProps {
  id: string;
  label: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
}

export function Checkbox(props: CheckboxProps) {
  return (
    <div className="checkbox">
      <input
        className="checkbox__input"
        id={props.id}
        name={props.id}
        type="checkbox"
        checked={props.checked}
        onChange={(event) => {
          props.onChange(event.target.checked);
        }}
      />
      <label className="checkbox__label" htmlFor={props.id}>
        {props.label}
      </label>
    </div>
  );
}
