import React from 'react';

interface Produto {
  id: number;
  nome: string;
  preco: number;
  descricao: string;
  estoque: number;
  categoria: string;
}

interface TabelaProps {
  produtos: Produto[];
}

const Tabela: React.FC<TabelaProps> = ({ produtos }) => {
  return (
    <div className="w3-container w3-margin-top">
      <h2 className="w3-text-blue">Lista de Produtos</h2>
      <table className="w3-table-all w3-hoverable w3-card-4">
        <thead>
          <tr className="w3-blue">
            <th>ID</th>
            <th>Nome</th>
            <th>Descrição</th>
            <th>Categoria</th>
            <th>Estoque</th>
            <th>Preço</th>
          </tr>
        </thead>
        <tbody>
          {produtos.map(({ id, nome, descricao, categoria, estoque, preco }) => (
            <tr key={id}>
              <td>{id}</td>
              <td>{nome}</td>
              <td>{descricao}</td>
              <td>{categoria}</td>
              <td>{estoque}</td>
              <td>R$ {preco.toFixed(2)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default Tabela;
