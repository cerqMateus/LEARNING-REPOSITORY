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

const getUserData = async () => {
  try {
    const user = await loginUser("teste@email.com", 123456);

    console.log("Usuário logado com sucesso");
    console.log("Dados do usuário: ", user);

    const videos = await getUserVideos();
    console.log("Vídeos do usuário: ", videos);

    const videoDetails = await getUserVideosDetails();
    console.log("Detalhes do vídeo: ", videoDetails);
  } catch (error) {
    console.error("Erro: ", error);
  }
};

getUserData();
