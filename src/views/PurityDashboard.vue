<template>
  <div class="purity-dashboard">
    <!-- Welcome Header -->
    <div class="dashboard-welcome">
      <div class="welcome-text">
        <p class="welcome-back">Bienvenue de retour,</p>
        <h1 class="user-name">{{ userName }}</h1>
        <p class="subtitle">Content de vous revoir! Consultez votre tableau de bord.</p>
      </div>
      <v-btn
        color="#4318FF"
        size="large"
        class="welcome-btn"
        prepend-icon="mdi-download"
      >
        Télécharger le rapport
      </v-btn>
    </div>

    <!-- Stats Cards Row -->
    <div class="stats-grid">
      <StatsCard
        icon="mdi-wallet"
        icon-bg="linear-gradient(135deg, #4318FF 0%, #6B46C1 100%)"
        label="Revenus du jour"
        :value="formatCurrency(todayRevenue)"
        :growth="12"
      />
      <StatsCard
        icon="mdi-account-group"
        icon-bg="linear-gradient(135deg, #01B574 0%, #05944F 100%)"
        label="Utilisateurs"
        :value="totalUsers"
        :growth="5"
      />
      <StatsCard
        icon="mdi-chart-line"
        icon-bg="linear-gradient(135deg, #FFB547 0%, #FF7A00 100%)"
        label="Nouveaux clients"
        :value="newClients"
        :growth="-2"
      />
      <StatsCard
        icon="mdi-cart"
        icon-bg="linear-gradient(135deg, #E91E63 0%, #C2185B 100%)"
        label="Total des ventes"
        :value="formatCurrency(totalSales)"
        :growth="8"
      />
    </div>

    <!-- Main Content Grid -->
    <div class="content-grid">
      <!-- Sales Overview Chart -->
      <PurityCard title="Aperçu des ventes" subtitle="Performance (+5%) supérieure au mois dernier" class="chart-card">
        <div class="chart-container">
          <canvas ref="salesChart"></canvas>
        </div>
      </PurityCard>

      <!-- Active Users Card -->
      <PurityCard class="gradient-card" variant="gradient">
        <template #header>
          <div class="gradient-card-header">
            <div class="gradient-icon">
              <v-icon icon="mdi-check-circle" color="white" size="32"></v-icon>
            </div>
            <h2 class="gradient-title">Auto-écoles actives</h2>
            <h1 class="gradient-value">{{ activeUsers }}</h1>
            <div class="gradient-progress">
              <div class="progress-info">
                <span>Objectif complété</span>
                <span class="progress-percent">{{ completionPercent }}%</span>
              </div>
              <v-progress-linear
                :model-value="completionPercent"
                color="white"
                background-color="rgba(255,255,255,0.3)"
                height="8"
                rounded
              ></v-progress-linear>
            </div>
          </div>
        </template>
      </PurityCard>
    </div>

    <!-- Projects & Orders Row -->
    <div class="content-grid-2">
      <!-- Projects -->
      <PurityCard title="Cours" subtitle="12 cours en cours">
        <div class="projects-list">
          <div
            v-for="project in projects"
            :key="project.id"
            class="project-item"
          >
            <div class="project-icon" :style="{ background: project.iconBg }">
              <v-icon :icon="project.icon" color="white" size="20"></v-icon>
            </div>
            <div class="project-info">
              <h4 class="project-name">{{ project.name }}</h4>
              <p class="project-company">{{ project.company }}</p>
            </div>
            <div class="project-budget">
              <span class="budget-label">Budget</span>
              <span class="budget-value">{{ formatCurrency(project.budget) }}</span>
            </div>
            <div class="project-completion">
              <span class="completion-percent">{{ project.completion }}%</span>
              <v-progress-linear
                :model-value="project.completion"
                color="#4318FF"
                height="4"
                rounded
              ></v-progress-linear>
            </div>
          </div>
        </div>
      </PurityCard>

      <!-- Order Overview -->
      <PurityCard title="Aperçu des commandes" subtitle="+30% ce mois-ci">
        <div class="orders-stats">
          <MiniStatistics
            v-for="order in orderStats"
            :key="order.label"
            :icon="order.icon"
            :icon-bg="order.iconBg"
            :label="order.label"
            :value="order.value"
            :show-arrow="true"
          />
        </div>
        <div class="chart-mini">
          <canvas ref="ordersChart"></canvas>
        </div>
      </PurityCard>
    </div>

    <!-- Recent Activity Table -->
    <PurityCard title="Activité récente" subtitle="Dernières transactions">
      <v-table class="purity-table">
        <thead>
          <tr>
            <th>AUTO-ÉCOLE</th>
            <th>FORMATEUR</th>
            <th>STATUT</th>
            <th>DATE</th>
            <th>MONTANT</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="activity in recentActivity" :key="activity.id">
            <td>
              <div class="table-company">
                <div class="company-logo" :style="{ background: activity.logoBg }">
                  {{ activity.company.charAt(0) }}
                </div>
                <span class="company-name">{{ activity.company }}</span>
              </div>
            </td>
            <td class="table-instructor">{{ activity.instructor }}</td>
            <td>
              <v-chip
                :color="getStatusColor(activity.status)"
                size="small"
                variant="flat"
              >
                {{ activity.status }}
              </v-chip>
            </td>
            <td class="table-date">{{ activity.date }}</td>
            <td class="table-amount">{{ formatCurrency(activity.amount) }}</td>
          </tr>
        </tbody>
      </v-table>
    </PurityCard>
  </div>
