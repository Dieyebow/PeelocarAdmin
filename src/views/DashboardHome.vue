<template>
  <div class="modern-dashboard">
    <!-- Welcome Header -->
    <div class="dashboard-header">
      <div class="welcome-section">
        <h1 class="greeting">Bonjour, {{ userName }} 👋</h1>
        <p class="subtitle">Prêt à continuer votre apprentissage ?</p>
      </div>
      <div class="header-actions">
        <v-text-field
          v-model="search"
          placeholder="Rechercher un cours..."
          prepend-inner-icon="mdi-magnify"
          variant="solo"
          density="comfortable"
          hide-details
          class="search-bar"
          rounded
        ></v-text-field>
      </div>
    </div>

    <!-- Featured Course Banner -->
    <div class="featured-banner">
      <div class="banner-content">
        <div class="banner-text">
          <span class="banner-tag">COURS EN LIGNE</span>
          <h2 class="banner-title">Améliorez vos compétences avec des cours professionnels</h2>
          <p class="banner-subtitle">Accédez à plus de 100 cours de code de la route</p>
          <v-btn color="white" variant="elevated" size="large" rounded class="banner-btn">
            Commencer maintenant
            <v-icon end>mdi-arrow-right</v-icon>
          </v-btn>
        </div>
        <div class="banner-visual">
          <div class="pulse-circle"></div>
          <div class="stats-mini">
            <div class="stat-item">
              <span class="stat-number">32%</span>
              <span class="stat-label">Progression</span>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Quick Stats Cards -->
    <div class="quick-stats">
      <div class="stat-card" v-for="(stat, index) in quickStats" :key="index">
        <div class="stat-icon-wrapper" :style="{ background: stat.color }">
          <v-icon :icon="stat.icon" color="white" size="24"></v-icon>
        </div>
        <div class="stat-info">
          <span class="stat-value">{{ stat.watched }}/{{ stat.total }}</span>
          <span class="stat-title">{{ stat.title }}</span>
        </div>
        <v-btn icon="mdi-dots-vertical" variant="text" size="small" class="stat-menu"></v-btn>
      </div>
    </div>

    <!-- Main Content Grid -->
    <div class="content-grid">
      <!-- Continue Watching Section -->
      <div class="section">
        <div class="section-header">
          <h3 class="section-title">Continuer à regarder</h3>
          <v-btn variant="text" color="primary" class="see-all">
            Voir tout
            <v-icon end size="small">mdi-chevron-right</v-icon>
          </v-btn>
        </div>

        <div class="courses-carousel">
          <div class="course-card" v-for="course in continueWatching" :key="course.id">
            <div class="course-thumbnail">
              <img :src="course.thumbnail" :alt="course.title" />
              <button class="favorite-btn">
                <v-icon>mdi-heart-outline</v-icon>
              </button>
              <div class="course-progress-overlay">
                <v-progress-linear
                  :model-value="course.progress"
                  color="white"
                  height="4"
                  rounded
                ></v-progress-linear>
              </div>
            </div>
            <div class="course-info">
              <span class="course-category" :style="{ color: course.categoryColor }">
                <v-icon size="14" :color="course.categoryColor">{{ course.categoryIcon }}</v-icon>
                {{ course.category }}
              </span>
              <h4 class="course-title">{{ course.title }}</h4>
              <div class="course-meta">
                <div class="mentor-info">
                  <v-avatar size="24">
                    <img :src="course.mentorAvatar" :alt="course.mentor" />
                  </v-avatar>
                  <span>{{ course.mentor }}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Statistics Card -->
      <div class="stats-card">
        <div class="stats-header">
          <div class="user-avatar-section">
            <v-avatar size="80" class="user-avatar-large">
              <img v-if="userPhoto" :src="userPhoto" />
              <span v-else>{{ userInitials }}</span>
            </v-avatar>
            <div class="completion-badge">32%</div>
          </div>
          <h3 class="stats-greeting">Bonjour {{ userName }} 🔥</h3>
          <p class="stats-subtitle">Continuez votre apprentissage pour atteindre votre objectif!</p>
        </div>

        <div class="chart-container">
          <canvas ref="progressChart"></canvas>
        </div>

        <div class="weekly-stats">
          <div class="week-day" v-for="day in weeklyData" :key="day.day">
            <div class="bar-container">
              <div class="bar" :style="{ height: day.value + '%', background: day.active ? '#6C5DD3' : '#E8E8EA' }"></div>
            </div>
            <span class="day-label">{{ day.label }}</span>
          </div>
        </div>
      </div>
    </div>

    <!-- Your Mentors Section -->
    <div class="section">
      <div class="section-header">
        <h3 class="section-title">Vos formateurs</h3>
        <v-btn icon="mdi-plus" variant="outlined" size="small" rounded></v-btn>
      </div>

      <div class="mentors-list">
        <div class="mentor-card" v-for="mentor in mentors" :key="mentor.id">
          <v-avatar size="48">
            <img :src="mentor.avatar" :alt="mentor.name" />
          </v-avatar>
          <div class="mentor-info">
            <h4 class="mentor-name">{{ mentor.name }}</h4>
            <span class="mentor-role">{{ mentor.role }}</span>
          </div>
          <v-btn variant="outlined" size="small" color="primary" rounded>
            <v-icon start size="16">mdi-account-plus-outline</v-icon>
            Suivre
          </v-btn>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { ref, computed, onMounted } from 'vue';
