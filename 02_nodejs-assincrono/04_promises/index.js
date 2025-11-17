const loginUser = (email, password) => {
  // Retorne uma promise
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const error = false;
      if (error) {
        return reject("Erro na conexão com o banco de dados");
      }

      resolve({ email, password });
    }, 3000);
  });
};

const getUserVideos = () => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      resolve(["video1", "video2", "video3"]);
    }, 2000);
  });
};

const getUserVideosDetails = () => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      resolve({ id: 1, title: "video1", duration: 360 });
    }, 2000);
  });
};

const user = loginUser("email@teste.com", "123456")
  .then((user) => {
    console.log("Usuário logado com sucesso!");
    console.log("Dados do usuário: ", user);
    return getUserVideos();
  })
  .then((videos) => {
    console.log("Vídeos do usuário: ", videos);
    return getUserVideosDetails();
  })
  .then((details) => {
    console.log("Detalhes do vídeo: ", details);
  })
  .catch((errorMessage) => {
    console.log(errorMessage);
  });
