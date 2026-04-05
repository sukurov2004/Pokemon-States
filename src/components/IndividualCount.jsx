import styles from "../styles/IndividualCount.module.css";

export const IndividualCount = ({ team }) => {
  return (
    <div className={styles.container}>
      <h2 className={styles.title}>Individual Pokémon Count</h2>

      <table className={styles.table}>
        <thead>
          <tr>
            <th>Nickname</th>
            <th>Count</th>
            <th>Label</th>
          </tr>
        </thead>
        <tbody>
          {team.map(({ pokemon, count }) => (
            <tr key={pokemon.id}>
              <td className={styles.nickname}>{pokemon.name}</td>
              <td className={styles.count}>{count}</td>
              <td className={styles.label}>Pokémon</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};