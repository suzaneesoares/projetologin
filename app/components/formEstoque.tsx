'use client';

import { useEstoque } from "../hooks/useEstoque";
import { useProdutos } from "../hooks/useProduto";
import '@/app/formStyle.css'
import { useEffect } from "react";

export default function EstoqueForm({ estoqueId, initialProdutoId }: { estoqueId?: number, initialProdutoId?: string }) {
    const {
        salvar, buscarEstoquePorId,
        localizacao, setLocalizacao, quantidade, setQuantidade, idProduto, setIdProduto,
        editandoId, loading
    } = useEstoque(initialProdutoId);

    const { produtos, listarProdutos } = useProdutos();

    // 1. Carrega os produtos e busca o estoque se houver um estoqueId
    useEffect(() => {
        listarProdutos();

        if (estoqueId) {
            buscarEstoquePorId(estoqueId);
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [estoqueId]);

    // 2. Sincronização imediata: Se veio do dashboard, encontra o produto dono do estoque
    // e já pré-seleciona no select antes mesmo da API de estoque terminar de carregar
    useEffect(() => {
        if (estoqueId && produtos.length > 0) {
            const produtoDonoDoEstoque = produtos.find(p => p.estoque?.id === Number(estoqueId));
            if (produtoDonoDoEstoque && !idProduto) {
                setIdProduto(produtoDonoDoEstoque.id!.toString());
            }
        }
    }, [estoqueId, produtos, idProduto, setIdProduto]);

    if (loading) return <p style={{ textAlign: 'center', marginTop: '20px' }}>Carregando estoque...</p>;

    const produtosFiltrados = produtos;
    const mostrarMensagemVazio = produtosFiltrados.length === 0;

    return (
        <div className="login-container" style={{ padding: '20px', minHeight: '100vh' }}>
            <div className="login-card" style={{ width: '100%', maxWidth: '500px', marginBottom: '30px' }}>
                <h1>{editandoId ? 'Atualizar Estoque' : 'Adicionar Estoque'}</h1>

                <form onSubmit={salvar}>
                    {/* Select de Produtos */}
                    <div className="input-group">
                        <select
                            className="input-field"
                            value={idProduto}
                            onChange={e => setIdProduto(e.target.value)}
                            required
                            disabled={mostrarMensagemVazio}
                            style={{ backgroundColor: mostrarMensagemVazio ? '#f0f0f0' : '#fff' }}
                        >
                            {mostrarMensagemVazio ? (
                                <option value="" disabled>Nenhum produto cadastrado</option>
                            ) : (
                                <>
                                    <option value="" disabled>Selecione um Produto</option>
                                    {produtosFiltrados.map(p => (
                                        <option
                                            key={p.id}
                                            value={p.id?.toString()}
                                            disabled={Boolean(!estoqueId && p.estoque?.id && p.id?.toString() !== idProduto)}
                                        >
                                            {p.nome} {p.estoque && !estoqueId && p.id?.toString() !== idProduto ? '(já tem estoque)' : ''}
                                        </option>
                                    ))}
                                </>
                            )}
                        </select>
                    </div>

                    <div className="input-group">
                        <input type="text" placeholder="Localização (Ex: Prateleira A)" className="input-field"
                            value={localizacao} onChange={e => setLocalizacao(e.target.value)} required />
                    </div>

                    <div className="input-group">
                        <input type="number" placeholder="Quantidade" className="input-field"
                            value={quantidade} onChange={e => setQuantidade(e.target.value)} required />
                    </div>

                    <button type="submit" className="btn-login" style={{ backgroundColor: '#28a745' }}>
                        {editandoId ? 'Atualizar Estoque' : 'Salvar Estoque'}
                    </button>
                </form>
            </div>
        </div>
    );
}