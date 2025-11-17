const fs = require("fs");
const path = require("path");

//Criar uma pasta em um diretorio
fs.mkdir(path.join(__dirname, "newFolder"), () => {});

//Criar um arquivo na pasta criada
fs.writeFile(
  path.join(__dirname, "newFolder", "arquivo.txt"),
  "Criando um arquivo",
  () => {}
);

//Adicionar conteudo ao arquivo criado
fs.appendFile(
  path.join(__dirname, "newFolder", "arquivo.txt"),
  "Adicionando conteudo ao arquivo",
  () => {}
);

//Ler um arquivo
fs.readFile(
  path.join(__dirname, "newFolder", "arquivo.txt"),
  "utf8",
  (err, data) => {
    console.log(data);
  }
);