import { getAuth } from 'firebase/auth';
import { Chart, registerables } from 'chart.js';
import axios from 'axios';

Chart.register(...registerables);

export default {
  name: 'DashboardHome',

  setup() {
    const auth = getAuth();
    const search = ref('');
    const progressChart = ref(null);
    const loading = ref(true);
    const statsData = ref({
      totalAutoEcoles: 0,
      totalEleves: 0,
      totalQuiz: 0,
      totalCours: 0
    });

    const quickStats = ref([
      {
        icon: 'mdi-pencil-box-outline',
        title: 'Code de la route',
        watched: 2,
        total: 8,
        color: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'
      },
      {
        icon: 'mdi-home-outline',
        title: 'Signalisation',
        watched: 3,
        total: 8,
        color: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)'
      },
      {
        icon: 'mdi-desktop-mac-dashboard',
        title: 'Conduite',
        watched: 6,
        total: 12,
        color: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)'
      }
    ]);

    const continueWatching = ref([
      {
        id: 1,
        title: 'Guide du débutant pour devenir un conducteur professionnel',
        category: 'CODE DE LA ROUTE',
        categoryColor: '#6C5DD3',
        categoryIcon: 'mdi-card-text',
        thumbnail: 'https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?w=400&h=250&fit=crop',
        mentor: 'Leonardo Samsul',
        mentorAvatar: 'https://i.pravatar.cc/150?img=12',
        progress: 45,
        duration: '2 heures',
        videos: 24
      },
      {
        id: 2,
        title: 'Optimiser votre expérience avec la meilleure conduite',
        category: 'CONDUITE',
        categoryColor: '#FF6B9D',
        categoryIcon: 'mdi-star-outline',
        thumbnail: 'https://images.unsplash.com/photo-1494515843206-f3117d3f51b7?w=400&h=250&fit=crop',
        mentor: 'Bayu Salto',
        mentorAvatar: 'https://i.pravatar.cc/150?img=33',
        progress: 67,
        duration: '1.5 heures',
        videos: 18
      },
      {
        id: 3,
        title: 'Réviser et rafraîchir les règles de sécurité',
        category: 'SÉCURITÉ',
        categoryColor: '#FF9A3D',
        categoryIcon: 'mdi-shield-check',
        thumbnail: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=400&h=250&fit=crop',
        mentor: 'Padhang Satrio',
        mentorAvatar: 'https://i.pravatar.cc/150?img=68',
        progress: 23,
        duration: '3 heures',
        videos: 32
      }
    ]);

    const weeklyData = ref([
      { day: 1, label: '1-10 Aug', value: 35, active: false },
      { day: 2, label: '11-20 Aug', value: 75, active: true },
      { day: 3, label: '21-30 Aug', value: 50, active: false },
      { day: 4, label: '21-30 Aug', value: 100, active: true },
      { day: 5, label: '1-10 Sep', value: 40, active: false }
    ]);

    const mentors = ref([
      {
        id: 1,
        name: 'Padhang Satrio',
        role: 'Formateur',
        avatar: 'https://i.pravatar.cc/150?img=68'
      },
      {
        id: 2,
        name: 'Zakir Horizontal',
        role: 'Formateur',
        avatar: 'https://i.pravatar.cc/150?img=15'
      },
      {
        id: 3,
        name: 'Leonardo Samsul',
        role: 'Formateur',
        avatar: 'https://i.pravatar.cc/150?img=12'
      }
    ]);

    const userName = computed(() => {
      const user = auth.currentUser;
      return user?.displayName?.split(' ')[0] || 'Utilisateur';
    });

    const userInitials = computed(() => {
      const user = auth.currentUser;
      if (user?.displayName) {
        return user.displayName.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2);
      }
      return 'U';
    });

    const userPhoto = computed(() => {
      return auth.currentUser?.photoURL || null;
    });

    const loadDashboardStats = async () => {
      loading.value = true;
      try {
        axios.defaults.headers.common['Authorization'] = localStorage.token;

        // Charger les statistiques en parallèle
        const [elevesResponse, autoecolesResponse] = await Promise.all([
          axios.get('https://autoecole.mojay.pro/get/list/eleves'),
          axios.get('https://autoecole.mojay.pro/get/list/autoecole')
        ]);

        // Mettre à jour les statistiques
        if (elevesResponse.data.eleves) {
          statsData.value.totalEleves = elevesResponse.data.eleves.length;
        }

        if (autoecolesResponse.data.autoecoles) {
          statsData.value.totalAutoEcoles = autoecolesResponse.data.autoecoles.length;
        }

        // Mettre à jour les stats rapides avec les vraies données
        quickStats.value[0].watched = Math.floor(statsData.value.totalEleves / 10);
        quickStats.value[0].total = Math.ceil(statsData.value.totalEleves / 5);

        quickStats.value[1].watched = Math.floor(statsData.value.totalAutoEcoles / 2);
        quickStats.value[1].total = statsData.value.totalAutoEcoles;

      } catch (error) {
        console.error('Erreur lors du chargement des statistiques:', error);
      } finally {
        loading.value = false;
      }
    };

    const initChart = () => {
      if (progressChart.value) {
        const ctx = progressChart.value.getContext('2d');
        new Chart(ctx, {
          type: 'line',
          data: {
            labels: ['1-10', '11-20', '21-30'],
            datasets: [{
              data: [20, 45, 32],
              borderColor: '#6C5DD3',
              backgroundColor: 'rgba(108, 93, 211, 0.1)',
              fill: true,
              tension: 0.4,
              borderWidth: 3,
              pointRadius: 0
            }]
          },
          options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
              legend: { display: false }
            },
            scales: {
              y: {
                display: false,
                beginAtZero: true,
                max: 60
              },
              x: {
                display: false
              }
            }
          }
        });
      }
    };

    onMounted(() => {
      loadDashboardStats();
      setTimeout(initChart, 100);
    });

    return {
      search,
      quickStats,
      continueWatching,
      weeklyData,
      mentors,
      userName,
      userInitials,
      userPhoto,
      progressChart
    };
  }
};
</script>

