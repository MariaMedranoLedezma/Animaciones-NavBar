'use client';

import {
    Form,
    FormControl,
    FormField,
    FormItem,
    FormLabel,
    FormMessage,
} from '@/components/ui/form';
import Image from 'next/image';
import { motion } from 'motion/react';
import { Button } from '@/components/ui/button';
import { Spinner } from '@/components/ui/spinner';
import { ShieldCheck } from 'lucide-react';
import { ShineBorder } from '@/components/ui/shine-border';
import { PasswordInput } from '@/components/custom/password-input';
import { useTranslations } from 'next-intl';
import { useResetPasswordForm } from '../hooks/useResetPasswordForm';
import { useResetPasswordNavigation } from '../hooks/useResetPasswordNavigation';

interface ResetPasswordPageClientProps {
    token: string;
}

const ResetPasswordPageClient = ({ token }: ResetPasswordPageClientProps) => {
    const t = useTranslations('ResetPassword.Form_block');
    const { formScope, handleNavigation } = useResetPasswordNavigation();
    const { isLoading, onSubmit, form } = useResetPasswordForm({
        token,
        handleNavigation,
    });

    return (
        <motion.div
            key={'reset-password-page'}
            ref={formScope}
            initial={{ opacity: 0, y: -400 }}
            transition={{ type: 'tween', ease: 'easeOut', duration: 0.75 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center max-w-lg min-h-[500px] w-full bg-neutral-400/20 backdrop-blur-sm rounded-lg md:p-10 p-5 flex flex-col justify-center items-center gap-y-3 border border-neutral-400/20"
        >
            <ShineBorder
                shineColor={['#01C38D', '#C8D0F5', '#3E4C8A']}
                borderWidth={1}
                duration={20}
            />

            <div className="flex flex-col items-center gap-0 5">
                <Image
                    src="/golearn-logo.png"
                    alt="GOLEARN Logo"
                    width={50}
                    height={50}
                    className="object-contain"
                    priority
                />
                <Image
                    src="/golearn-letra.png"
                    alt="GOLEARN Logo"
                    width={125}
                    height={50}
                    className="object-contain"
                    priority
                />
            </div>

            <h1 className="text-white text-3xl font-extrabold">
                {t('labels.title')}
            </h1>
            <p className="text-neutral-300">{t('labels.message')}</p>
            <Form {...form}>
                <form
                    onSubmit={onSubmit}
                    className="flex flex-col w-full h-full"
                >
                    <div className="min-h-20 mt-4">
                        <FormField
                            control={form.control}
                            name="password"
                            render={({ field }) => (
                                <FormItem className="gap-1">
                                    <FormLabel className="text-white">
                                        {t('inputs.password.label')}
                                        <span className="text-emerald-500">
                                            *
                                        </span>
                                    </FormLabel>
                                    <div className="relative">
                                        <FormControl>
                                            <PasswordInput
                                                placeholder={t(
                                                    'inputs.password.placeholder'
                                                )}
                                                {...field}
                                                className="bg-gray-500/30 ps-9 text-white placeholder:text-white/50 border border-neutral-400/20"
                                            />
                                        </FormControl>
                                        <div className="text-neutral-300 pointer-events-none absolute start-0 inset-y-0 flex items-center justify-center ps-3">
                                            <ShieldCheck size={18} />
                                        </div>
                                    </div>
                                    <FormMessage className="text-start text-xs text-red-500" />
                                </FormItem>
                            )}
                        />
                    </div>
                    <div className="min-h-20 mt-4">
                        <FormField
                            control={form.control}
                            name="confirm_password"
                            render={({ field }) => (
                                <FormItem className="gap-1">
                                    <FormLabel className="text-white">
                                        {t('inputs.repeat_password.label')}
                                        <span className="text-emerald-500">
                                            *
                                        </span>
                                    </FormLabel>
                                    <div className="relative">
                                        <FormControl>
                                            <PasswordInput
                                                placeholder={t(
                                                    'inputs.repeat_password.placeholder'
                                                )}
                                                {...field}
                                                className="bg-gray-500/30 ps-9 text-white placeholder:text-white/50 border border-neutral-400/20"
                                            />
                                        </FormControl>
                                        <div className="text-neutral-300 pointer-events-none absolute start-0 inset-y-0 flex items-center justify-center ps-3">
                                            <ShieldCheck size={18} />
                                        </div>
                                    </div>
                                    <FormMessage className="text-start text-xs text-red-500" />
                                </FormItem>
                            )}
                        />
                    </div>
                    <Button
                        type="submit"
                        disabled={isLoading}
                        className={`flex justify-center items-center mt-2 w-full gap-2 bg-gradient-to-r from-emerald-400/30 via-emerald-400 to-emerald-400/30 text-base text-white font-medium py-5 rounded-md ${isLoading ? 'cursor-not-allowed opacity-70' : 'cursor-pointer hover:shadow-xl hover:-translate-y-1 active:translate-y-1 transition-all duration-300 ease-in-out'}`}
                    >
                        {isLoading ? (
                            <>
                                <Spinner className="size-4" />
                                {t('labels.loading_label')}
                            </>
                        ) : (
                            t('labels.button_label')
                        )}
                    </Button>
                </form>
            </Form>
        </motion.div>
    );
};

export default ResetPasswordPageClient;
