'use client';

import { useRegisterNavigation } from '../hooks/useRegisterNavigation';
import { FormContainer, InformationBlock } from '../components';

export const RegisterPageClient = () => {
    const { formScope, infoScope, handleNavigation } = useRegisterNavigation();

    return (
        <main className="grid lg:grid-cols-2 h-full">
            <InformationBlock scope={infoScope} onNavigate={handleNavigation} />
            <FormContainer scope={formScope} onNavigate={handleNavigation} />
        </main>
    );
};
