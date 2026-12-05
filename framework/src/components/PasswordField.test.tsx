// проверка поля пароля и кнопки со значком глаза
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import { PasswordField } from './PasswordField';

describe('PasswordField', () => {
  it('по умолчанию скрывает пароль и умеет его показать', async () => {
    const empty = (): void => undefined;
    // render рисует компонент, screen ищет поле и кнопку по подписи
    render(
      <PasswordField
        value="L0Litspassv0rd"
        error=""
        shaking={false}
        onChange={empty}
        onBlur={empty}
        onShakeEnd={empty}
      />,
    );
    expect(screen.getByLabelText('Пароль')).toHaveAttribute('type', 'password');
    // userEvent.click имитирует нажатие на кнопку показа пароля
    await userEvent.click(screen.getByRole('button', { name: 'Показать пароль' }));
    expect(screen.getByLabelText('Пароль')).toHaveAttribute('type', 'text');
  });
});
