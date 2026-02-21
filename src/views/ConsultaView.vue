<template>
    <TablaConsulta @enviar-link="recibirLink" />
    <FormularioConsulta :linkPaciente="linkSeleccionado" />
</template>

<script>
import FormularioConsulta from '@/components/FormularioConsulta.vue';
import TablaConsulta from '@/components/TablaConsulta.vue';

export default {
    components: {
        FormularioConsulta,
        TablaConsulta
    },

    data() {
        return {
            linkSeleccionado: null
        };
    },

    methods: {
        recibirLink(link) {
            this.linkSeleccionado = link;
        }
    }
};
</script>