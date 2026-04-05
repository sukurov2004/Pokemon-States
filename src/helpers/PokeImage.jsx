export const PokeImage = ({ id, name, style }) => {
  const imgSrc = `https://assets.pokemon.com/assets/cms2/img/pokedex/detail/${id
    .toString()
    .padStart(3, "0")}.png`;

  return <img src={imgSrc} alt={name} style={style} />;
};