</template>

<script>
import { ref, computed, onMounted } from 'vue';
import { getAuth } from 'firebase/auth';
import { Chart, registerables } from 'chart.js';
import StatsCard from '@/components/purity/StatsCard.vue';
import PurityCard from '@/components/purity/PurityCard.vue';
import MiniStatistics from '@/components/purity/MiniStatistics.vue';

Chart.register(...registerables);

export default {
  name: 'PurityDashboard',
  components: {
    StatsCard,
    PurityCard,
    MiniStatistics
  },

  setup() {
    const auth = getAuth();
    const salesChart = ref(null);
    const ordersChart = ref(null);

    // Stats Data
    const todayRevenue = ref(53000);
    const totalUsers = ref(2300);
    const newClients = ref(3462);
    const totalSales = ref(103430);
    const activeUsers = ref(42);
    const completionPercent = ref(75);

    // Projects
    const projects = ref([
      {
        id: 1,
        name: 'Code de la route',
        company: 'Auto-École Premium',
        budget: 14000,
        completion: 60,
        icon: 'mdi-book-open-variant',
        iconBg: 'linear-gradient(135deg, #4318FF 0%, #6B46C1 100%)'
      },
      {
        id: 2,
        name: 'Conduite défensive',
        company: 'École de Conduite Pro',
        budget: 3000,
        completion: 35,
        icon: 'mdi-car',
        iconBg: 'linear-gradient(135deg, #01B574 0%, #05944F 100%)'
      },
      {
        id: 3,
        name: 'Formation accélérée',
        company: 'AutoDrive Plus',
        budget: 5000,
        completion: 90,
        icon: 'mdi-speedometer',
        iconBg: 'linear-gradient(135deg, #FFB547 0%, #FF7A00 100%)'
      },
      {
        id: 4,
        name: 'Perfectionnement',
        company: 'Drive Master',
        budget: 2000,
        completion: 45,
        icon: 'mdi-trophy',
        iconBg: 'linear-gradient(135deg, #E91E63 0%, #C2185B 100%)'
      }
    ]);

    // Order Stats
    const orderStats = ref([
      {
        icon: 'mdi-bell',
        iconBg: 'linear-gradient(135deg, #4318FF 0%, #6B46C1 100%)',
        label: 'En attente',
        value: '2935'
      },
      {
        icon: 'mdi-cart',
        iconBg: 'linear-gradient(135deg, #01B574 0%, #05944F 100%)',
        label: 'Complétées',
        value: '1344'
      },
      {
        icon: 'mdi-alert-circle',
        iconBg: 'linear-gradient(135deg, #E53E3E 0%, #C53030 100%)',
        label: 'Annulées',
        value: '234'
      }
    ]);

    // Recent Activity
    const recentActivity = ref([
      {
        id: 1,
        company: 'Auto-École Premium',
        instructor: 'Jean Dupont',
        status: 'Approuvé',
        date: '18 Nov 2025',
        amount: 2500,
        logoBg: '#4318FF'
      },
      {
        id: 2,
        company: 'École de Conduite Pro',
        instructor: 'Marie Martin',
        status: 'En attente',
        date: '17 Nov 2025',
        amount: 3200,
        logoBg: '#01B574'
      },
      {
        id: 3,
        company: 'AutoDrive Plus',
        instructor: 'Pierre Bernard',
        status: 'Approuvé',
        date: '16 Nov 2025',
        amount: 1800,
        logoBg: '#FFB547'
      },
      {
        id: 4,
        company: 'Drive Master',
        instructor: 'Sophie Dubois',
        status: 'Refusé',
        date: '15 Nov 2025',
        amount: 4100,
        logoBg: '#E91E63'
      }
    ]);

    const userName = computed(() => {
      const user = auth.currentUser;
      return user?.displayName || 'Utilisateur';
    });

    const formatCurrency = (value) => {
      return new Intl.NumberFormat('fr-FR', {
        style: 'currency',
        currency: 'EUR'
      }).format(value);
    };

    const getStatusColor = (status) => {
      const colors = {
        'Approuvé': 'success',
        'En attente': 'warning',
        'Refusé': 'error'
      };
      return colors[status] || 'default';
    };

    const initSalesChart = () => {
      if (salesChart.value) {
        const ctx = salesChart.value.getContext('2d');
        new Chart(ctx, {
          type: 'line',
          data: {
            labels: ['Jan', 'Fév', 'Mar', 'Avr', 'Mai', 'Juin', 'Juil', 'Août', 'Sep', 'Oct', 'Nov', 'Déc'],
            datasets: [
              {
                label: 'Ventes mobiles',
                data: [50, 40, 300, 220, 500, 250, 400, 230, 500, 450, 600, 550],
                borderColor: '#4318FF',
                backgroundColor: 'rgba(67, 24, 255, 0.1)',
                fill: true,
                tension: 0.4,
                borderWidth: 3,
                pointRadius: 0,
                pointHoverRadius: 6,
                pointHoverBackgroundColor: '#4318FF',
                pointHoverBorderColor: 'white',
                pointHoverBorderWidth: 2
              },
              {
                label: 'Ventes site web',
                data: [30, 90, 40, 140, 290, 290, 340, 230, 400, 350, 500, 420],
                borderColor: '#01B574',
                backgroundColor: 'rgba(1, 181, 116, 0.1)',
                fill: true,
                tension: 0.4,
                borderWidth: 3,
                pointRadius: 0,
                pointHoverRadius: 6,
                pointHoverBackgroundColor: '#01B574',
                pointHoverBorderColor: 'white',
                pointHoverBorderWidth: 2
              }
            ]
          },
          options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
              legend: {
                display: true,
                position: 'top',
                align: 'end',
                labels: {
                  boxWidth: 8,
                  boxHeight: 8,
                  usePointStyle: true,
                  pointStyle: 'circle',
                  font: {
                    size: 12,
                    family: 'Inter, sans-serif',
                    weight: '500'
                  },
                  color: '#A0AEC0'
                }
              },
              tooltip: {
                backgroundColor: 'white',
                titleColor: '#2D3748',
                bodyColor: '#2D3748',
                borderColor: '#E9EDF7',
                borderWidth: 1,
                padding: 12,
                displayColors: true,
                callbacks: {
                  label: function(context) {
                    return context.dataset.label + ': ' + context.parsed.y + 'k €';
                  }
                }
              }
            },
            scales: {
              y: {
                beginAtZero: true,
                grid: {
                  color: '#E9EDF7',
                  drawBorder: false
                },
                ticks: {
                  color: '#A0AEC0',
                  font: {
                    size: 11
                  },
                  callback: function(value) {
                    return value + 'k';
                  }
                }
              },
              x: {
                grid: {
                  display: false,
                  drawBorder: false
                },
                ticks: {
                  color: '#A0AEC0',
                  font: {
                    size: 11
                  }
                }
              }
            }
          }
        });
      }
    };

    const initOrdersChart = () => {
      if (ordersChart.value) {
        const ctx = ordersChart.value.getContext('2d');
        new Chart(ctx, {
          type: 'bar',
          data: {
            labels: ['Lun', 'Mar', 'Mer', 'Jeu', 'Ven', 'Sam', 'Dim'],
            datasets: [{
              data: [150, 230, 180, 220, 250, 180, 200],
              backgroundColor: '#4318FF',
              borderRadius: 8,
              barThickness: 12
            }]
          },
          options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
              legend: { display: false },
              tooltip: {
                backgroundColor: 'white',
                titleColor: '#2D3748',
                bodyColor: '#2D3748',
                borderColor: '#E9EDF7',
                borderWidth: 1,
                padding: 8
              }
            },
            scales: {
              y: {
                display: false,
                beginAtZero: true
              },
              x: {
                grid: { display: false },
                ticks: {
                  color: '#A0AEC0',
                  font: { size: 10 }
                }
              }
            }
          }
        });
      }
    };

    onMounted(() => {
      setTimeout(() => {
        initSalesChart();
        initOrdersChart();
      }, 100);
    });

    return {
      userName,
      todayRevenue,
      totalUsers,
      newClients,
      totalSales,
      activeUsers,
      completionPercent,
      projects,
      orderStats,
      recentActivity,
      salesChart,
      ordersChart,
      formatCurrency,
      getStatusColor
    };
  }
};
</script>

