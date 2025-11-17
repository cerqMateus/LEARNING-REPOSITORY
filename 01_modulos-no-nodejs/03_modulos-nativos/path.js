const path = require("path");
const fs = require("fs");

console.log(__filename);
console.log(__dirname);

//Pegar o nome de um arquivo

console.log("Nome do arquivo:", path.basename(__filename));

//Pegar a extensão de um arquivo

console.log("Extensão do arquivo:", path.extname(__filename));

//Criar um arquivo no diretorio atual

fs.writeFile(
  path.join(__dirname, "arquivo.txt"),
  "Criando um arquivo",
  () => {}
);
