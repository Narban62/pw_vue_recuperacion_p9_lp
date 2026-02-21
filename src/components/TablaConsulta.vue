<template>
  <div class="table-container">
    <table class="data-table">
      <thead>
        <tr>
          <th>ID</th>
          <th>Nombre</th>
          <th>Apellido</th>
          <th>Fecha de Nacimiento</th>
          <th>Acción</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="item in pacientes" :key="item.id">
          <td>{{ item.id }}</td>
          <td>{{ item.nombre }}</td>
          <td>{{ item.apellido }}</td>
          <td>{{ item.fechaNacimiento }}</td>
          <td>
            <button class="action-button" @click="verRegistro(item.links[0].href)">
              Ver
            </button>
          </td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

<script>
import { consultarTodosFachada } from "@/clients/PacienteClient";

export default {
  data() {
    return {
      pacientes: []
    };
  },

  methods: {
    async obtenerDatosDeApi() {
      const data = await consultarTodosFachada();
      this.pacientes = data;
    },

    verRegistro(link) {
      this.$emit("enviar-link", link);
    }
  },

  mounted() {
    this.obtenerDatosDeApi();
  }
};
</script>

<style scoped>
.table-container {
  width: 900px;
  margin: 40px auto;
}

.data-table {
  width: 900px;
  border-collapse: collapse;
  font-family: sans-serif;
}

.data-table th,
.data-table td {
  border: 1px solid #333333;
  padding: 12px;
  text-align: center;
}

.data-table th {
  color: #31669c;
  font-size: 18px;
}

.data-table td {
  color: #6a96c1;
  font-size: 17px;
}

.action-button {
  background: red;
  color: #ffffff;
  border: 1px solid #7a1212;
  border-radius: 4px;
  padding: 6px 22px;
  cursor: pointer;
}

.action-button:hover {
  background: #a61d1d;
}
</style>