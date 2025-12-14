#!/usr/bin/env node
//run command: run-cli-tool
import yargs from "yargs";
const { argv } = yargs(process.argv);
const printFiveMoves = async (pokemonName) => {
  const res = await fetch(`https://pokeapi.co/api/v2/pokemon/${pokemonName}`);
  const pokemon = await res.json();
  const moves = pokemon.moves.map(({ move }) => move.name);
  console.log(moves.slice(0, 5));
};

printFiveMoves(argv.pokemon);
