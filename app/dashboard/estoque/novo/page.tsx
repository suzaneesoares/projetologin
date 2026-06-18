'use client';

import { useSearchParams } from 'next/navigation';
import NavBar from '@/app/components/Navbar';
import EstoqueForm from '@/app/components/formEstoque';

export default function NovoEstoquePage() {
    const searchParams = useSearchParams();
    const produtoId = searchParams.get('produtoId') || undefined;

    return (
        <>
            <NavBar />
            <EstoqueForm estoqueId={undefined} initialProdutoId={produtoId} />
        </>
    );
}
