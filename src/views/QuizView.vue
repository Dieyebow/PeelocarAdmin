<template>
  <div class="quiz-view">
    <!-- Header Section -->
    <div class="page-header">
      <div class="header-content">
        <div class="header-text">
          <h1 class="page-title">Quiz & Examens</h1>
          <p class="page-subtitle">Créez et gérez vos questionnaires de code de la route</p>
        </div>
        <div class="header-stats">
          <div class="stat-chip">
            <v-icon size="20" color="#6C5DD3">mdi-check-circle</v-icon>
            <span>{{ quizzes.length }} Quiz actifs</span>
          </div>
          <div class="stat-chip">
            <v-icon size="20" color="#10b981">mdi-account-group</v-icon>
            <span>{{ totalParticipants }} Participants</span>
          </div>
        </div>
      </div>
      <v-btn
        color="#6C5DD3"
        size="large"
        class="create-btn"
        @click="openCreateDialog"
      >
        <v-icon left>mdi-plus</v-icon>
        Créer un quiz
      </v-btn>
    </div>

    <!-- Filters & Search -->
    <div class="filters-section">
      <v-text-field
        v-model="search"
        prepend-inner-icon="mdi-magnify"
        placeholder="Rechercher un quiz..."
        variant="outlined"
        density="comfortable"
        hide-details
        class="search-field"
        clearable
      ></v-text-field>

      <div class="filter-chips">
        <v-chip
          v-for="filter in filters"
          :key="filter.value"
          :color="selectedFilter === filter.value ? '#6C5DD3' : 'default'"
          :variant="selectedFilter === filter.value ? 'flat' : 'outlined'"
          @click="selectedFilter = filter.value"
          class="filter-chip"
        >
          {{ filter.label }}
        </v-chip>
      </div>
    </div>

    <!-- Quiz Grid -->
    <div class="quiz-grid">
      <div
        v-for="quiz in filteredQuizzes"
        :key="quiz.id"
        class="quiz-card"
        @click="openQuizDetails(quiz)"
      >
        <div class="quiz-card-header" :style="{ background: quiz.gradient }">
          <div class="quiz-icon">
            <v-icon size="32" color="white">{{ quiz.icon }}</v-icon>
          </div>
          <div class="quiz-badge">
            <v-chip size="small" color="rgba(255,255,255,0.2)" text-color="white">
              {{ quiz.category }}
            </v-chip>
          </div>
        </div>

        <div class="quiz-card-body">
          <h3 class="quiz-title">{{ quiz.title }}</h3>
          <p class="quiz-description">{{ quiz.description }}</p>

          <div class="quiz-meta">
            <div class="meta-item">
              <v-icon size="18" color="#6C5DD3">mdi-help-circle-outline</v-icon>
              <span>{{ quiz.questionsCount }} questions</span>
            </div>
            <div class="meta-item">
              <v-icon size="18" color="#10b981">mdi-clock-outline</v-icon>
              <span>{{ quiz.duration }} min</span>
            </div>
            <div class="meta-item">
              <v-icon size="18" color="#f59e0b">mdi-account-group-outline</v-icon>
              <span>{{ quiz.participants }} élèves</span>
            </div>
          </div>

          <div class="quiz-stats">
            <div class="stat-bar">
              <div class="stat-label">
                <span>Taux de réussite</span>
                <span class="stat-value">{{ quiz.successRate }}%</span>
              </div>
              <v-progress-linear
                :model-value="quiz.successRate"
                :color="quiz.successRate >= 70 ? '#10b981' : '#f59e0b'"
                height="6"
                rounded
              ></v-progress-linear>
            </div>
          </div>
        </div>

        <div class="quiz-card-footer">
          <v-btn
            variant="text"
            color="#6C5DD3"
            size="small"
            @click.stop="editQuiz(quiz)"
          >
            <v-icon left size="18">mdi-pencil</v-icon>
            Modifier
          </v-btn>
          <v-btn
            variant="text"
            color="#10b981"
            size="small"
            @click.stop="viewResults(quiz)"
          >
            <v-icon left size="18">mdi-chart-bar</v-icon>
            Résultats
          </v-btn>
          <v-btn
            icon
            variant="text"
            color="#ef4444"
            size="small"
            @click.stop="deleteQuiz(quiz)"
          >
            <v-icon size="18">mdi-delete-outline</v-icon>
          </v-btn>
        </div>
      </div>

      <!-- Empty State -->
      <div v-if="filteredQuizzes.length === 0" class="empty-state">
        <div class="empty-icon">
          <v-icon size="80" color="#E0E0E0">mdi-help-box-outline</v-icon>
        </div>
        <h3>Aucun quiz trouvé</h3>
        <p>Commencez par créer votre premier questionnaire</p>
        <v-btn color="#6C5DD3" size="large" @click="openCreateDialog">
          <v-icon left>mdi-plus</v-icon>
          Créer un quiz
        </v-btn>
      </div>
    </div>

    <!-- Create/Edit Dialog -->
    <v-dialog v-model="dialog" max-width="800" persistent>
      <v-card class="create-dialog">
        <v-card-title class="dialog-header">
          <h2>{{ editMode ? 'Modifier le quiz' : 'Créer un nouveau quiz' }}</h2>
          <v-btn icon variant="text" @click="closeDialog">
            <v-icon>mdi-close</v-icon>
          </v-btn>
        </v-card-title>

        <v-card-text class="dialog-body">
          <v-form ref="form">
            <div class="form-section">
              <label class="form-label">Titre du quiz *</label>
              <v-text-field
                v-model="formData.title"
                placeholder="Ex: Code de la route - Priorités"
                variant="outlined"
                density="comfortable"
                :rules="[v => !!v || 'Le titre est requis']"
              ></v-text-field>
            </div>

            <div class="form-section">
              <label class="form-label">Description</label>
              <v-textarea
                v-model="formData.description"
                placeholder="Décrivez le contenu du quiz..."
                variant="outlined"
                rows="3"
              ></v-textarea>
            </div>

            <div class="form-row">
              <div class="form-section">
                <label class="form-label">Catégorie *</label>
                <v-select
                  v-model="formData.category"
                  :items="categories"
                  variant="outlined"
                  density="comfortable"
                  :rules="[v => !!v || 'La catégorie est requise']"
                ></v-select>
              </div>

              <div class="form-section">
                <label class="form-label">Durée (minutes) *</label>
                <v-text-field
                  v-model.number="formData.duration"
                  type="number"
                  variant="outlined"
                  density="comfortable"
                  :rules="[v => !!v || 'La durée est requise']"
                ></v-text-field>
              </div>
            </div>

            <div class="form-section">
              <label class="form-label">Icône</label>
              <div class="icon-selector">
                <v-chip
                  v-for="icon in iconOptions"
                  :key="icon"
                  :color="formData.icon === icon ? '#6C5DD3' : 'default'"
                  :variant="formData.icon === icon ? 'flat' : 'outlined'"
                  @click="formData.icon = icon"
                  class="icon-chip"
                >
                  <v-icon>{{ icon }}</v-icon>
                </v-chip>
              </div>
            </div>

            <div class="form-section">
              <label class="form-label">Couleur du thème</label>
              <div class="color-selector">
                <div
                  v-for="gradient in gradientOptions"
                  :key="gradient"
                  class="color-option"
                  :class="{ selected: formData.gradient === gradient }"
                  :style="{ background: gradient }"
                  @click="formData.gradient = gradient"
                >
                  <v-icon v-if="formData.gradient === gradient" color="white">mdi-check</v-icon>
                </div>
              </div>
            </div>
          </v-form>
        </v-card-text>

        <v-card-actions class="dialog-actions">
          <v-btn variant="outlined" @click="closeDialog">Annuler</v-btn>
          <v-btn color="#6C5DD3" @click="saveQuiz">
            {{ editMode ? 'Mettre à jour' : 'Créer le quiz' }}
          </v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>
  </div>
