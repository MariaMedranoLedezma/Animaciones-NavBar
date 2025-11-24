'use client';

import {
    Form,
    FormItem,
    FormField,
    FormLabel,
    FormControl,
    FormMessage,
} from '@/components/ui/form';
import {
    Popover,
    PopoverContent,
    PopoverTrigger,
} from '@/components/ui/popover';
import {
    Mail,
    User,
    ShieldCheck,
    Calendar as CalendarIcon,
} from 'lucide-react';
import Link from 'next/link';
import LocationSelector from '@/components/custom/location-input';
import { cn } from '@/lib/utils';
import { Input } from '@/components/ui/input';
import { format } from 'date-fns';
import { Button } from '@/components/ui/button';
import { Switch } from '@/components/ui/switch';
import { motion } from 'motion/react';
import { Spinner } from '@/components/ui/spinner';
import { Calendar } from '@/components/ui/calendar';
import { PhoneInput } from '@/components/custom/phone-input';
import { PasswordInput } from '@/components/custom/password-input';
import { useRegisterForm } from '../hooks/useRegisterForm';
import { useTranslations } from 'next-intl';
import { SocialRegisterButton } from './SocialRegisterButton';

interface RegisterFormProps {
    onNavigate: (path: string) => void;
}

export const RegisterForm = ({ onNavigate }: RegisterFormProps) => {
    const t = useTranslations('Register.Form_block.inputs');
    const { isLoading, form, onSubmit, handleSocialSignIn } = useRegisterForm({
        onNavigate,
    });

    return (
        <Form {...form}>
            <form
                onSubmit={onSubmit}
                className="flex flex-col gap-y-1.5 w-full h-full"
            >
                <div className="grid grid-cols-1 md:grid-cols-12 gap-4 md:min-h-20 min-h-42">
                    <div className="col-span-1 md:col-span-6">
                        <FormField
                            control={form.control}
                            name="firstname"
                            render={({ field }) => (
                                <FormItem className="gap-1">
                                    <FormLabel className="text-white">
                                        <p>{t('name.label')}</p>
                                        <span className="text-emerald-300">
                                            *
                                        </span>
                                    </FormLabel>
                                    <div className="relative">
                                        <FormControl>
                                            <Input
                                                type="text"
                                                placeholder={t(
                                                    'name.placeholder'
                                                )}
                                                className="bg-gray-500/30 ps-9 text-white placeholder:text-white/50 border border-neutral-400/20"
                                                {...field}
                                            />
                                        </FormControl>
                                        <div className="text-neutral-300 pointer-events-none absolute start-0 inset-y-0 flex items-center justify-center ps-3">
                                            <User size={18} />
                                        </div>
                                    </div>
                                    <FormMessage className="text-xs text-red-500" />
                                </FormItem>
                            )}
                        />
                    </div>
                    <div className="col-span-1 md:col-span-6">
                        <FormField
                            control={form.control}
                            name="lastname"
                            render={({ field }) => (
                                <FormItem className="gap-1">
                                    <FormLabel className="text-white">
                                        <p>{t('surname.label')}</p>
                                        <span className="text-emerald-500">
                                            *
                                        </span>
                                    </FormLabel>
                                    <div className="relative">
                                        <FormControl>
                                            <Input
                                                type="text"
                                                placeholder={t(
                                                    'surname.placeholder'
                                                )}
                                                className="bg-gray-500/30 ps-9 text-white placeholder:text-white/50 border border-neutral-400/20"
                                                {...field}
                                            />
                                        </FormControl>
                                        <div className="text-neutral-300 pointer-events-none absolute start-0 inset-y-0 flex items-center justify-center ps-3">
                                            <User size={18} />
                                        </div>
                                    </div>
                                    <FormMessage className="text-xs text-red-500" />
                                </FormItem>
                            )}
                        />
                    </div>
                </div>

                <div className="min-h-20">
                    <FormField
                        control={form.control}
                        name="email"
                        render={({ field }) => (
                            <FormItem className="gap-1">
                                <FormLabel className="text-white">
                                    <p>{t('email.label')}</p>
                                    <span className="text-emerald-500">*</span>
                                </FormLabel>
                                <div className="relative">
                                    <FormControl>
                                        <Input
                                            type="email"
                                            placeholder={t('email.placeholder')}
                                            className="bg-gray-500/30 ps-9 text-white placeholder:text-white/50 border border-neutral-400/20"
                                            {...field}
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

                <div className="grid grid-cols-1 md:grid-cols-12 gap-4 md:min-h-20 min-h-42">
                    <div className="col-span-1 md:col-span-6">
                        <FormField
                            control={form.control}
                            name="phone"
                            render={({ field }) => (
                                <FormItem className="flex flex-col items-start gap-1">
                                    <FormLabel className="text-white">
                                        <p>{t('phone.label')}</p>
                                        <span className="text-emerald-500">
                                            *
                                        </span>
                                    </FormLabel>
                                    <FormControl className="w-full bg-gray-300/50 rounded-lg">
                                        <PhoneInput
                                            type="tel"
                                            defaultCountry="BO"
                                            international
                                            countryCallingCodeEditable={false}
                                            className="bg-gray-500/30 text-white placeholder:text-white/50 dark:bg-input/30"
                                            {...field}
                                        />
                                    </FormControl>
                                    <FormMessage className="text-xs text-red-500" />
                                </FormItem>
                            )}
                        />
                    </div>
                    <div className="col-span-1 md:col-span-6">
                        <FormField
                            control={form.control}
                            name="dof"
                            render={({ field }) => (
                                <FormItem className="flex flex-col gap-1">
                                    <FormLabel className="text-white">
                                        <p>{t('dof.label')}</p>
                                        <span className="text-emerald-500">
                                            *
                                        </span>
                                    </FormLabel>
                                    <Popover>
                                        <PopoverTrigger asChild>
                                            <FormControl>
                                                <Button
                                                    variant={'outline'}
                                                    className={cn(
                                                        'bg-gray-500/30 justify-start cursor-pointer text-neutral-300 hover:bg-emerald-100/95 hover:text-black dark:hover:text-white border border-neutral-400/20 dark:border-neutral-400/20',
                                                        form.formState.errors
                                                            .dof &&
                                                            'dark:border-red-500'
                                                    )}
                                                >
                                                    <CalendarIcon className="h-4 w-4" />
                                                    {field.value ? (
                                                        format(
                                                            field.value,
                                                            'PPP'
                                                        )
                                                    ) : (
                                                        <span>
                                                            {t(
                                                                'dof.placeholder'
                                                            )}
                                                        </span>
                                                    )}
                                                </Button>
                                            </FormControl>
                                        </PopoverTrigger>
                                        <PopoverContent
                                            className="w-auto p-0"
                                            align="start"
                                        >
                                            <Calendar
                                                mode="single"
                                                selected={field.value}
                                                onSelect={field.onChange}
                                                disabled={(date) =>
                                                    date > new Date()
                                                }
                                                captionLayout="dropdown"
                                            />
                                        </PopoverContent>
                                    </Popover>
                                    <FormMessage className="text-xs text-red-500" />
                                </FormItem>
                            )}
                        />
                    </div>
                </div>

                <div className="min-h-20">
                    <FormField
                        control={form.control}
                        name="nationality"
                        render={({ field }) => (
                            <FormItem>
                                <FormLabel className="text-white">
                                    <p>{t('country.label')}</p>
                                    <span className="text-emerald-500">*</span>
                                </FormLabel>
                                <div
                                    className={cn(
                                        'w-full',
                                        form.formState.errors.nationality &&
                                            '[&_button]:border-red-500 [&_button]:focus:ring-red-500 dark:[&_button]:border-red-500 dark:[&_button]:focus:ring-red-500'
                                    )}
                                >
                                    <LocationSelector
                                        country_placeholder={t(
                                            'country.placeholder'
                                        )}
                                        state_placeholder={t(
                                            'country.placeholder_state'
                                        )}
                                        onCountryChange={(country) => {
                                            delete form.formState.errors
                                                ?.nationality;
                                            form.setValue(field.name, [
                                                country?.name || '',
                                                '',
                                            ]);
                                        }}
                                        onStateChange={(state) => {
                                            form.setValue(field.name, [
                                                form.getValues(field.name)[0] ||
                                                    '',
                                                state?.name || '',
                                            ]);
                                        }}
                                    />
                                    {form.formState.errors.nationality && (
                                        <p className="text-xs text-red-500 pt-0.5">
                                            {t('country.nationality_invalid')}
                                        </p>
                                    )}
                                </div>
                            </FormItem>
                        )}
                    />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-12 gap-4 md:min-h-24 min-h-42">
                    <div className="col-span-1 md:col-span-6">
                        <FormField
                            control={form.control}
                            name="password"
                            render={({ field }) => (
                                <FormItem className="gap-1">
                                    <FormLabel className="text-white">
                                        <p>{t('password.label')}</p>
                                        <span className="text-emerald-500">
                                            *
                                        </span>
                                    </FormLabel>
                                    <div className="relative">
                                        <FormControl>
                                            <PasswordInput
                                                placeholder={t(
                                                    'password.placeholder'
                                                )}
                                                className="bg-gray-500/30 ps-9 text-white placeholder:text-white/50 border border-neutral-400/20"
                                                {...field}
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
                    <div className="col-span-1 md:col-span-6">
                        <FormField
                            control={form.control}
                            name="confirm_password"
                            render={({ field }) => (
                                <FormItem className="gap-1">
                                    <FormLabel className="text-white">
                                        <p>{t('confirm_password.label')}</p>
                                        <span className="text-emerald-500">
                                            *
                                        </span>
                                    </FormLabel>
                                    <div className="relative">
                                        <FormControl>
                                            <PasswordInput
                                                placeholder={t(
                                                    'confirm_password.placeholder'
                                                )}
                                                className="bg-gray-500/30 ps-9 text-white placeholder:text-white/50 border border-neutral-400/20"
                                                {...field}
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
                </div>

                <div className="min-h-5 pb-2">
                    <FormField
                        control={form.control}
                        name="terms"
                        render={({ field }) => (
                            <FormItem className="flex flex-row items-center justify-between">
                                <div className="space-y-0.5">
                                    <FormLabel>
                                        <p className="text-sm text-white">
                                            {t('terms.label')}
                                            <Link
                                                href="/terms"
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="text-gray-400 underline font-extrabold ps-2 pe-2"
                                            >
                                                {t('terms.terms_link')}
                                            </Link>
                                            {t('terms.and')}
                                            <Link
                                                href="/privacy"
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="text-gray-400 underline font-extrabold ps-2"
                                            >
                                                {t('terms.privacy_link')}
                                            </Link>
                                        </p>
                                    </FormLabel>
                                </div>
                                <FormControl>
                                    <Switch
                                        className="data-[state=checked]:bg-emerald-400 data-[state=unchecked]:bg-gray-600/50"
                                        checked={field.value}
                                        onCheckedChange={field.onChange}
                                        aria-readonly
                                    />
                                </FormControl>
                            </FormItem>
                        )}
                    />
                </div>

                <motion.button
                    whileHover={{ y: -2 }}
                    whileTap={{ y: 2 }}
                    type="submit"
                    disabled={isLoading}
                    className={`flex justify-center items-center gap-4 bg-gradient-to-r from-emerald-400/30 via-emerald-400 to-emerald-400/30 w-full text-white font-medium py-2 rounded-md my-1 ${isLoading ? 'cursor-not-allowed opacity-70' : 'cursor-pointer hover:shadow-xl'}`}
                >
                    {isLoading ? (
                        <>
                            <Spinner className="size-4" />

                            {t('loading_register_label')}
                        </>
                    ) : (
                        t('button_register_label')
                    )}
                </motion.button>
                <div className="text-sm text-center text-white">
                    <p>- {t('option_label')} -</p>
                </div>
                <SocialRegisterButton
                    isLoading={isLoading}
                    handleSocialSignIn={handleSocialSignIn}
                />
            </form>
        </Form>
    );
};
