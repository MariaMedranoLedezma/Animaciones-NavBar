import { toast as sonnerToast } from 'sonner';

type ToastType = 'success' | 'error' | 'warning' | 'info';

const getToastStyle = (type: ToastType) => {
    const styles = {
        success: {
            background: 'rgba(0, 31, 0, 0.6)',
            backdropFilter: 'blur(10px)',
        },
        error: {
            background: 'rgba(31, 0, 0, 0.6)',
            backdropFilter: 'blur(10px)',
        },
        warning: {
            background: 'rgba(29, 31, 0, 0.6)',
            backdropFilter: 'blur(10px)',
        },
        info: {
            background: 'rgba(0, 0, 31, 0.6)',
            backdropFilter: 'blur(10px)',
        },
    };
    return styles[type];
};

export const toast = {
    success: (message: string, description?: string) => {
        sonnerToast.success(message, {
            description,
            style: getToastStyle('success'),
        });
    },
    error: (message: string, description?: string) => {
        sonnerToast.error(message, {
            description,
            style: getToastStyle('error'),
        });
    },
    warning: (message: string, description?: string) => {
        sonnerToast.warning(message, {
            description,
            style: getToastStyle('warning'),
        });
    },
    info: (message: string, description?: string) => {
        sonnerToast.info(message, {
            description,
            style: getToastStyle('info'),
        });
    },
};
