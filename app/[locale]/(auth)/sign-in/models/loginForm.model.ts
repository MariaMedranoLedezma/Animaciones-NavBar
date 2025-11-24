export interface LoginFormData {
    email: string;
    password: string;
    rememberMe?: boolean;
}

export const emptyLoginFormData: LoginFormData = {
    email: '',
    password: '',
    rememberMe: false,
};
