const http = require("http");



//la deestructuration 
const {add , substract} = require ('./math'); // POUR LA METHODE COMMOMJS

// pour la methode ES6
//import { addition,soustraction } from "./operation.js";

//la creation d'un server http basique
const server = http.createServer((req, res) => {
  res.statusCode = 200;
  res.setHeader("Content-Type", "text/plain");
  res.end(`Operations !\n 5 + 3 =${add(5,3)}\n 5 - 3 = ${substract(5,3)}`);
});
// le serveur ecoute au port 3000
server.listen(3000, () => {
  console.log("server running at http://localhost:3000/");
});
