import Team from "../Team";
import Character from "../Character";

test("add should add character to team", () => {
  const team = new Team();
  const character = new Character("Лучник");

  team.add(character);

  expect(team.members.has(character)).toBe(true);
});

test("add should throw error if character already exists", () => {
  const team = new Team();
  const character = new Character("Лучник");

  team.add(character);

  expect(() => team.add(character)).toThrow("Character already exists in team");
});

test("addAll should add several characters without duplicates", () => {
  const team = new Team();

  const character1 = new Character("Лучник");
  const character2 = new Character("Маг");

  team.addAll(character1, character2, character1);

  expect(team.members.size).toBe(2);
});

test("toArray should convert Set to array", () => {
  const team = new Team();

  const character1 = new Character("Лучник");
  const character2 = new Character("Маг");

  team.addAll(character1, character2);

  expect(team.toArray()).toEqual([character1, character2]);
});
