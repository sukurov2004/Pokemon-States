import styles from "../styles/SelectedTeam.module.css";
import { PokeImage } from "../helpers/PokeImage";

export const SelectedTeam = ({ team, onIncrease, onDecrease, onRemove }) => {
  const totalPokemon = team.reduce((total, item) => total + item.count, 0);

  return (
    <div className={styles.container}>
      <h2 className={styles.title}>Your Pokémon Team</h2>
      <h1 className={styles.subtitle}>Total Pokémon: {totalPokemon}</h1>

      {team.map(({ pokemon, count }) => (
        <div key={pokemon.id} className={styles.row}>
          <div className={styles.left}>
            <PokeImage id={pokemon.id} name={pokemon.name} style={{ width: "42px" }} />
            <span className={styles.name}>{pokemon.name}</span>
          </div>

          <div className={styles.controls}>
            <button onClick={() => onDecrease(pokemon.id)} className={styles.minus}>
              -
            </button>
            <span className={styles.count}>{count}</span>
            <button onClick={() => onIncrease(pokemon.id)} className={styles.plus}>
              +
            </button>
            <button onClick={() => onRemove(pokemon.id)} className={styles.remove}>
              Remove
            </button>
          </div>
        </div>
      ))}
    </div>
  );
};