<style scoped>
.purity-dashboard {
  padding: 0;
}

/* Welcome Section */
.dashboard-welcome {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: 32px;
}

.welcome-text {
  flex: 1;
}

.welcome-back {
  margin: 0 0 4px;
  font-size: 14px;
  color: #A0AEC0;
  font-weight: 500;
}

.user-name {
  margin: 0 0 8px;
  font-size: 34px;
  font-weight: 700;
  color: #2D3748;
  background: linear-gradient(135deg, #4318FF 0%, #6B46C1 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.subtitle {
  margin: 0;
  font-size: 14px;
  color: #A0AEC0;
  font-weight: 500;
}

.welcome-btn {
  border-radius: 12px;
  font-weight: 600;
  text-transform: none;
  box-shadow: 0 4px 12px rgba(67, 24, 255, 0.3);
}

/* Stats Grid */
.stats-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 20px;
  margin-bottom: 32px;
}

/* Content Grid */
.content-grid {
  display: grid;
  grid-template-columns: 2fr 1fr;
  gap: 24px;
  margin-bottom: 24px;
}

.chart-card {
  min-height: 400px;
}

.chart-container {
  height: 300px;
  padding-top: 16px;
}

/* Gradient Card */
.gradient-card {
  background: linear-gradient(135deg, #4318FF 0%, #6B46C1 100%);
  box-shadow: 0 8px 24px rgba(67, 24, 255, 0.3);
}

.gradient-card-header {
  padding: 0;
  text-align: center;
}

.gradient-icon {
  width: 64px;
  height: 64px;
  background: rgba(255, 255, 255, 0.2);
  border-radius: 16px;
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 0 auto 16px;
}

.gradient-title {
  margin: 0 0 8px;
  font-size: 14px;
  color: rgba(255, 255, 255, 0.8);
  font-weight: 500;
  text-transform: uppercase;
  letter-spacing: 0.5px;
}

.gradient-value {
  margin: 0 0 24px;
  font-size: 42px;
  font-weight: 700;
  color: white;
}

.gradient-progress {
  margin-top: 24px;
}

.progress-info {
  display: flex;
  justify-content: space-between;
  margin-bottom: 8px;
  font-size: 13px;
  color: rgba(255, 255, 255, 0.9);
  font-weight: 500;
}

.progress-percent {
  font-weight: 700;
}

/* Content Grid 2 */
.content-grid-2 {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 24px;
  margin-bottom: 24px;
}

/* Projects List */
.projects-list {
  display: flex;
  flex-direction: column;
  gap: 16px;
  padding-top: 8px;
}

.project-item {
  display: grid;
  grid-template-columns: auto 1fr auto auto;
  gap: 16px;
  align-items: center;
  padding: 16px;
  background: #F8F9FA;
  border-radius: 12px;
  transition: all 0.3s ease;
}

.project-item:hover {
  background: #E9EDF7;
  transform: translateX(4px);
}

.project-icon {
  width: 40px;
  height: 40px;
  border-radius: 10px;
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 4px 12px rgba(67, 24, 255, 0.2);
}

.project-info {
  min-width: 0;
}

.project-name {
  margin: 0 0 4px;
  font-size: 14px;
  font-weight: 600;
  color: #2D3748;
}

.project-company {
  margin: 0;
  font-size: 12px;
  color: #A0AEC0;
}

.project-budget {
  display: flex;
  flex-direction: column;
  align-items: flex-end;
}

.budget-label {
  font-size: 11px;
  color: #A0AEC0;
  text-transform: uppercase;
  margin-bottom: 4px;
}

.budget-value {
  font-size: 14px;
  font-weight: 700;
  color: #2D3748;
}

.project-completion {
  min-width: 80px;
}

.completion-percent {
  display: block;
  font-size: 12px;
  font-weight: 600;
  color: #4318FF;
  margin-bottom: 6px;
}

/* Orders Stats */
.orders-stats {
  display: flex;
  flex-direction: column;
  gap: 12px;
  padding-top: 8px;
  margin-bottom: 20px;
}

.chart-mini {
  height: 150px;
  padding-top: 16px;
}

/* Table */
.purity-table {
  background: transparent;
}

.purity-table thead th {
  font-size: 11px;
  font-weight: 600;
  color: #A0AEC0;
  text-transform: uppercase;
  letter-spacing: 0.5px;
  padding: 12px 16px;
  border-bottom: 2px solid #E9EDF7;
}

.purity-table tbody td {
  padding: 16px;
  font-size: 14px;
  color: #2D3748;
  border-bottom: 1px solid #E9EDF7;
}

.table-company {
  display: flex;
  align-items: center;
  gap: 12px;
}

.company-logo {
  width: 32px;
  height: 32px;
  border-radius: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  font-weight: 700;
  font-size: 14px;
}

.company-name {
  font-weight: 600;
  color: #2D3748;
}

.table-instructor {
  font-weight: 500;
}

.table-date {
  color: #A0AEC0;
}

.table-amount {
  font-weight: 700;
  color: #2D3748;
}

/* Responsive */
@media (max-width: 1200px) {
  .content-grid {
    grid-template-columns: 1fr;
  }

  .content-grid-2 {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 768px) {
  .dashboard-welcome {
    flex-direction: column;
    gap: 16px;
  }

  .stats-grid {
    grid-template-columns: 1fr;
  }

  .project-item {
    grid-template-columns: 1fr;
    text-align: center;
  }

  .project-icon {
    margin: 0 auto;
  }

  .project-budget,
  .project-completion {
    align-items: center;
  }
}
</style>
