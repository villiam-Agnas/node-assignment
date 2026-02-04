function People (name, age, race, weapon) {
  this.name=name
  this.age=age
  this.race=race
  this.weapon=weapon
}

const people = [
  new People("aragorn", "87", "dunedain", "anduril"),
  new People("legolas", "2000+", "elf", "bow"),
  new People("gimli", "139", "dwarf", "axe"),
  new People("gandalf", "2000+", "maia", "glamdring"),
  new People("theoden", "71", "human", "herugrim"),
  new People("rob", "its rude to ask", "human", "grond"),
  new People("villiam", "27", "human", "whatever is close that i can use")
]

module.exports = people