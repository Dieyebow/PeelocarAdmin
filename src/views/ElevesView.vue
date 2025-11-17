<template>
  <div class="eleves-view">
    <div class="page-header">
      <div>
        <h1 class="page-title">Élèves</h1>
        <p class="page-subtitle">Liste de tous les élèves inscrits</p>
      </div>
    </div>

    <!-- Table -->
    <v-card class="table-card" elevation="0">
      <v-data-table
        :headers="headers"
        :items="eleves"
        :loading="loading"
        :items-per-page="15"
      >
        <template v-slot:item.fullname="{ item }">
          <div class="student-name">
            <v-avatar color="primary" size="32">
              <span class="text-white">{{ getInitials(item.raw.fullname) }}</span>
            </v-avatar>
            <span class="ml-3">{{ item.raw.fullname }}</span>
          </div>
        </template>
      </v-data-table>
    </v-card>
  </div>
</template>

<script>
import { ref, onMounted } from 'vue';
import axios from 'axios';

export default {
  name: 'ElevesView',
  setup() {
    const loading = ref(false);
    const eleves = ref([]);

    const headers = ref([
      { title: 'Nom complet', key: 'fullname' },
      { title: 'Téléphone', key: 'tel' },
      { title: 'Auto-école', key: 'name_autoecole' },
      { title: 'Date création', key: 'created_at' }
    ]);

    const loadEleves = async () => {
      loading.value = true;
      try {
        axios.defaults.headers.common['Authorization'] = localStorage.token;
        const response = await axios.get('https://autoecole.mojay.pro/get/list/eleves');
        if (response.data.eleves) {
          eleves.value = response.data.eleves;
        }
      } catch (error) {
        console.error('Erreur:', error);
      } finally {
        loading.value = false;
      }
    };

    const getInitials = (name) => {
      if (!name || typeof name !== 'string') return 'E';
      return name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2) || 'E';
    };

    onMounted(() => {
      loadEleves();
    });

    return {
      loading,
      eleves,
      headers,
      getInitials
    };
  }
};
</script>

<style scoped>
.eleves-view {
  display: flex;
  flex-direction: column;
  gap: 24px;
}

.page-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.page-title {
  font-size: 28px;
  font-weight: 700;
  color: #1f2937;
  margin: 0 0 4px;
}

.page-subtitle {
  font-size: 14px;
  color: #6b7280;
  margin: 0;
}

.table-card {
  border-radius: 12px;
  border: 1px solid #e5e7eb;
  overflow: hidden;
}

.student-name {
  display: flex;
  align-items: center;
}
</style>
