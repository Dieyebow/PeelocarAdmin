<template>
  <div class="autoecoles-view">
    <div class="page-header">
      <div>
        <h1 class="page-title">Auto-écoles</h1>
        <p class="page-subtitle">Gérez toutes vos auto-écoles partenaires</p>
      </div>
      <v-btn
        color="primary"
        prepend-icon="mdi-plus"
        size="large"
        @click="showCreateDialog = true"
      >
        Nouvelle auto-école
      </v-btn>
    </div>

    <!-- Stats Cards -->
    <div class="stats-row">
      <v-card class="stat-card" elevation="0">
        <div class="stat-icon" style="background: linear-gradient(135deg, #667eea 0%, #764ba2 100%)">
          <v-icon color="white">mdi-car</v-icon>
        </div>
        <div class="stat-content">
          <div class="stat-label">Total Auto-écoles</div>
          <div class="stat-value">{{ totalAutoEcoles }}</div>
        </div>
      </v-card>

      <v-card class="stat-card" elevation="0">
        <div class="stat-icon" style="background: linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)">
          <v-icon color="white">mdi-account-group</v-icon>
        </div>
        <div class="stat-content">
          <div class="stat-label">Total Élèves</div>
          <div class="stat-value">{{ totalEleves }}</div>
        </div>
      </v-card>

      <v-card class="stat-card" elevation="0">
        <div class="stat-icon" style="background: linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)">
          <v-icon color="white">mdi-map-marker</v-icon>
        </div>
        <div class="stat-content">
          <div class="stat-label">Régions actives</div>
          <div class="stat-value">{{ activeRegions }}</div>
        </div>
      </v-card>
    </div>

    <!-- Filters and Search -->
    <v-card class="filter-card" elevation="0">
      <div class="filter-row">
        <v-text-field
          v-model="search"
          prepend-inner-icon="mdi-magnify"
          label="Rechercher une auto-école..."
          variant="outlined"
          density="compact"
          hide-details
          clearable
          class="search-field"
        ></v-text-field>

        <v-select
          v-model="selectedRegion"
          :items="regions"
          label="Région"
          variant="outlined"
          density="compact"
          hide-details
          clearable
          class="region-select"
        ></v-select>

        <v-btn
          icon="mdi-refresh"
          variant="text"
          @click="loadAutoEcoles"
        ></v-btn>
      </div>
    </v-card>

    <!-- Auto-écoles Table -->
    <v-card class="table-card" elevation="0">
      <v-data-table
        :headers="headers"
        :items="filteredAutoEcoles"
        :loading="loading"
        :items-per-page="10"
        class="autoecoles-table"
      >
        <template v-slot:item.nom="{ item }">
          <div class="autoecole-name">
            <v-avatar color="primary" size="32">
              <span class="text-white">{{ getInitials(item.nom) }}</span>
            </v-avatar>
            <span class="ml-3">{{ item.nom }}</span>
          </div>
        </template>

        <template v-slot:item.region="{ item }">
          <v-chip color="primary" variant="tonal" size="small">
            {{ item.region }}
          </v-chip>
        </template>

        <template v-slot:item.nbEleves="{ item }">
          <v-chip :color="item.nbEleves > 50 ? 'success' : 'warning'" variant="tonal">
            {{ item.nbEleves || 0 }} élèves
          </v-chip>
        </template>

        <template v-slot:item.createdAt="{ item }">
          {{ formatDate(item.createdAt) }}
        </template>

        <template v-slot:item.actions="{ item }">
          <v-btn
            icon="mdi-eye"
            variant="text"
            size="small"
            color="primary"
            @click="viewAutoEcole(item)"
          ></v-btn>
          <v-btn
            icon="mdi-pencil"
            variant="text"
            size="small"
            color="success"
            @click="editAutoEcole(item)"
          ></v-btn>
          <v-btn
            icon="mdi-delete"
            variant="text"
            size="small"
            color="error"
            @click="deleteAutoEcole(item)"
          ></v-btn>
        </template>
      </v-data-table>
    </v-card>

    <!-- Create/Edit Dialog -->
    <v-dialog v-model="showCreateDialog" max-width="600px">
      <v-card>
        <v-card-title class="dialog-title">
          {{ editMode ? 'Modifier l\'auto-école' : 'Nouvelle auto-école' }}
        </v-card-title>

        <v-card-text class="pt-4">
          <v-form ref="form" v-model="valid">
            <v-text-field
              v-model="formData.nom"
              label="Nom de l'auto-école"
              variant="outlined"
              :rules="[rules.required]"
              prepend-inner-icon="mdi-car"
            ></v-text-field>

            <v-text-field
              v-model="formData.nomAdmin"
              label="Nom de l'administrateur"
              variant="outlined"
              :rules="[rules.required]"
              prepend-inner-icon="mdi-account"
            ></v-text-field>

            <v-text-field
              v-model="formData.tel"
              label="Téléphone"
              variant="outlined"
              :rules="[rules.required, rules.phone]"
              prepend-inner-icon="mdi-phone"
              type="tel"
            ></v-text-field>

            <v-select
              v-model="formData.region"
              :items="regions"
              label="Région"
              variant="outlined"
              :rules="[rules.required]"
              prepend-inner-icon="mdi-map-marker"
            ></v-select>

            <v-textarea
              v-model="formData.adresse"
              label="Adresse"
              variant="outlined"
              rows="2"
              prepend-inner-icon="mdi-map"
            ></v-textarea>
          </v-form>
        </v-card-text>

        <v-card-actions>
          <v-spacer></v-spacer>
          <v-btn
            variant="text"
            @click="closeDialog"
          >
            Annuler
          </v-btn>
          <v-btn
            color="primary"
            variant="elevated"
            :loading="saving"
            :disabled="!valid"
            @click="saveAutoEcole"
          >
            {{ editMode ? 'Modifier' : 'Créer' }}
          </v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>
  </div>