</template>

<script>
import { ref, computed, onMounted } from 'vue';

export default {
  name: 'QuizView',
  setup() {
    const search = ref('');
    const selectedFilter = ref('all');
    const dialog = ref(false);
    const editMode = ref(false);
    const form = ref(null);

    const filters = [
      { label: 'Tous', value: 'all' },
      { label: 'Code de la route', value: 'code' },
      { label: 'Signalisation', value: 'signalisation' },
      { label: 'Conduite', value: 'conduite' },
      { label: 'Mécanique', value: 'mecanique' }
    ];

    const categories = [
      'Code de la route',
      'Signalisation',
      'Conduite pratique',
      'Mécanique',
      'Premiers secours',
      'Éco-conduite'
    ];

    const iconOptions = [
      'mdi-help-box',
      'mdi-car',
      'mdi-traffic-light',
      'mdi-road',
      'mdi-sign-caution',
      'mdi-clipboard-check'
    ];

    const gradientOptions = [
      'linear-gradient(135deg, #6C5DD3 0%, #8B7FE8 100%)',
      'linear-gradient(135deg, #10b981 0%, #059669 100%)',
      'linear-gradient(135deg, #3b82f6 0%, #2563eb 100%)',
      'linear-gradient(135deg, #f59e0b 0%, #d97706 100%)',
      'linear-gradient(135deg, #ef4444 0%, #dc2626 100%)',
      'linear-gradient(135deg, #8b5cf6 0%, #7c3aed 100%)'
    ];

    const formData = ref({
      title: '',
      description: '',
      category: '',
      duration: 30,
      icon: 'mdi-help-box',
      gradient: 'linear-gradient(135deg, #6C5DD3 0%, #8B7FE8 100%)'
    });

    const quizzes = ref([
      {
        id: 1,
        title: 'Code de la route - Les priorités',
        description: 'Maîtrisez les règles de priorité et les intersections',
        category: 'Code de la route',
        questionsCount: 40,
        duration: 30,
        participants: 145,
        successRate: 78,
        icon: 'mdi-traffic-light',
        gradient: 'linear-gradient(135deg, #6C5DD3 0%, #8B7FE8 100%)'
      },
      {
        id: 2,
        title: 'Signalisation routière',
        description: 'Apprenez tous les panneaux et marquages au sol',
        category: 'Signalisation',
        questionsCount: 50,
        duration: 35,
        participants: 132,
        successRate: 85,
        icon: 'mdi-sign-caution',
        gradient: 'linear-gradient(135deg, #10b981 0%, #059669 100%)'
      },
      {
        id: 3,
        title: 'Conduite en ville',
        description: 'Les règles spécifiques à la conduite urbaine',
        category: 'Conduite pratique',
        questionsCount: 35,
        duration: 25,
        participants: 98,
        successRate: 72,
        icon: 'mdi-car',
        gradient: 'linear-gradient(135deg, #3b82f6 0%, #2563eb 100%)'
      },
      {
        id: 4,
        title: 'Éco-conduite',
        description: 'Adoptez une conduite économique et écologique',
        category: 'Éco-conduite',
        questionsCount: 30,
        duration: 20,
        participants: 76,
        successRate: 88,
        icon: 'mdi-leaf',
        gradient: 'linear-gradient(135deg, #10b981 0%, #059669 100%)'
      },
      {
        id: 5,
        title: 'Mécanique automobile',
        description: 'Connaissances de base sur le fonctionnement du véhicule',
        category: 'Mécanique',
        questionsCount: 25,
        duration: 20,
        participants: 54,
        successRate: 65,
        icon: 'mdi-engine',
        gradient: 'linear-gradient(135deg, #f59e0b 0%, #d97706 100%)'
      },
      {
        id: 6,
        title: 'Premiers secours',
        description: 'Gestes essentiels en cas d\'accident',
        category: 'Premiers secours',
        questionsCount: 20,
        duration: 15,
        participants: 112,
        successRate: 92,
        icon: 'mdi-medical-bag',
        gradient: 'linear-gradient(135deg, #ef4444 0%, #dc2626 100%)'
      }
    ]);

    const totalParticipants = computed(() => {
      return quizzes.value.reduce((sum, quiz) => sum + quiz.participants, 0);
    });

    const filteredQuizzes = computed(() => {
      let filtered = quizzes.value;

      // Filter by category
      if (selectedFilter.value !== 'all') {
        filtered = filtered.filter(quiz =>
          quiz.category.toLowerCase().includes(selectedFilter.value.toLowerCase())
        );
      }

      // Filter by search
      if (search.value) {
        filtered = filtered.filter(quiz =>
          quiz.title.toLowerCase().includes(search.value.toLowerCase()) ||
          quiz.description.toLowerCase().includes(search.value.toLowerCase())
        );
      }

      return filtered;
    });

    const openCreateDialog = () => {
      editMode.value = false;
      formData.value = {
        title: '',
        description: '',
        category: '',
        duration: 30,
        icon: 'mdi-help-box',
        gradient: 'linear-gradient(135deg, #6C5DD3 0%, #8B7FE8 100%)'
      };
      dialog.value = true;
    };

    const editQuiz = (quiz) => {
      editMode.value = true;
      formData.value = { ...quiz };
      dialog.value = true;
    };

    const closeDialog = () => {
      dialog.value = false;
      if (form.value) {
        form.value.reset();
      }
    };

    const saveQuiz = async () => {
      if (form.value && await form.value.validate()) {
        // TODO: API call to save quiz
        console.log('Saving quiz:', formData.value);
        closeDialog();
      }
    };

    const deleteQuiz = (quiz) => {
      // TODO: Confirmation dialog and API call
      console.log('Deleting quiz:', quiz.id);
    };

    const openQuizDetails = (quiz) => {
      console.log('Opening quiz details:', quiz.id);
      // TODO: Navigate to quiz details/questions page
    };

    const viewResults = (quiz) => {
      console.log('Viewing results for quiz:', quiz.id);
      // TODO: Navigate to results page
    };

    return {
      search,
      selectedFilter,
      filters,
      dialog,
      editMode,
      form,
      formData,
      categories,
      iconOptions,
      gradientOptions,
      quizzes,
      totalParticipants,
      filteredQuizzes,
      openCreateDialog,
      editQuiz,
      closeDialog,
      saveQuiz,
      deleteQuiz,
      openQuizDetails,
      viewResults
    };
  }
};
</script>

