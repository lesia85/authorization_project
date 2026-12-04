// кнопки входа через google, яндекс и github. значки рисуются прямо в svg, без внешних файлов
import { Button } from './Button';
function GoogleIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <path
        fill="#4285F4"
        d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
      />
      <path
        fill="#34A853"
        d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
      />
      <path
        fill="#FBBC05"
        d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
      />
      <path
        fill="#EA4335"
        d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
      />
    </svg>
  );
}

function YandexIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <circle cx="12" cy="12" r="12" fill="#FC3F1D" />
      <path
        fill="#fff"
        fillRule="evenodd"
        d="M13.9 5.5h2.3v13h-2.3v-5.2L9 18.5H6.6l5.2-6.1c-1.7-.4-2.8-1.7-2.8-3.4 0-2.3 1.8-4 5-4h2.9zm0 2.1h-.7c-1.7 0-2.6.8-2.6 1.95s.9 1.95 2.6 1.95h.7V7.6z"
      />
    </svg>
  );
}

function GithubIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <path
        fill="#181717"
        d="M12 1C5.92 1 1 5.92 1 12.08c0 4.89 3.17 9.04 7.57 10.5.55.1.76-.24.76-.53 0-.26-.01-1.12-.01-2.04-2.78.5-3.5-1.17-3.72-2.25-.12-.33-.67-1.35-1.15-1.62-.39-.21-.95-.73-.01-.75.88-.02 1.51.81 1.72 1.15 1.01 1.73 2.62 1.24 3.26.95.1-.74.39-1.24.71-1.53-2.49-.28-5.11-1.25-5.11-5.55 0-1.23.44-2.23 1.15-3.02-.12-.28-.5-1.42.11-2.96 0 0 .94-.3 3.08 1.15a10.7 10.7 0 0 1 2.8-.38c.95 0 1.9.13 2.8.38 2.14-1.46 3.08-1.15 3.08-1.15.61 1.54.23 2.68.11 2.96.72.79 1.15 1.8 1.15 3.02 0 4.31-2.63 5.26-5.13 5.54.4.35.76 1.03.76 2.08 0 1.5-.01 2.71-.01 3.08 0 .29.2.64.76.53A11.1 11.1 0 0 0 23 12.08C23 5.92 18.08 1 12 1z"
      />
    </svg>
  );
}

export function SocialButtons(props: { onSelect: (provider: string) => void }) {
  return (
    <div className="social" role="group" aria-label="Войти через социальные сети">
      <Button
        variant="social"
        onClick={() => {
          props.onSelect('Google');
        }}
      >
        <GoogleIcon />
        Google
      </Button>
      <Button
        variant="social"
        onClick={() => {
          props.onSelect('Яндекс');
        }}
      >
        <YandexIcon />
        Яндекс
      </Button>
      <Button
        variant="social"
        onClick={() => {
          props.onSelect('GitHub');
        }}
      >
        <GithubIcon />
        GitHub
      </Button>
    </div>
  );
}
