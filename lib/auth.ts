import prisma from './prisma';
import { sendEmail } from './resend-email';
import { betterAuth } from 'better-auth';
import { nextCookies } from 'better-auth/next-js';
import { prismaAdapter } from 'better-auth/adapters/prisma';
import { passwordSchema } from './validation';
import { CustomEmailVerify } from '../components/custom-emails/custom-email-verify';
import { CustomResetPassword } from '../components/custom-emails/custom-reset-password';
import { createAuthMiddleware, APIError } from 'better-auth/api';

export const auth = betterAuth({
    database: prismaAdapter(prisma, {
        provider: 'mysql',
    }),
    socialProviders: {
        google: {
            clientId: process.env.GOOGLE_CLIENT_ID!,
            clientSecret: process.env.GOOGLE_CLIENT_SECRET!,
        },
        github: {
            clientId: process.env.GITHUB_CLIENT_ID!,
            clientSecret: process.env.GITHUB_CLIENT_SECRET!,
        },
        microsoft: {
            clientId: process.env.MICROSOFT_CLIENT_ID!,
            clientSecret: process.env.MICROSOFT_CLIENT_SECRET!,
            tenantId: process.env.MICROSOFT_TENANT_ID!,
            authority: process.env.MICROSOFT_AUTHORITY!,
            prompt: 'select_account',
        },
    },
    emailAndPassword: {
        enabled: true,
        autoSignIn: false,
        requireEmailVerification: true,
        async sendResetPassword({ user, url }) {
            await sendEmail({
                to: user.email,
                subject: 'Reset your password',
                 react: CustomResetPassword({ url }),
            });
        },
    },
    emailVerification: {
        sendOnSignUp: true,
        autoSignInAfterVerification: true,
        async sendVerificationEmail({ user, url }) {
            await sendEmail({
                to: user.email,
                subject: 'Verify your email',
                react: CustomEmailVerify({ url }),
            });
        },
    },
    user: {
        additionalFields: {
            lastName: {
                type: 'string',
                input: true,
            },
            phone: {
                type: 'string',
                input: true,
            },
            birthDate: {
                type: 'date',
                input: true,
            },
            country: {
                type: 'string',
                input: true,
            },
            city: {
                type: 'string',
                input: true,
                required: false,
            },
            isMinor: {
                type: 'boolean',
                input: true,
            },
            termsAccepted: {
                type: 'boolean',
                input: true,
            },
            profileCompleted: {
                type: 'boolean',
                input: true,
            },
            role: {
                type: 'string',
                input: false,
            },
        },
    },
    hooks: {
        before: createAuthMiddleware(async (ctx) => {
            if (
                ctx.path === '/sign-up/email' ||
                ctx.path === '/reset-password' ||
                ctx.path === '/change-password'
            ) {
                const password = ctx.body.password || ctx.body.newPassword;
                const { error } = passwordSchema.safeParse(password);
                if (error) {
                    throw new APIError('BAD_REQUEST', {
                        message: 'Password not strong enough.',
                    });
                }
            }
        }),
    },
    plugins: [nextCookies()],
});

export type Session = typeof auth.$Infer.Session;
export type User = typeof auth.$Infer.Session.user;
