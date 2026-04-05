import { PokeImage } from "../helpers/PokeImage";
import styles from "../styles/TeamCard.module.css";

export const TeamCard = ({ pokemon, onAdd }) => {
  return (
    <div className={styles.card}>
      <PokeImage id={pokemon.id} name={pokemon.name} style={{ width: "100px" }} />
      <h3 className={styles.title}>{pokemon.name}</h3>
      <button onClick={() => onAdd(pokemon)} className={styles.button}>
        Add to Team
      </button>
    </div>
  );
};