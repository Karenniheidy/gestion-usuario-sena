import apiClient from '../api/axiosConfig';

const REGISTER_URL = import.meta.env.VITE_AUTH_REGISTER_ENDPOINT;
const LOGIN_URL = import.meta.env.VITE_AUTH_LOGIN_ENDPOINT;
const RECUPERAR_URL = import.meta.env.VITE_AUTH_RECUPERAR_ENDPOINT;
const TIPO_URL = import.meta.env.VITE_USUARIO_TIPO_ENDPOINT;

export const registrarUsuarioService = async (datosFormulario, archivoFoto) => {
  const formData = new FormData();
  formData.append('identificacion', datosFormulario.identificacion);
  formData.append('nombres', datosFormulario.nombres);
  formData.append('apellidos', datosFormulario.apellidos);
  formData.append('correo', datosFormulario.correo);
  formData.append('username', datosFormulario.username);
  formData.append('tipo', datosFormulario.tipo);

  if (archivoFoto) {
    formData.append('fileFoto', archivoFoto);
  }

  const response = await apiClient.post(REGISTER_URL, formData, {
    headers: {
      'Content-Type': 'multipart/form-data',
    },
  });

  return response.data;
};

export const loginService = async (credenciales) => {
  const response = await apiClient.post(LOGIN_URL, {
    username: credenciales.username,
    password: credenciales.password,
  });

  return response.data;
};

export const recuperarPasswordService = async (correo) => {
  const response = await apiClient.post(RECUPERAR_URL, { correo });

  return response.data;
};

export const consultarTipoUsuarioService = async ({ criterio, valor }) => {
  const parametro = criterio === 'identificacion' ? 'identificacion' : 'username';

  const response = await apiClient.get(TIPO_URL, {
    params: { [parametro]: valor },
  });

  return response.data;
};
