export function Card({
  id,
  titulo,
  personagem,
  categoria,
  tipo,
  destaque,
  descricao
}) {
  return (
    <article className="card">

      <span className="card-id">
        Card #{id}
      </span>

      <h2>{titulo}</h2>

      <p>
        <strong>Personagem:</strong> {personagem}
      </p>

      <p>
        <strong>Categoria:</strong> {categoria}
      </p>

      <p>
        <strong>Tipo:</strong> {tipo}
      </p>

      <p className="descricao">
        {descricao}
      </p>

      {destaque && (
        <span className="destaque">
          ⭐ Card em destaque
        </span>
      )}

    </article>
  );
}