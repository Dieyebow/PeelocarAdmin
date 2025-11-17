<template>
  <div class="cours-view">
    <!-- Header Section -->
    <div class="page-header">
      <div class="header-content">
        <div class="header-text">
          <h1 class="page-title">Cours & Formations</h1>
          <p class="page-subtitle">Gérez vos contenus pédagogiques et modules de formation</p>
        </div>
        <div class="header-stats">
          <div class="stat-chip">
            <v-icon size="20" color="#6C5DD3">mdi-book-open-page-variant</v-icon>
            <span>{{ courses.length }} Cours actifs</span>
          </div>
          <div class="stat-chip">
            <v-icon size="20" color="#10b981">mdi-eye</v-icon>
            <span>{{ totalViews }} Vues</span>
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
        Nouveau cours
      </v-btn>
    </div>

    <!-- Filters & View Toggle -->
    <div class="filters-section">
      <v-text-field
        v-model="search"
        prepend-inner-icon="mdi-magnify"
        placeholder="Rechercher un cours..."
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

      <v-spacer></v-spacer>

      <v-btn-toggle v-model="viewMode" mandatory density="compact" class="view-toggle">
        <v-btn value="grid" icon="mdi-view-grid"></v-btn>
        <v-btn value="list" icon="mdi-view-list"></v-btn>
      </v-btn-toggle>
    </div>

    <!-- Grid View -->
    <div v-if="viewMode === 'grid'" class="courses-grid">
      <div
        v-for="course in filteredCourses"
        :key="course.id"
        class="course-card"
        @click="openCourseDetails(course)"
      >
        <div class="course-thumbnail">
          <img :src="course.thumbnail" :alt="course.title" />
          <div class="thumbnail-overlay">
            <div class="play-button">
              <v-icon size="40" color="white">mdi-play-circle</v-icon>
            </div>
          </div>
          <div class="course-duration">
            <v-icon size="16" color="white">mdi-clock-outline</v-icon>
            <span>{{ course.duration }}</span>
          </div>
          <v-chip
            size="small"
            :color="course.level === 'Débutant' ? '#10b981' : course.level === 'Intermédiaire' ? '#f59e0b' : '#ef4444'"
            class="level-badge"
          >
            {{ course.level }}
          </v-chip>
        </div>

        <div class="course-content">
          <div class="course-category">
            <v-chip size="small" variant="outlined" color="#6C5DD3">
              {{ course.category }}
            </v-chip>
          </div>

          <h3 class="course-title">{{ course.title }}</h3>
          <p class="course-description">{{ course.description }}</p>

          <div class="course-meta">
            <div class="meta-item">
              <v-icon size="18" color="#6C5DD3">mdi-file-document-outline</v-icon>
              <span>{{ course.chaptersCount }} chapitres</span>
            </div>
            <div class="meta-item">
              <v-icon size="18" color="#f59e0b">mdi-account-group-outline</v-icon>
              <span>{{ course.enrollments }} inscrits</span>
            </div>
          </div>

          <div class="course-progress">
            <div class="progress-header">
              <span class="progress-label">Progression moyenne</span>
              <span class="progress-value">{{ course.avgProgress }}%</span>
            </div>
            <v-progress-linear
              :model-value="course.avgProgress"
              color="#6C5DD3"
              height="6"
              rounded
            ></v-progress-linear>
          </div>

          <div class="course-footer">
            <div class="course-rating">
              <v-icon size="16" color="#f59e0b">mdi-star</v-icon>
              <span>{{ course.rating }}</span>
              <span class="rating-count">({{ course.ratingCount }})</span>
            </div>
            <v-menu>
              <template v-slot:activator="{ props }">
                <v-btn
                  icon
                  variant="text"
                  size="small"
                  v-bind="props"
                  @click.stop
                >
                  <v-icon>mdi-dots-vertical</v-icon>
                </v-btn>
              </template>
              <v-list>
                <v-list-item @click="editCourse(course)">
                  <template v-slot:prepend>
                    <v-icon>mdi-pencil</v-icon>
                  </template>
                  <v-list-item-title>Modifier</v-list-item-title>
                </v-list-item>
                <v-list-item @click="duplicateCourse(course)">
                  <template v-slot:prepend>
                    <v-icon>mdi-content-copy</v-icon>
                  </template>
                  <v-list-item-title>Dupliquer</v-list-item-title>
                </v-list-item>
                <v-list-item @click="viewAnalytics(course)">
                  <template v-slot:prepend>
                    <v-icon>mdi-chart-bar</v-icon>
                  </template>
                  <v-list-item-title>Statistiques</v-list-item-title>
                </v-list-item>
                <v-divider></v-divider>
                <v-list-item @click="deleteCourse(course)" class="delete-item">
                  <template v-slot:prepend>
                    <v-icon color="error">mdi-delete</v-icon>
                  </template>
                  <v-list-item-title>Supprimer</v-list-item-title>
                </v-list-item>
              </v-list>
            </v-menu>
          </div>
        </div>
      </div>

      <!-- Empty State -->
      <div v-if="filteredCourses.length === 0" class="empty-state">
        <div class="empty-icon">
          <v-icon size="80" color="#E0E0E0">mdi-book-open-page-variant-outline</v-icon>
        </div>
        <h3>Aucun cours trouvé</h3>
        <p>Commencez par créer votre premier cours</p>
        <v-btn color="#6C5DD3" size="large" @click="openCreateDialog">
          <v-icon left>mdi-plus</v-icon>
          Créer un cours
        </v-btn>
      </div>
    </div>

    <!-- List View -->
    <v-card v-else class="list-view" elevation="0">
      <v-data-table
        :headers="tableHeaders"
        :items="filteredCourses"
        :items-per-page="10"
        class="courses-table"
      >
        <template v-slot:item.thumbnail="{ item }">
          <div class="table-thumbnail">
            <img :src="item.thumbnail" :alt="item.title" />
          </div>
        </template>

        <template v-slot:item.title="{ item }">
          <div class="table-title">
            <div class="title-text">{{ item.title }}</div>
            <v-chip size="x-small" variant="outlined" color="#6C5DD3">
              {{ item.category }}
            </v-chip>
          </div>
        </template>

        <template v-slot:item.level="{ item }">
          <v-chip
            size="small"
            :color="item.level === 'Débutant' ? '#10b981' : item.level === 'Intermédiaire' ? '#f59e0b' : '#ef4444'"
          >
            {{ item.level }}
          </v-chip>
        </template>

        <template v-slot:item.enrollments="{ item }">
          <div class="table-stat">
            <v-icon size="18" color="#6C5DD3">mdi-account-group</v-icon>
            <span>{{ item.enrollments }}</span>
          </div>
        </template>

        <template v-slot:item.avgProgress="{ item }">
          <div class="table-progress">
            <v-progress-linear
              :model-value="item.avgProgress"
              color="#6C5DD3"
              height="6"
              rounded
            ></v-progress-linear>
            <span class="progress-text">{{ item.avgProgress }}%</span>
          </div>
        </template>

        <template v-slot:item.rating="{ item }">
          <div class="table-rating">
            <v-icon size="16" color="#f59e0b">mdi-star</v-icon>
            <span>{{ item.rating }}</span>
          </div>
        </template>

        <template v-slot:item.actions="{ item }">
          <div class="table-actions">
            <v-btn
              icon
              variant="text"
              size="small"
              @click="editCourse(item)"
            >
              <v-icon size="20">mdi-pencil</v-icon>
            </v-btn>
            <v-btn
              icon
              variant="text"
              size="small"
              @click="viewAnalytics(item)"
            >
              <v-icon size="20">mdi-chart-bar</v-icon>
            </v-btn>
            <v-btn
              icon
              variant="text"
              size="small"
              color="error"
              @click="deleteCourse(item)"
            >
              <v-icon size="20">mdi-delete</v-icon>
            </v-btn>
          </div>
        </template>
      </v-data-table>
    </v-card>

    <!-- Create/Edit Dialog -->
    <v-dialog v-model="dialog" max-width="900" persistent scrollable>
      <v-card class="create-dialog">
        <v-card-title class="dialog-header">
          <h2>{{ editMode ? 'Modifier le cours' : 'Créer un nouveau cours' }}</h2>
          <v-btn icon variant="text" @click="closeDialog">
            <v-icon>mdi-close</v-icon>
          </v-btn>
        </v-card-title>

        <v-card-text class="dialog-body">
          <v-form ref="form">
            <!-- Course Info -->
            <div class="form-section">
              <h3 class="section-title">Informations générales</h3>

              <div class="form-field">
                <label class="form-label">Titre du cours *</label>
                <v-text-field
                  v-model="formData.title"
                  placeholder="Ex: Les fondamentaux du code de la route"
                  variant="outlined"
                  density="comfortable"
                  :rules="[v => !!v || 'Le titre est requis']"
                ></v-text-field>
              </div>

              <div class="form-field">
                <label class="form-label">Description</label>
                <v-textarea
                  v-model="formData.description"
                  placeholder="Décrivez le contenu du cours..."
                  variant="outlined"
                  rows="3"
                ></v-textarea>
              </div>

              <div class="form-row">
                <div class="form-field">
                  <label class="form-label">Catégorie *</label>
                  <v-select
                    v-model="formData.category"
                    :items="categories"
                    variant="outlined"
                    density="comfortable"
                    :rules="[v => !!v || 'La catégorie est requise']"
                  ></v-select>
                </div>

                <div class="form-field">
                  <label class="form-label">Niveau *</label>
                  <v-select
                    v-model="formData.level"
                    :items="levels"
                    variant="outlined"
                    density="comfortable"
                    :rules="[v => !!v || 'Le niveau est requis']"
                  ></v-select>
                </div>
              </div>

              <div class="form-row">
                <div class="form-field">
                  <label class="form-label">Durée estimée</label>
                  <v-text-field
                    v-model="formData.duration"
                    placeholder="Ex: 2h 30min"
                    variant="outlined"
                    density="comfortable"
                  ></v-text-field>
                </div>

                <div class="form-field">
                  <label class="form-label">Nombre de chapitres</label>
                  <v-text-field
                    v-model.number="formData.chaptersCount"
                    type="number"
                    variant="outlined"
                    density="comfortable"
                  ></v-text-field>
                </div>
              </div>
            </div>

            <!-- Media -->
            <div class="form-section">
              <h3 class="section-title">Média</h3>

              <div class="form-field">
                <label class="form-label">Image de couverture</label>
                <div class="thumbnail-upload">
                  <div v-if="formData.thumbnail" class="thumbnail-preview">
                    <img :src="formData.thumbnail" alt="Preview" />
                    <v-btn
                      icon
                      size="small"
                      color="error"
                      class="remove-thumbnail"
                      @click="formData.thumbnail = ''"
                    >
                      <v-icon>mdi-close</v-icon>
                    </v-btn>
                  </div>
                  <div v-else class="thumbnail-placeholder">
                    <v-icon size="48" color="#86868B">mdi-image-plus</v-icon>
                    <p>Cliquez pour ajouter une image</p>
                    <v-btn color="#6C5DD3" variant="outlined">
                      Parcourir
                    </v-btn>
                  </div>
                </div>
              </div>

              <div class="form-field">
                <label class="form-label">URL de l'image (temporaire)</label>
                <v-text-field
                  v-model="formData.thumbnail"
                  placeholder="https://example.com/image.jpg"
                  variant="outlined"
                  density="comfortable"
                ></v-text-field>
              </div>
            </div>

            <!-- Content Structure -->
            <div class="form-section">
              <h3 class="section-title">Structure du cours</h3>

              <div class="chapters-list">
                <div
                  v-for="(chapter, index) in formData.chapters"
                  :key="index"
                  class="chapter-item"
                >
                  <div class="chapter-handle">
                    <v-icon>mdi-drag</v-icon>
                  </div>
                  <div class="chapter-content">
                    <v-text-field
                      v-model="chapter.title"
                      placeholder="Titre du chapitre"
                      variant="outlined"
                      density="compact"
                      hide-details
                    ></v-text-field>
                  </div>
                  <v-btn
                    icon
                    variant="text"
                    size="small"
                    color="error"
                    @click="removeChapter(index)"
                  >
                    <v-icon>mdi-delete</v-icon>
                  </v-btn>
                </div>

                <v-btn
                  variant="outlined"
                  color="#6C5DD3"
                  block
                  @click="addChapter"
                  class="add-chapter-btn"
                >
                  <v-icon left>mdi-plus</v-icon>
                  Ajouter un chapitre
                </v-btn>
              </div>
            </div>
          </v-form>
        </v-card-text>

        <v-card-actions class="dialog-actions">
          <v-btn variant="outlined" @click="closeDialog">Annuler</v-btn>
          <v-btn color="#6C5DD3" @click="saveCourse">
            {{ editMode ? 'Mettre à jour' : 'Créer le cours' }}
          </v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>
  </div>
