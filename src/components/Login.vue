<template>
  <div class="login-container">
    <div class="login-box">
      <h2>Iniciar Sesión</h2>

      <div class="form-group">
        <label>Usuario</label>
        <input type="text" v-model="username" />
      </div>

      <div class="form-group">
        <label>Contraseña</label>
        <input type="password" v-model="password" />
      </div>

      <div class="form-group">
        <label>Rol</label>
        <input type="text" v-model="rol" />
      </div>

      <button @click="ingresar">Ingresar</button>

      <p v-if="mensajeError" class="error">
        Usuario o contraseña incorrectos
      </p>
    </div>
  </div>
</template>

<script>
import { obtenerTokenFachada } from "@/clients/AuthClient";

export default {
  name: "LoginView",

  data() {
    return {
      username: "",
      password: "",
      mensajeError: false
    };
  },

  methods: {
    async ingresar() {

      const token = await obtenerTokenFachada(
        this.username,
        this.password
      );

      if (token) {
        localStorage.setItem("token", token);
        const tokenGuardado = localStorage.getItem("token");
        if (tokenGuardado) {
          localStorage.setItem("estaAuth", "true");
        }
        this.$router.push("/home");
      } else {
        this.mensajeError = true;
      }
    }
  }
};
</script>

<style>
.login-container {
  height: 100vh;
  display: flex;
  justify-content: center;
  align-items: center;
  background-color: #f4f4f4;
}

.login-box {
  width: 300px;
  padding: 30px;
  background-color: white;
  border: 1px solid #ccc;
  text-align: center;
}

.form-group {
  margin-bottom: 15px;
  text-align: left;
}

input {
  width: 100%;
  padding: 6px;
  margin-top: 5px;
  box-sizing: border-box;
}

button {
  width: 100%;
  padding: 8px;
  background-color: #2c3e50;
  color: white;
  border: none;
  cursor: pointer;
}

button:hover {
  background-color: #1a252f;
}

.error {
  color: red;
  margin-top: 10px;
}
</style>