<style scoped>
.modern-dashboard {
  padding: 32px;
  background: #FAFBFC;
  min-height: 100vh;
}

/* Header */
.dashboard-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 32px;
}

.greeting {
  font-size: 32px;
  font-weight: 600;
  color: #1D1D1F;
  margin: 0 0 4px;
}

.subtitle {
  font-size: 15px;
  color: #86868B;
  margin: 0;
}

.search-bar {
  max-width: 400px;
}

/* Featured Banner */
.featured-banner {
  background: linear-gradient(135deg, #6C5DD3 0%, #8B7FE8 100%);
  border-radius: 24px;
  padding: 48px;
  margin-bottom: 32px;
  position: relative;
  overflow: hidden;
}

.featured-banner::before {
  content: '';
  position: absolute;
  top: -50%;
  right: -10%;
  width: 500px;
  height: 500px;
  background: radial-gradient(circle, rgba(255,255,255,0.1) 0%, transparent 70%);
  border-radius: 50%;
}

.banner-content {
  display: flex;
  justify-content: space-between;
  align-items: center;
  position: relative;
  z-index: 1;
}

.banner-tag {
  display: inline-block;
  background: rgba(255, 255, 255, 0.2);
  padding: 6px 16px;
  border-radius: 20px;
  font-size: 11px;
  font-weight: 600;
  letter-spacing: 1px;
  color: white;
  margin-bottom: 16px;
}

.banner-title {
  font-size: 36px;
  font-weight: 700;
  color: white;
  margin: 0 0 12px;
  max-width: 500px;
  line-height: 1.2;
}

.banner-subtitle {
  font-size: 16px;
  color: rgba(255, 255, 255, 0.9);
  margin: 0 0 32px;
}

.banner-btn {
  font-weight: 600;
  text-transform: none;
  padding: 12px 32px !important;
  height: 48px !important;
}

.banner-visual {
  position: relative;
}

.pulse-circle {
  width: 200px;
  height: 200px;
  background: rgba(255, 255, 255, 0.1);
  border-radius: 50%;
  position: relative;
  animation: pulse 3s ease-in-out infinite;
}

@keyframes pulse {
  0%, 100% { transform: scale(1); opacity: 0.5; }
  50% { transform: scale(1.1); opacity: 0.8; }
}

.stats-mini {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  background: white;
  padding: 24px;
  border-radius: 20px;
  box-shadow: 0 10px 40px rgba(0,0,0,0.1);
}

.stat-item {
  display: flex;
  flex-direction: column;
  align-items: center;
}

.stat-number {
  font-size: 32px;
  font-weight: 700;
  color: #6C5DD3;
}

.stat-label {
  font-size: 12px;
  color: #86868B;
  margin-top: 4px;
}

/* Quick Stats */
.quick-stats {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 20px;
  margin-bottom: 32px;
}

.stat-card {
  background: white;
  border-radius: 16px;
  padding: 20px;
  display: flex;
  align-items: center;
  gap: 16px;
  box-shadow: 0 2px 8px rgba(0,0,0,0.04);
  transition: all 0.3s ease;
}

.stat-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 8px 24px rgba(0,0,0,0.08);
}