<style scoped>
.quiz-view {
  display: flex;
  flex-direction: column;
  gap: 24px;
}

/* Header */
.page-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 20px;
}

.header-content {
  flex: 1;
}

.header-text {
  margin-bottom: 16px;
}

.page-title {
  font-size: 32px;
  font-weight: 700;
  color: #1D1D1F;
  margin: 0 0 8px;
}

.page-subtitle {
  font-size: 16px;
  color: #86868B;
  margin: 0;
}

.header-stats {
  display: flex;
  gap: 12px;
  flex-wrap: wrap;
}

.stat-chip {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 8px 16px;
  background: white;
  border: 1px solid #E5E7EB;
  border-radius: 12px;
  font-size: 14px;
  font-weight: 500;
  color: #1D1D1F;
}

.create-btn {
  text-transform: none;
  font-weight: 600;
  letter-spacing: 0;
  padding: 0 24px;
  border-radius: 12px;
  box-shadow: 0 4px 12px rgba(108, 93, 211, 0.2);
}

/* Filters */
.filters-section {
  display: flex;
  gap: 16px;
  align-items: center;
  flex-wrap: wrap;
}

.search-field {
  max-width: 400px;
  flex: 1;
  min-width: 250px;
}

.filter-chips {
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
}

.filter-chip {
  cursor: pointer;
  transition: all 0.2s;
  font-weight: 500;
}

