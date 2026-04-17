import { useMemo, useState } from 'react';
import React from 'react';

const estacoesMock = [
  {
    id: 1,
    nome: 'Praça Central',
    bairro: 'Centro',
    capacidade: 20,
    bicicletas: [
      { id: 'CEN-001', status: 'disponível' },
      { id: 'CEN-002', status: 'em uso' },
      { id: 'CEN-003', status: 'manutenção' },
      { id: 'CEN-004', status: 'disponível' }
    ]
  },
  {
    id: 2,
    nome: 'Terminal Norte',
    bairro: 'Norte',
    capacidade: 15,
    bicicletas: [
      { id: 'NOR-001', status: 'em uso' },
      { id: 'NOR-002', status: 'disponível' },
      { id: 'NOR-003', status: 'disponível' },
      { id: 'NOR-004', status: 'manutenção' },
      { id: 'NOR-005', status: 'disponível' }
    ]
  },
  {
    id: 3,
    nome: 'Parque das Águas',
    bairro: 'Leste',
    capacidade: 25,
    bicicletas: [
      { id: 'LES-001', status: 'em uso' },
      { id: 'LES-002', status: 'em uso' },
      { id: 'LES-003', status: 'disponível' },
      { id: 'LES-004', status: 'disponível' }
    ]
  },
  {
    id: 4,
    nome: 'Avenida Sul',
    bairro: 'Sul',
    capacidade: 12,
    bicicletas: [
      { id: 'SUL-001', status: 'manutenção' },
      { id: 'SUL-002', status: 'disponível' },
      { id: 'SUL-003', status: 'disponível' }
    ]
  }
];

const traducoesStatus = {
  disponível: 'Disponível',
  'em uso': 'Em uso',
  manutenção: 'Manutenção'
};

function App() {
  const [filtroBairro, setFiltroBairro] = useState('Todos');

  const bairros = useMemo(
    () => ['Todos', ...new Set(estacoesMock.map((estacao) => estacao.bairro))],
    []
  );

  const estacoesFiltradas = useMemo(
    () =>
      filtroBairro === 'Todos'
        ? estacoesMock
        : estacoesMock.filter((estacao) => estacao.bairro === filtroBairro),
    [filtroBairro]
  );

  const resumo = useMemo(() => {
    const bicicletas = estacoesFiltradas.flatMap((estacao) => estacao.bicicletas);

    return {
      totalEstacoes: estacoesFiltradas.length,
      totalBicicletas: bicicletas.length,
      disponiveis: bicicletas.filter((bike) => bike.status === 'disponível').length,
      emUso: bicicletas.filter((bike) => bike.status === 'em uso').length,
      manutencao: bicicletas.filter((bike) => bike.status === 'manutenção').length
    };
  }, [estacoesFiltradas]);

  return (
    <main className="container">
      <header className="topo">
        <h1>Controle de Bicicletas Públicas</h1>
        <p>Visão operacional das estações da cidade (dados mockados).</p>
      </header>

      <section className="filtro">
        <label htmlFor="bairro">Filtrar por bairro:</label>
        <select
          id="bairro"
          value={filtroBairro}
          onChange={(event) => setFiltroBairro(event.target.value)}
        >
          {bairros.map((bairro) => (
            <option key={bairro} value={bairro}>
              {bairro}
            </option>
          ))}
        </select>
      </section>

      <section className="resumo-grid">
        <article>
          <h2>{resumo.totalEstacoes}</h2>
          <span>Estações</span>
        </article>
        <article>
          <h2>{resumo.totalBicicletas}</h2>
          <span>Bicicletas</span>
        </article>
        <article>
          <h2>{resumo.disponiveis}</h2>
          <span>Disponíveis</span>
        </article>
        <article>
          <h2>{resumo.emUso}</h2>
          <span>Em uso</span>
        </article>
        <article>
          <h2>{resumo.manutencao}</h2>
          <span>Em manutenção</span>
        </article>
      </section>

      <section className="estacoes-grid">
        {estacoesFiltradas.map((estacao) => (
          <article key={estacao.id} className="card-estacao">
            <h3>{estacao.nome}</h3>
            <p>
              <strong>Bairro:</strong> {estacao.bairro}
            </p>
            <p>
              <strong>Capacidade:</strong> {estacao.capacidade}
            </p>
            <p>
              <strong>Ocupação:</strong> {estacao.bicicletas.length}/{estacao.capacidade}
            </p>

            <ul>
              {estacao.bicicletas.map((bike) => (
                <li key={bike.id} className={`status-${bike.status.replace(' ', '-')}`}>
                  <span>{bike.id}</span>
                  <span>{traducoesStatus[bike.status]}</span>
                </li>
              ))}
            </ul>
          </article>
        ))}
      </section>
    </main>
  );
}

export default App;