.stat-icon-wrapper {
  width: 48px;
  height: 48px;
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.stat-info {
  flex: 1;
  display: flex;
  flex-direction: column;
}

.stat-value {
  font-size: 16px;
  font-weight: 600;
  color: #1D1D1F;
}

.stat-title {
  font-size: 13px;
  color: #86868B;
}

/* Content Grid */
.content-grid {
  display: grid;
  grid-template-columns: 1fr 380px;
  gap: 32px;
  margin-bottom: 32px;
}

/* Section */
.section {
  margin-bottom: 32px;
}

.section-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20px;
}

.section-title {
  font-size: 22px;
  font-weight: 600;
  color: #1D1D1F;
  margin: 0;
}

.see-all {
  text-transform: none;
  font-weight: 500;
}

/* Courses Carousel */
.courses-carousel {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: 24px;
}

.course-card {
  background: white;
  border-radius: 16px;
  overflow: hidden;
  box-shadow: 0 2px 8px rgba(0,0,0,0.04);
  transition: all 0.3s ease;
  cursor: pointer;
}

.course-card:hover {
  transform: translateY(-8px);
  box-shadow: 0 12px 32px rgba(0,0,0,0.12);
}

.course-thumbnail {
  position: relative;
  width: 100%;
  height: 180px;
  overflow: hidden;
}

.course-thumbnail img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.3s ease;
}

