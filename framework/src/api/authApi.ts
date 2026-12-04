// фейковый запрос входа без настоящего сервера
import { checkCredentials, delay } from '../auth';

export async function loginRequest(email: string, password: string): Promise<string> {
  // await delay ждет паузу, затем идет сверка с захардкоженной парой
  await delay(800);
  if (!checkCredentials(email, password)) {
    throw new Error('Неверная почта или пароль');
  }
  return email.trim().toLowerCase();
}
