'use client';

import { useLoginNavigation } from '../hooks/useLoginNavigation';
import { FormContainer, InformationBlock } from '../components';

export const LoginPageClient = () => {
    const { infoScope, formScope, handleNavigation } = useLoginNavigation();

    return (
        <main className="grid lg:grid-cols-2 h-full">
            <FormContainer scope={formScope} onNavigate={handleNavigation} />
            <InformationBlock scope={infoScope} onNavigate={handleNavigation} />
        </main>
    );
};
