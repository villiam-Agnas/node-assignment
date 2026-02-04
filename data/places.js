function Places (name, size, inhabitants, weather) {
  this.name=name
  this.size=size
  this.inhabitants=inhabitants
  this.weather=weather
}

const places = [
  new Places("shire", "45000 square km", "hobbits", "usually sunny and calm"),
  new Places("rohan", "250000 square km", "rohirrim", "windy and dry"),
  new Places("mirkwood", "100000 square km", "elves", "cool and damp"),
  new Places("mordor", "150000 square km", "the dark forces", "harsh, dry and warm")
]

module.exports = places