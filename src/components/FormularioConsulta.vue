<template>
  <div class="form-container">
    <h2 class="form-title">PACIENTE</h2>
    
    <div class="form-group">
      <label for="id">ID</label>
      <input type="text" id="id" v-model="paciente.id" />
    </div>

    <div class="form-group">
      <label for="nombre">Nombre</label>
      <input type="text" id="nombre" v-model="paciente.nombre" />
    </div>

    <div class="form-group">
      <label for="apellido">Apellido</label>
      <input type="text" id="apellido" v-model="paciente.apellido" />
    </div>

    <div class="form-group">
      <label for="direccion">Dirección</label>
      <input type="text" id="direccion" v-model="paciente.direccion" />
    </div>

    <div class="form-group">
      <label for="fechaNacimiento">Fecha de Nacimiento</label>
      <input type="date" id="fechaNacimiento" v-model="paciente.fechaNacimiento" class="date-input" />
    </div>
  </div>
</template>

<script>
import { consultarPorLinkFachada } from "@/clients/PacienteClient";

export default {

  props: {
    linkPaciente: String
  },

  data() {
    return {
      paciente: {
        id: '',
        nombre: '',
        apellido: '',
        direccion: '',
        fechaNacimiento: ''
      }
    };
  },

  watch: {
    async linkPaciente(nuevoLink) {
      if (nuevoLink) {
        const data = await consultarPorLinkFachada(nuevoLink);
        this.paciente = data;
      }
    }
  }
};
</script>

<style scoped>
.form-container {
  width: 400px;
  margin: 30px auto;
  font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
  display: flex;
  flex-direction: column;
}

.form-title {
  text-align: center;
  color: #0d386b;
  font-size: 26px;
  margin-bottom: 25px;
  font-weight: 700;
  letter-spacing: 1px;
}

.form-group {
  display: flex;
  flex-direction: column;
  margin-bottom: 18px;
}

label {
  color: #0d386b;
  font-size: 17px;
  margin-bottom: 6px;
  font-weight: 500;
}

input {
  width: 400px;
  box-sizing: border-box;
  border: 2px solid #0d386b;
  border-radius: 8px;
  padding: 10px 12px;
  font-size: 16px;
  outline: none;
  background-color: #ffffff;
}

input:focus {
  box-shadow: 0 0 5px rgba(13, 56, 107, 0.3);
}

.date-input {
  color: #0d386b;
  font-family: inherit;
}
</style>