/* Quiz Grid */
.quiz-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(360px, 1fr));
  gap: 24px;
}

.quiz-card {
  background: white;
  border-radius: 16px;
  overflow: hidden;
  border: 1px solid #E5E7EB;
  transition: all 0.3s ease;
  cursor: pointer;
}

.quiz-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 12px 24px rgba(0, 0, 0, 0.1);
}

.quiz-card-header {
  height: 140px;
  padding: 20px;
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  position: relative;
}

.quiz-icon {
  width: 64px;
  height: 64px;
  background: rgba(255, 255, 255, 0.2);
  border-radius: 16px;
  display: flex;
  align-items: center;
  justify-content: center;
  backdrop-filter: blur(10px);
}

.quiz-badge {
  position: absolute;
  top: 20px;
  right: 20px;
}

.quiz-card-body {
  padding: 20px;
}

.quiz-title {
  font-size: 18px;
  font-weight: 600;
  color: #1D1D1F;
  margin: 0 0 8px;
  line-height: 1.4;
}

.quiz-description {
  font-size: 14px;
  color: #86868B;
  margin: 0 0 16px;
  line-height: 1.5;
}

.quiz-meta {
  display: flex;
  gap: 16px;
  margin-bottom: 16px;
  flex-wrap: wrap;
}

