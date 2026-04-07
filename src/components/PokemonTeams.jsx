import { useEffect, useState } from "react";
import { IndividualCount } from "../components/IndividualCount";
import { TeamCard } from "../components/TeamCard";
import { SelectedTeam } from "../components/SelectedTeam";
import { pokemonData } from "../data/PokeList";
import styles from "../styles/PokemonTeams.module.css";

function PokemonTeams() {
  const [myTeam, setMyTeam] = useState(() => {
    const saved = localStorage.getItem("pokemonTeam");
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem("pokemonTeam", JSON.stringify(myTeam));
  }, [myTeam]);

  const handleAdd = (pokemon) => {
    setMyTeam((prev) => {
      const existing = prev.find((item) => item.pokemon.id === pokemon.id);
      if(existing){
        alert(`${pokemon.name} is already in your team!`);
        return prev;
      }
      if (existing) {
        return prev.map((item) =>
          item.pokemon.id === pokemon.id
            ? { ...item, count: item.count + 1 }
            : item,
        );
      }
      return [...prev, { pokemon, count: 1 }];
    });
  };

  const handleIncrease = (id) => {
    setMyTeam((prev) =>
      prev.map((item) =>
        item.pokemon.id === id ? { ...item, count: item.count + 1 } : item,
      ),
    );
  };

const handleDecrease = (id) => {
  setMyTeam((prev) =>
    prev.map((item) => {
      if (item.pokemon.id === id) {
        if (item.count === 1) return item;

        return { ...item, count: item.count - 1 };
      }
      return item;
    })
  );
};
  const handleRemove = (id) => {
    setMyTeam((prev) => prev.filter((item) => item.pokemon.id !== id));
  };

  return (
    <div className={styles.container}>
      <h1 className={styles.title}>Pokémon Team Manager</h1>

      <div className={styles.cardWrapper}>
        {pokemonData.map((poke) => (
          <TeamCard pokemon={poke} onAdd={handleAdd} />
        ))}
      </div>

      <SelectedTeam
        team={myTeam}
        onIncrease={handleIncrease}
        onDecrease={handleDecrease}
        onRemove={handleRemove}
      />
      <IndividualCount team={myTeam} />
    </div>
  );
}

export default PokemonTeams;
