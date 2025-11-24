'use client';

import {
    Form,
    FormItem,
    FormField,
    FormLabel,
    FormMessage,
    FormControl,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { motion } from 'motion/react';
import { Spinner } from '@/components/ui/spinner';
import { Checkbox } from '@/components/ui/checkbox';
import { useLoginForm } from '../hooks/useLoginForm';
import { PasswordInput } from '@/components/custom/password-input';
import { useTranslations } from 'next-intl';
import { Mail, ShieldCheck } from 'lucide-react';
import { SocialLoginButtons } from './SocialLoginButtons';

interface LoginFormProps {
    onNavigate: (path: string) => void;
}

export const LoginForm = ({ onNavigate }: LoginFormProps) => {
    const t = useTranslations('Login.Form_block');
    const { isLoading, form, onSubmit, handleSocialSignIn } = useLoginForm({
        onNavigate,
    });

    return (
        <Form {...form}>
            <form
                onSubmit={onSubmit}
                className="flex flex-col gap-y-1.5 w-full h-full"
            >
                <div className="min-h-20">
                    <FormField
                        control={form.control}
                        name="email"
                        render={({ field }) => (
                            <FormItem className="gap-1">
                                <FormLabel className="text-white">
                                    <p>{t('inputs.email.label')}</p>
                                    <span className="text-emerald-500">*</span>
                                </FormLabel>
                                <div className="relative">
                                    <FormControl>
                                        <Input
                                            {...field}
                                            type="email"
                                            placeholder={t(
                                                'inputs.email.placeholder'
                                            )}
                                            className="bg-gray-500/30 ps-9 text-white placeholder:text-white/50 border border-neutral-400/20"
                                        />
                                    </FormControl>
                                    <div className="text-neutral-300 pointer-events-none absolute start-0 inset-y-0 flex items-center justify-center ps-3">
                                        <Mail size={18} />
                                    </div>
                                </div>
                                <FormMessage className="text-xs text-red-500" />
                            </FormItem>
                        )}
                    />
                </div>
                <div className="min-h-20">
                    <FormField
                        control={form.control}
                        name="password"
                        render={({ field }) => (
                            <FormItem className="gap-1">
                                <FormLabel className="text-white">
                                    <p>{t('inputs.password.label')}</p>
                                    <span className="text-emerald-500">*</span>
                                </FormLabel>
                                <div className="relative">
                                    <FormControl>
                                        <PasswordInput
                                            {...field}
                                            placeholder={t(
                                                'inputs.password.placeholder'
                                            )}
                                            className="bg-gray-500/30 ps-9 text-white placeholder:text-white/50 border border-neutral-400/20"
                                        />
                                    </FormControl>
                                    <div className="text-neutral-300 pointer-events-none absolute start-0 inset-y-0 flex items-center justify-center ps-3">
                                        <ShieldCheck size={18} />
                                    </div>
                                </div>
                                <FormMessage className="text-xs text-red-500" />
                            </FormItem>
                        )}
                    />
                </div>

                <div className="flex justify-between">
                    <FormField
                        control={form.control}
                        name="rememberMe"
                        render={({ field }) => (
                            <FormItem className="flex flex-row items-center gap-x-2">
                                <FormControl>
                                    <Checkbox
                                        checked={field.value}
                                        onCheckedChange={field.onChange}
                                        className="border border-neutral-400/20 cursor-pointer"
                                    />
                                </FormControl>
                                <div className="space-y-1 leading-none text-gray-400">
                                    <FormLabel className="cursor-pointer">
                                        {t('labels.remember_me_label')}
                                    </FormLabel>
                                </div>
                            </FormItem>
                        )}
                    />

                    <button
                        type="button"
                        className="text-sm text-right text-gray-400 underline cursor-pointer"
                        onClick={() => onNavigate('/forgot-password')}
                    >
                        {t('labels.forgot_password_label')}
                    </button>
                </div>

                <motion.button
                    type="submit"
                    whileHover={{ y: -2 }}
                    whileTap={{ y: 2 }}
                    disabled={isLoading}
                    className={`flex justify-center items-center gap-2 bg-gradient-to-r from-emerald-400/30 via-emerald-400 to-emerald-400/30 text-white font-medium py-2 rounded-md my-1 ${isLoading ? 'cursor-not-allowed opacity-70' : 'cursor-pointer hover:shadow-xl'}`}
                >
                    {isLoading ? (
                        <>
                            <Spinner className="size-4" />
                            {t('labels.loading_login_label')}
                        </>
                    ) : (
                        t('labels.button_login_label')
                    )}
                </motion.button>
                <div className="text-sm text-center text-white">
                    <p>- {t('labels.option_label')} -</p>
                </div>
                <SocialLoginButtons
                    isLoading={isLoading}
                    handleSocialSignIn={handleSocialSignIn}
                />
            </form>
        </Form>
    );
};