.meta-item {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 13px;
  color: #1D1D1F;
}

.quiz-stats {
  margin-top: 16px;
  padding-top: 16px;
  border-top: 1px solid #F5F5F7;
}

.stat-bar {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.stat-label {
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-size: 13px;
  color: #86868B;
}

.stat-value {
  font-weight: 600;
  color: #1D1D1F;
}

.quiz-card-footer {
  padding: 12px 20px;
  border-top: 1px solid #F5F5F7;
  display: flex;
  gap: 8px;
  justify-content: space-between;
}

/* Empty State */
.empty-state {
  grid-column: 1 / -1;
  text-align: center;
  padding: 60px 20px;
}

.empty-icon {
  margin-bottom: 20px;
}

.empty-state h3 {
  font-size: 20px;
  font-weight: 600;
  color: #1D1D1F;
  margin: 0 0 8px;
}

.empty-state p {
  font-size: 14px;
  color: #86868B;
  margin: 0 0 24px;
}

/* Dialog */
.create-dialog {
  border-radius: 16px;
}

.dialog-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 24px;
  border-bottom: 1px solid #E5E7EB;
}

.dialog-header h2 {
  font-size: 24px;
  font-weight: 600;
  color: #1D1D1F;
  margin: 0;
}

.dialog-body {
  padding: 24px;
  max-height: 60vh;
  overflow-y: auto;
}

.form-section {
  margin-bottom: 20px;
}

.form-label {
  display: block;
  font-size: 14px;
  font-weight: 500;
  color: #1D1D1F;
  margin-bottom: 8px;
}

.form-row {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 16px;
}

.icon-selector,
.color-selector {
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
}

.icon-chip {
  cursor: pointer;
}

.color-option {
  width: 48px;
  height: 48px;
  border-radius: 12px;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.2s;
  border: 2px solid transparent;
}

.color-option:hover {
  transform: scale(1.1);
}

.color-option.selected {
  border-color: white;
  box-shadow: 0 0 0 2px #6C5DD3;
}

.dialog-actions {
  padding: 16px 24px;
  border-top: 1px solid #E5E7EB;
  justify-content: flex-end;
  gap: 12px;
}

/* Responsive */
@media (max-width: 960px) {
  .quiz-grid {
    grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  }

  .form-row {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 600px) {
  .page-header {
    flex-direction: column;
    align-items: stretch;
  }

  .create-btn {
    width: 100%;
  }

  .filters-section {
    flex-direction: column;
    align-items: stretch;
  }

  .search-field {
    max-width: 100%;
  }

  .quiz-grid {
    grid-template-columns: 1fr;
  }
}
</style>