</template>

<script>
import { ref, computed } from 'vue';

export default {
  name: 'CoursView',
  setup() {
    const search = ref('');
    const selectedFilter = ref('all');
    const viewMode = ref('grid');
    const dialog = ref(false);
    const editMode = ref(false);
    const form = ref(null);

    const filters = [
      { label: 'Tous', value: 'all' },
      { label: 'Code de la route', value: 'code' },
      { label: 'Conduite', value: 'conduite' },
      { label: 'Sécurité', value: 'securite' },
      { label: 'Mécanique', value: 'mecanique' }
    ];

    const categories = [
      'Code de la route',
      'Conduite pratique',
      'Sécurité routière',
      'Mécanique automobile',
      'Premiers secours',
      'Éco-conduite'
    ];

    const levels = ['Débutant', 'Intermédiaire', 'Avancé'];

    const tableHeaders = [
      { title: '', key: 'thumbnail', sortable: false, width: '80px' },
      { title: 'Titre', key: 'title' },
      { title: 'Niveau', key: 'level', width: '140px' },
      { title: 'Inscrits', key: 'enrollments', width: '120px' },
      { title: 'Progression', key: 'avgProgress', width: '150px' },
      { title: 'Note', key: 'rating', width: '100px' },
      { title: 'Actions', key: 'actions', sortable: false, width: '140px' }
    ];

    const formData = ref({
      title: '',
      description: '',
      category: '',
      level: '',
      duration: '',
      chaptersCount: 0,
      thumbnail: '',
      chapters: []
    });

    const courses = ref([
      {
        id: 1,
        title: 'Le code de la route complet',
        description: 'Formation complète sur tous les aspects du code de la route',
        category: 'Code de la route',
        level: 'Débutant',
        thumbnail: 'https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?w=500',
        duration: '8h 30min',
        chaptersCount: 12,
        enrollments: 234,
        avgProgress: 68,
        rating: 4.8,
        ratingCount: 156
      },
      {
        id: 2,
        title: 'Conduite défensive',
        description: 'Techniques avancées pour une conduite sûre en toutes circonstances',
        category: 'Conduite pratique',
        level: 'Intermédiaire',
        thumbnail: 'https://images.unsplash.com/photo-1502161254066-6c74afbf07aa?w=500',
        duration: '5h 15min',
        chaptersCount: 8,
        enrollments: 187,
        avgProgress: 72,
        rating: 4.9,
        ratingCount: 98
      },
      {
        id: 3,
        title: 'Signalisation et priorités',
        description: 'Maîtrisez tous les panneaux et règles de priorité',
        category: 'Code de la route',
        level: 'Débutant',
        thumbnail: 'https://images.unsplash.com/photo-1486326658981-ed68abe5868e?w=500',
        duration: '4h 45min',
        chaptersCount: 10,
        enrollments: 298,
        avgProgress: 81,
        rating: 4.7,
        ratingCount: 203
      },
      {
        id: 4,
        title: 'Conduite en conditions difficiles',
        description: 'Apprenez à conduire en toute sécurité par temps difficile',
        category: 'Conduite pratique',
        level: 'Avancé',
        thumbnail: 'https://images.unsplash.com/photo-1551522435-a13afa10f103?w=500',
        duration: '6h 20min',
        chaptersCount: 9,
        enrollments: 142,
        avgProgress: 54,
        rating: 4.6,
        ratingCount: 87
      },
      {
        id: 5,
        title: 'Mécanique pour conducteurs',
        description: 'Comprendre le fonctionnement de base de votre véhicule',
        category: 'Mécanique automobile',
        level: 'Débutant',
        thumbnail: 'https://images.unsplash.com/photo-1487754180451-c456f719a1fc?w=500',
        duration: '3h 30min',
        chaptersCount: 6,
        enrollments: 165,
        avgProgress: 63,
        rating: 4.5,
        ratingCount: 112
      },
      {
        id: 6,
        title: 'Éco-conduite et économies',
        description: 'Réduisez votre consommation et votre impact environnemental',
        category: 'Éco-conduite',
        level: 'Intermédiaire',
        thumbnail: 'https://images.unsplash.com/photo-1617469767053-d3b523a0b982?w=500',
        duration: '4h 00min',
        chaptersCount: 7,
        enrollments: 201,
        avgProgress: 76,
        rating: 4.8,
        ratingCount: 134
      }
    ]);

    const totalViews = computed(() => {
      return courses.value.reduce((sum, course) => sum + course.enrollments, 0);
    });

    const filteredCourses = computed(() => {
      let filtered = courses.value;

      if (selectedFilter.value !== 'all') {
        filtered = filtered.filter(course =>
          course.category.toLowerCase().includes(selectedFilter.value.toLowerCase())
        );
      }

      if (search.value) {
        filtered = filtered.filter(course =>
          course.title.toLowerCase().includes(search.value.toLowerCase()) ||
          course.description.toLowerCase().includes(search.value.toLowerCase())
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
        level: '',
        duration: '',
        chaptersCount: 0,
        thumbnail: '',
        chapters: []
      };
      dialog.value = true;
    };

    const editCourse = (course) => {
      editMode.value = true;
      formData.value = {
        ...course,
        chapters: course.chapters || []
      };
      dialog.value = true;
    };

    const closeDialog = () => {
      dialog.value = false;
      if (form.value) {
        form.value.reset();
      }
    };

    const saveCourse = async () => {
      if (form.value && await form.value.validate()) {
        // TODO: API call to save course
        console.log('Saving course:', formData.value);
        closeDialog();
      }
    };

    const deleteCourse = (course) => {
      // TODO: Confirmation dialog and API call
      console.log('Deleting course:', course.id);
    };

    const duplicateCourse = (course) => {
      console.log('Duplicating course:', course.id);
      // TODO: Duplicate course logic
    };

    const openCourseDetails = (course) => {
      console.log('Opening course details:', course.id);
      // TODO: Navigate to course details/editor page
    };

    const viewAnalytics = (course) => {
      console.log('Viewing analytics for course:', course.id);
      // TODO: Navigate to analytics page
    };

    const addChapter = () => {
      formData.value.chapters.push({ title: '', lessons: [] });
    };

    const removeChapter = (index) => {
      formData.value.chapters.splice(index, 1);
    };

    return {
      search,
      selectedFilter,
      viewMode,
      filters,
      dialog,
      editMode,
      form,
      formData,
      categories,
      levels,
      tableHeaders,
      courses,
      totalViews,
      filteredCourses,
      openCreateDialog,
      editCourse,
      closeDialog,
      saveCourse,
      deleteCourse,
      duplicateCourse,
      openCourseDetails,
      viewAnalytics,
      addChapter,
      removeChapter
    };
  }
};
</script>

<style scoped>
.cours-view {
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

.view-toggle {
  border: 1px solid #E5E7EB;
  border-radius: 8px;
}

/* Grid View */
.courses-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(340px, 1fr));
  gap: 24px;
}

.course-card {
  background: white;
  border-radius: 16px;
  overflow: hidden;
  border: 1px solid #E5E7EB;
  transition: all 0.3s ease;
  cursor: pointer;
}

.course-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 12px 24px rgba(0, 0, 0, 0.1);
}