</template>

<script>
import { ref, computed, onMounted } from 'vue';
import axios from 'axios';

export default {
  name: 'AutoEcolesView',

  setup() {
    const loading = ref(false);
    const saving = ref(false);
    const showCreateDialog = ref(false);
    const editMode = ref(false);
    const valid = ref(false);
    const search = ref('');
    const selectedRegion = ref(null);

    const autoEcoles = ref([]);
    const totalEleves = ref(0);

    const regions = ref([
      'Dakar', 'Diourbel', 'Fatick', 'Kaffrine', 'Kaolack',
      'Kédougou', 'Kolda', 'Louga', 'Matam', 'Saint-Louis',
      'Sédhiou', 'Tambacounda', 'Thiès', 'Ziguinchor'
    ]);

    const headers = ref([
      { title: 'Nom', key: 'nom', align: 'start' },
      { title: 'Administrateur', key: 'nomAdmin' },
      { title: 'Téléphone', key: 'tel' },
      { title: 'Région', key: 'region' },
      { title: 'Élèves', key: 'nbEleves' },
      { title: 'Date création', key: 'createdAt' },
      { title: 'Actions', key: 'actions', sortable: false, align: 'center' }
    ]);

    const formData = ref({
      nom: '',
      nomAdmin: '',
      tel: '',
      region: '',
      adresse: ''
    });

    const rules = {
      required: value => !!value || 'Ce champ est requis',
      phone: value => /^(77|78|76|75|70)\d{7}$/.test(value) || 'Numéro invalide (ex: 771234567)'
    };

    const totalAutoEcoles = computed(() => autoEcoles.value.length);

    const activeRegions = computed(() => {
      return new Set(autoEcoles.value.map(ae => ae.region)).size;
    });

    const filteredAutoEcoles = computed(() => {
      let result = autoEcoles.value;

      if (search.value) {
        const searchLower = search.value.toLowerCase();
        result = result.filter(ae =>
          ae.nom?.toLowerCase().includes(searchLower) ||
          ae.nomAdmin?.toLowerCase().includes(searchLower) ||
          ae.tel?.includes(searchLower)
        );
      }

      if (selectedRegion.value) {
        result = result.filter(ae => ae.region === selectedRegion.value);
      }

      return result;
    });

    const loadAutoEcoles = async () => {
      loading.value = true;
      try {
        axios.defaults.headers.common['Authorization'] = localStorage.token;
        const response = await axios.get('https://autoecole.mojay.pro/get/datas/autoecoles');

        if (response.data.autoecoles) {
          autoEcoles.value = response.data.autoecoles;

          // Calculate total students
          totalEleves.value = autoEcoles.value.reduce((sum, ae) => sum + (ae.nbEleves || 0), 0);
        }
      } catch (error) {
        console.error('Erreur chargement auto-écoles:', error);
      } finally {
        loading.value = false;
      }
    };

    const saveAutoEcole = async () => {
      saving.value = true;
      try {
        axios.defaults.headers.common['Authorization'] = localStorage.token;

        if (editMode.value) {
          // TODO: Implement update
          console.log('Update:', formData.value);
        } else {
          const response = await axios.post('https://autoecole.mojay.pro/create/autoecole', formData.value);
          console.log('Créé:', response.data);
        }

        await loadAutoEcoles();
        closeDialog();
      } catch (error) {
        console.error('Erreur sauvegarde:', error);
      } finally {
        saving.value = false;
      }
    };

    const viewAutoEcole = (autoEcole) => {
      console.log('Voir:', autoEcole);
    };

    const editAutoEcole = (autoEcole) => {
      editMode.value = true;
      formData.value = { ...autoEcole };
      showCreateDialog.value = true;
    };

    const deleteAutoEcole = (autoEcole) => {
      console.log('Supprimer:', autoEcole);
    };

    const closeDialog = () => {
      showCreateDialog.value = false;
      editMode.value = false;
      formData.value = {
        nom: '',
        nomAdmin: '',
        tel: '',
        region: '',
        adresse: ''
      };
    };

    const getInitials = (name) => {
      return name?.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2) || 'AE';
    };

    const formatDate = (date) => {
      if (!date) return '-';
      return new Date(date).toLocaleDateString('fr-FR');
    };

    onMounted(() => {
      loadAutoEcoles();
    });

    return {
      loading,
      saving,
      showCreateDialog,
      editMode,
      valid,
      search,
      selectedRegion,
      autoEcoles,
      totalAutoEcoles,
      totalEleves,
      activeRegions,
      regions,
      headers,
      formData,
      rules,
      filteredAutoEcoles,
      loadAutoEcoles,
      saveAutoEcole,
      viewAutoEcole,
      editAutoEcole,
      deleteAutoEcole,
      closeDialog,
      getInitials,
      formatDate
    };
  }
};
</script>

<style scoped>
.autoecoles-view {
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

.stats-row {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 20px;
}

.stat-card {
  padding: 20px;
  border-radius: 12px;
  border: 1px solid #e5e7eb;
  display: flex;
  align-items: center;
  gap: 16px;
}

.stat-icon {
  width: 48px;
  height: 48px;
  border-radius: 10px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.stat-content {
  flex: 1;
}

.stat-label {
  font-size: 13px;
  color: #6b7280;
  margin-bottom: 4px;
}

.stat-value {
  font-size: 24px;
  font-weight: 700;
  color: #1f2937;
}

.filter-card {
  padding: 20px;
  border-radius: 12px;
  border: 1px solid #e5e7eb;
}

.filter-row {
  display: flex;
  gap: 16px;
  align-items: center;
}

.search-field {
  flex: 1;
  max-width: 400px;
}

.region-select {
  width: 200px;
}

.table-card {
  border-radius: 12px;
  border: 1px solid #e5e7eb;
  overflow: hidden;
}

.autoecole-name {
  display: flex;
  align-items: center;
}

.dialog-title {
  font-size: 20px;
  font-weight: 600;
  padding: 24px 24px 16px;
}
</style>