.course-card:hover .course-thumbnail img {
  transform: scale(1.05);
}

.favorite-btn {
  position: absolute;
  top: 12px;
  right: 12px;
  background: rgba(255, 255, 255, 0.9);
  backdrop-filter: blur(10px);
  border: none;
  width: 36px;
  height: 36px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: all 0.3s ease;
}

.favorite-btn:hover {
  background: white;
  transform: scale(1.1);
}

.course-progress-overlay {
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  padding: 0 16px 12px;
}

.course-info {
  padding: 20px;
}

.course-category {
  font-size: 11px;
  font-weight: 600;
  letter-spacing: 0.5px;
  display: flex;
  align-items: center;
  gap: 4px;
  margin-bottom: 8px;
}

.course-title {
  font-size: 16px;
  font-weight: 600;
  color: #1D1D1F;
  margin: 0 0 12px;
  line-height: 1.4;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.course-meta {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.mentor-info {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 13px;
  color: #86868B;
}

/* Stats Card */
.stats-card {
  background: white;
  border-radius: 20px;
  padding: 32px;
  box-shadow: 0 2px 8px rgba(0,0,0,0.04);
}

.stats-header {
  text-align: center;
  margin-bottom: 24px;
}

.user-avatar-section {
  position: relative;
  display: inline-block;
  margin-bottom: 16px;
}

.user-avatar-large {
  border: 4px solid #F5F5F7;
}

.completion-badge {
  position: absolute;
  top: -8px;
  right: -8px;
  background: #6C5DD3;
  color: white;
  font-size: 13px;
  font-weight: 700;
  padding: 6px 12px;
  border-radius: 20px;
  border: 3px solid white;
}

.stats-greeting {
  font-size: 20px;
  font-weight: 600;
  color: #1D1D1F;
  margin: 0 0 8px;
}

.stats-subtitle {
  font-size: 13px;
  color: #86868B;
  margin: 0;
  line-height: 1.5;
}

.chart-container {
  height: 120px;
  margin: 24px 0;
}

.weekly-stats {
  display: flex;
  justify-content: space-between;
  gap: 12px;
}

.week-day {
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
}

.bar-container {
  width: 100%;
  height: 80px;
  display: flex;
  align-items: flex-end;
}

.bar {
  width: 100%;
  border-radius: 8px 8px 0 0;
  transition: all 0.3s ease;
  min-height: 8px;
}

.day-label {
  font-size: 11px;
  color: #86868B;
  white-space: nowrap;
}

/* Mentors List */
.mentors-list {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.mentor-card {
  background: white;
  border-radius: 16px;
  padding: 20px;
  display: flex;
  align-items: center;
  gap: 16px;
  box-shadow: 0 2px 8px rgba(0,0,0,0.04);
  transition: all 0.3s ease;
}

.mentor-card:hover {
  transform: translateX(4px);
  box-shadow: 0 4px 16px rgba(0,0,0,0.08);
}

.mentor-info {
  flex: 1;
}

.mentor-name {
  font-size: 15px;
  font-weight: 600;
  color: #1D1D1F;
  margin: 0 0 4px;
}

.mentor-role {
  font-size: 13px;
  color: #86868B;
}

/* Responsive */
@media (max-width: 1200px) {
  .content-grid {
    grid-template-columns: 1fr;
  }

  .stats-card {
    max-width: 600px;
    margin: 0 auto;
  }
}

@media (max-width: 768px) {
  .modern-dashboard {
    padding: 16px;
  }

  .dashboard-header {
    flex-direction: column;
    align-items: flex-start;
    gap: 16px;
  }

  .search-bar {
    max-width: 100%;
  }

  .featured-banner {
    padding: 32px 24px;
  }

  .banner-content {
    flex-direction: column;
    text-align: center;
  }

  .banner-title {
    font-size: 28px;
  }

  .banner-visual {
    display: none;
  }

  .quick-stats {
    grid-template-columns: 1fr;
  }

  .courses-carousel {
    grid-template-columns: 1fr;
  }
}
</style>
