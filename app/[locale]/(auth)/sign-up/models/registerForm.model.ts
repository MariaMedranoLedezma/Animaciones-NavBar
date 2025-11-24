export interface registerFormType {
    firstname: string;
    lastname: string;
    email: string;
    phone: string;
    dof: Date | undefined;
    nationality: [string, string?];
    password: string;
    confirm_password: string;
    terms: boolean;
}

export const emptyRegisterFormData: registerFormType = {
    firstname: '',
    lastname: '',
    email: '',
    phone: '',
    dof: undefined,
    nationality: ['', ''],
    password: '',
    confirm_password: '',
    terms: false,
};
