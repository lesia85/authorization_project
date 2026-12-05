// форма входа с проверкой полей и вызовом хранилища сессии
import { useState } from 'react';
import type { SyntheticEvent } from 'react';
import { useAuthStore } from '../store/authStore';
import { validateEmail, validatePassword } from '../validation';
import { Button } from './Button';
import { Checkbox } from './Checkbox';
import { PasswordField } from './PasswordField';
import { SocialButtons } from './SocialButtons';
import { TextField } from './TextField';
// import deerUrl подставляет адрес картинки после сборки, чтобы тег img мог ее показать
import deerUrl from '../assets/deer.png';

export function LoginForm(props: { initialEmail: string; onSuccess: () => void }) {
  // useState хранит текст полей, ошибки и состояние галочки между отрисовками
  const [email, setEmail] = useState(props.initialEmail);
  const [password, setPassword] = useState('');
  const [emailError, setEmailError] = useState('');
  const [passwordError, setPasswordError] = useState('');
  const [remember, setRemember] = useState(false);
  const [shakeEmail, setShakeEmail] = useState(false);
  const [shakePassword, setShakePassword] = useState(false);
  const [shakeCard, setShakeCard] = useState(false);

  // useAuthStore берет данные и действия из общего хранилища zustand
  const isLoading = useAuthStore((state) => state.isLoading);
  const noticeText = useAuthStore((state) => state.noticeText);
  const noticeType = useAuthStore((state) => state.noticeType);
  const login = useAuthStore((state) => state.login);
  const setNotice = useAuthStore((state) => state.setNotice);

  function handleEmailChange(value: string): void {
    setEmail(value);
    if (emailError) {
      setEmailError(validateEmail(value));
    }
  }

  function handlePasswordChange(value: string): void {
    setPassword(value);
    if (passwordError) {
      setPasswordError(validatePassword(value));
    }
  }

  async function handleSubmit(event: SyntheticEvent<HTMLFormElement>): Promise<void> {
    // preventDefault отменяет перезагрузку страницы, чтобы форма проверялась скриптом
    event.preventDefault();
    setNotice('', '');

    const nextEmailError = validateEmail(email);
    const nextPasswordError = validatePassword(password);
    setEmailError(nextEmailError);
    setPasswordError(nextPasswordError);

    if (nextEmailError || nextPasswordError) {
      if (nextEmailError) {
        setShakeEmail(true);
        // getElementById находит поле, focus ставит на него курсор при ошибке
        const field = document.getElementById('email');
        if (field) {
          field.focus();
        }
      } else {
        setShakePassword(true);
        const field = document.getElementById('password');
        if (field) {
          field.focus();
        }
      }
      setNotice('Исправьте ошибки в форме', 'error');
      return;
    }

    // await login ждет ответ фейкового api, не блокируя страницу
    const ok = await login(email, password, remember);
    if (ok) {
      props.onSuccess();
    } else {
      setPasswordError('Проверьте пароль');
      setShakeCard(true);
      const field = document.getElementById('password');
      if (field) {
        field.focus();
      }
    }
  }

  let cardClass = 'card';
  if (shakeCard) {
    cardClass += ' shake';
  }

  let statusClass = 'status';
  if (noticeType) {
    statusClass += ' status--' + noticeType;
  }

  let buttonText = 'Войти';
  if (isLoading) {
    buttonText = 'Входим...';
  }

  return (
    <section
      className={cardClass}
      id="login-card"
      aria-labelledby="login-title"
      onAnimationEnd={(event) => {
        if (event.target === event.currentTarget) {
          setShakeCard(false);
        }
      }}
    >
      <div className="card__heading">
        {/* картинка декоративная, поэтому alt пустой, а aria-hidden скрывает ее от скринридера */}
        <img className="mascot" src={deerUrl} width={52} height={52} alt="" aria-hidden="true" />
        <h1 className="card__title" id="login-title">
          Вход в аккаунт
        </h1>
      </div>
      <p className="card__subtitle">Введите почту и пароль</p>

      <form
        className="form"
        id="login-form"
        // noValidate отключает встроенную проверку браузера, чтобы сработала своя
        noValidate
        onSubmit={(event) => {
          void handleSubmit(event);
        }}
      >
        <TextField
          id="email"
          label="Электронная почта"
          type="email"
          inputMode="email"
          autoComplete="username"
          placeholder="name@example.com"
          required={true}
          value={email}
          error={emailError}
          shaking={shakeEmail}
          onShakeEnd={() => {
            setShakeEmail(false);
          }}
          onChange={handleEmailChange}
          onBlur={() => {
            if (email) {
              setEmailError(validateEmail(email));
            }
          }}
        />

        <PasswordField
          value={password}
          error={passwordError}
          shaking={shakePassword}
          onShakeEnd={() => {
            setShakePassword(false);
          }}
          onChange={handlePasswordChange}
          onBlur={() => {
            if (password) {
              setPasswordError(validatePassword(password));
            }
          }}
        />

        <Checkbox
          id="remember"
          label="Сохранять сессию"
          checked={remember}
          onChange={setRemember}
        />

        <Button
          variant="primary"
          type="submit"
          id="submit"
          disabled={isLoading}
          loading={isLoading}
        >
          <span className="btn__spinner" aria-hidden="true" />
          <span className="btn__text">{buttonText}</span>
        </Button>

        <p className={statusClass} id="status" role="status" aria-live="polite">
          {noticeText}
        </p>
      </form>

      <p className="divider">
        <span>или войдите через</span>
      </p>

      <SocialButtons
        onSelect={(provider) => {
          setNotice('Вход через ' + provider + ' пока не сделан', 'error');
        }}
      />
    </section>
  );
}
