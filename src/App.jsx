import React, { useEffect, useState } from "react";
import { Card } from "./card";
import cardsData from "./hellokit.json";
import "./App.css";

export default function App() {
  const [buscaId, setBuscaId] = useState("");

  // Guarda o tema atual
  const [tema, setTema] = useState(() => {
    // Tenta recuperar o tema salvo no navegador
    const temaSalvo = localStorage.getItem("tema");

    // Se existir, usa o tema salvo
    // Se não existir, começa no tema claro
    return temaSalvo || "claro";
  });

  // Salva o tema sempre que ele mudar
  useEffect(() => {
    localStorage.setItem("tema", tema);
  }, [tema]);

  // Alterna entre claro e escuro
  function alternarTema() {
    setTema((temaAtual) =>
      temaAtual === "claro" ? "escuro" : "claro"
    );
  }

  // Filtra os cards pelo ID
  const cardsFiltrados = cardsData.filter((card) => {
    // Se não digitou nada, mostra todos os cards
    if (buscaId.trim() === "") {
      return true;
    }

    // Compara o ID do card com o ID digitado
    return String(card.id) === buscaId.trim();
  });

  return (
    <div className={`landing-page tema-${tema}`}>

      {/* CABEÇALHO */}
      <header className="header">

        <h1>Coleção Hello Kitty & Friends</h1>

        <p>
          Explore e encontre os cards da sua coleção
        </p>

        {/* BOTÃO DE TEMA */}
        <button
          className="theme-button"
          onClick={alternarTema}
        >
          {tema === "claro" ? "🌙 Tela escura" : "☀️ Tela clara"}
        </button>

        {/* CAMPO DE BUSCA */}
        <div className="filter-container">

          <label htmlFor="input-id">
            Filtrar por ID do Card:
          </label>

          <input
            id="input-id"
            type="number"
            min="1"
            placeholder="Digite o ID (ex: 1, 2, 26)..."
            value={buscaId}
            onChange={(event) => setBuscaId(event.target.value)}
          />

        </div>

      </header>

      {/* CONTEÚDO PRINCIPAL */}
      <main className="cards-container">

        {cardsFiltrados.length === 0 ? (

          /* NENHUM CARD ENCONTRADO */
          <div className="empty-state">

            <h2>
              Nenhum card encontrado
            </h2>

            <p>
              Não encontramos nenhum card com o ID #{buscaId}.
            </p>

            <p>
              Tente digitar outro número de ID.
            </p>

          </div>

        ) : (

          /* LISTA DE CARDS */
          <div className="cards-grid">

            {cardsFiltrados.map((card) => (

              <Card
                key={card.id}
                id={card.id}
                titulo={card.titulo}
                personagem={card.personagem}
                categoria={card.categoria}
                tipo={card.tipo}
                destaque={card.destaque}
                descricao={card.descricao}
              />

            ))}

          </div>

        )}

      </main>

    </div>
  );
}