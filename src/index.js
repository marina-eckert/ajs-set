import Team from "./js/Team";
import Character from "./js/Character";

const team = new Team();

const bowman = new Character("Лучник");
const magician = new Character("Маг");

team.addAll(bowman, magician);

console.log(team.toArray());
