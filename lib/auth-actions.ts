'use server';

import { auth } from './auth';
import { headers } from 'next/headers';
import { loginFormType } from '@/app/[locale]/(auth)/sign-in/schemas/loginForm.schema';
import { registerFormType } from '@/app/[locale]/(auth)/sign-up/schemas/registerForm.schema';

export const signUp = async (values: registerFormType, isMinor: boolean) => {
    const result = await auth.api.signUpEmail({
        body: {
            name: values.firstname,
            lastName: values.lastname,
            email: values.email,
            password: values.password,
            phone: values.phone,
            birthDate: values.dof,
            country: values.nationality[0],
            city: values.nationality[1] || null,
            isMinor: isMinor,
            termsAccepted: values.terms,
            profileCompleted: false,
            callbackURL: '/email-verified',
        },
    });

    return result;
};

export const signIn = async (values: loginFormType) => {
    const result = await auth.api.signInEmail({
        body: {
            email: values.email,
            password: values.password,
            rememberMe: values.rememberMe,
        },
    });

    return result;
};

export const signOut = async () => {
    const result = await auth.api.signOut({ headers: await headers() });

    return result;
};
