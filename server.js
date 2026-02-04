const http = require("http")
const url = require("url")
const fs = require("fs")
const people = require("./data/people.js")
const places = require("./data/places.js")

const nav = () => {
  return`<nav>
  <a href="/">Home</a>
  <a href="/places">Places</a>
  <a href="/people">People</a>
  <a href="/about">About</a>
  <a href="/facts">Facts</a>
  </nav>`
}

http.createServer((req, res) => {
  const path = req.url
  let fullPath = url.parse(path, true)
  let queries = fullPath.query
  let urlPath = fullPath.pathname
  res.writeHead(200, "everything is good on this server", {"Content-type": "text/html"})
  res.write(nav())

  if(urlPath === "/") {
    res.write("<h1>Welcome to this page about LOTR</h1>")
    res.write("<div><p>On this page oyu will be able to read about a few people in the LOTR and some of the places in middle earth!</p></div>")
    res.write("<div><p>you can also read about some fun/iteresting facts about the LOTR!</p></div>")
    res.write("<div><p>And as per usual.....</p></div>")
    res.write("<div><h2>No admittance except on party business!</h2></div>")
    res.end()
  } else if(urlPath === "/places") {
    res.write("<h1>Places in middle earth</h1>")
    res.write("<div><p>Here you can read about a few places in middle earth.</p></div>")
    places.forEach(place => {
      res.write(`<div><a href="/places?places=${place.name}">${place.name}</a></div>`)
    })

    if (queries.places) {
      const search = places.find(s => s.name === queries.places)
      res.write(`<div>
        <h2>Name: ${search.name}</h2>
        <p>Size: ${search.size}</p>
        <p>Inhabitants: ${search.inhabitants}</p>
        <p>Usual Weather: ${search.weather}</p>
        </div>`)
    }
    res.end()
  } else if(urlPath === "/people") {
    res.write("<h1>People in middle earth</h1>")
    res.write("<div><p>Here you can read about a few people in middle earth.</p></div>")
    people.forEach(person => {
      res.write(`<div><a href="/people?person=${person.name}">${person.name}</a></div>`)
    })

    if (queries.person) {
      const result = people.find(p => p.name === queries.person)
      res.write(`<div>
        <h2>Name: ${result.name}</h2>
        <p>Age: ${result.age}</p>
        <p>Race: ${result.race}</p>
        <p>Weapon: ${result.weapon}</p>
        </div>`)
    }
    res.end()
  } else if(urlPath === "/about") {
    res.write("<h1>About this website</h1>")
    fs.readFile("./data/about.txt", (err, data) => {
      if(err) {
        res.write("something went wrong")
        return
      } else {
        res.write(data)
        res.end()
      }
    })

  } else if(urlPath === "/facts") {
    res.write("<h1>Random LOTR facts</h1>")
    fs.readFile("./data/facts.html", (err, data) => {
      if(err) {
        res.write("something went wrong")
        return
      } else {
        res.write(data)
        res.end()
      }
    })
  }
}).listen(3030, () => console.log("listening on port 3030"))