.course-card:hover .thumbnail-overlay {
  opacity: 1;
}

.course-thumbnail {
  position: relative;
  width: 100%;
  height: 200px;
  overflow: hidden;
}

.course-thumbnail img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.thumbnail-overlay {
  position: absolute;
  inset: 0;
  background: rgba(0, 0, 0, 0.5);
  display: flex;
  align-items: center;
  justify-content: center;
  opacity: 0;
  transition: opacity 0.3s;
}

.play-button {
  width: 64px;
  height: 64px;
  background: rgba(108, 93, 211, 0.9);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: transform 0.2s;
}

.play-button:hover {
  transform: scale(1.1);
}

.course-duration {
  position: absolute;
  bottom: 12px;
  right: 12px;
  background: rgba(0, 0, 0, 0.75);
  color: white;
  padding: 4px 10px;
  border-radius: 6px;
  font-size: 12px;
  font-weight: 500;
  display: flex;
  align-items: center;
  gap: 4px;
  backdrop-filter: blur(10px);
}

.level-badge {
  position: absolute;
  top: 12px;
  left: 12px;
  font-weight: 600;
}

.course-content {
  padding: 20px;
}

.course-category {
  margin-bottom: 12px;
}

.course-title {
  font-size: 18px;
  font-weight: 600;
  color: #1D1D1F;
  margin: 0 0 8px;
  line-height: 1.4;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.course-description {
  font-size: 14px;
  color: #86868B;
  margin: 0 0 16px;
  line-height: 1.5;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.course-meta {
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

.course-progress {
  padding: 16px 0;
  border-top: 1px solid #F5F5F7;
  border-bottom: 1px solid #F5F5F7;
  margin-bottom: 16px;
}

.progress-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 8px;
}

.progress-label {
  font-size: 13px;
  color: #86868B;
}

.progress-value {
  font-size: 13px;
  font-weight: 600;
  color: #1D1D1F;
}

.course-footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.course-rating {
  display: flex;
  align-items: center;
  gap: 4px;
  font-size: 14px;
  font-weight: 600;
  color: #1D1D1F;
}

.rating-count {
  color: #86868B;
  font-weight: 400;
}

/* List View */
.list-view {
  border-radius: 16px;
  border: 1px solid #E5E7EB;
  overflow: hidden;
}

.table-thumbnail {
  width: 60px;
  height: 40px;
  border-radius: 8px;
  overflow: hidden;
}

.table-thumbnail img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.table-title {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.title-text {
  font-weight: 500;
  color: #1D1D1F;
}

.table-stat {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 14px;
  color: #1D1D1F;
}

.table-progress {
  display: flex;
  align-items: center;
  gap: 12px;
}

.table-progress .v-progress-linear {
  flex: 1;
}

.progress-text {
  font-size: 13px;
  font-weight: 500;
  color: #1D1D1F;
  min-width: 40px;
}

.table-rating {
  display: flex;
  align-items: center;
  gap: 4px;
  font-size: 14px;
  font-weight: 500;
  color: #1D1D1F;
}

.table-actions {
  display: flex;
  gap: 4px;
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
}

.form-section {
  margin-bottom: 32px;
}

.form-section:last-child {
  margin-bottom: 0;
}

.section-title {
  font-size: 18px;
  font-weight: 600;
  color: #1D1D1F;
  margin: 0 0 20px;
  padding-bottom: 12px;
  border-bottom: 1px solid #E5E7EB;
}

.form-field {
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

.thumbnail-upload {
  border: 2px dashed #E5E7EB;
  border-radius: 12px;
  overflow: hidden;
}

.thumbnail-preview {
  position: relative;
  aspect-ratio: 16/9;
}

.thumbnail-preview img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.remove-thumbnail {
  position: absolute;
  top: 12px;
  right: 12px;
}

.thumbnail-placeholder {
  aspect-ratio: 16/9;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 12px;
  padding: 40px;
  text-align: center;
}

.thumbnail-placeholder p {
  color: #86868B;
  margin: 0;
}

.chapters-list {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.chapter-item {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 12px;
  background: #F9FAFB;
  border-radius: 12px;
  border: 1px solid #E5E7EB;
}

.chapter-handle {
  cursor: move;
  color: #86868B;
}

.chapter-content {
  flex: 1;
}

.add-chapter-btn {
  text-transform: none;
  font-weight: 500;
}

.dialog-actions {
  padding: 16px 24px;
  border-top: 1px solid #E5E7EB;
  justify-content: flex-end;
  gap: 12px;
}

.delete-item {
  color: #ef4444;
}

/* Responsive */
@media (max-width: 960px) {
  .courses-grid {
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

  .courses-grid {
    grid-template-columns: 1fr;
  }
}
</style>
