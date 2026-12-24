'use server';

import { AuthError } from 'next-auth';
import { signIn, signOut } from '@/auth';
import { getDictionary } from '@/app/lib/utils/i18n';

export async function authenticate(
  _prevState: string | undefined,
  formData: FormData,
): Promise<string | undefined> {
  try {
    await signIn('credentials', {
      email: formData.get('email'),
      password: formData.get('password'),
      redirectTo: '/dashboard',
    });
  } catch (error) {
    if (error instanceof AuthError) {
      const dict = await getDictionary();
      switch (error.type) {
        case 'CredentialsSignin':
          return dict.auth.invalidCredentials;
        default:
          return dict.auth.unexpectedError;
      }
    }
    throw error;
  }
}

export async function handleSignOut() {
  await signOut({ redirectTo: '/login' });
}
