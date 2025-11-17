const loginUser = (email, password, callback) => {
  // Simulando uma requisição para o servidor
  setTimeout(() => {
    console.log("Verificando usuário no banco de dados");
    callback({ email });
  }, 3000);
};

const user = loginUser("teste@gmail.com", "123456", (user) => {
  console.log(user);
});
