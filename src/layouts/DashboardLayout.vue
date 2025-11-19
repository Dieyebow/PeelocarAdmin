<template>
  <v-app>
    <v-navigation-drawer
      v-model="drawer"
      :rail="rail"
      permanent
      class="dashboard-sidebar purity-sidebar"
      color="white"
      :width="275"
      elevation="0"
    >
      <!-- Logo / Brand -->
      <div class="sidebar-header">
        <transition name="fade">
          <div v-if="!rail" class="logo-full">
            <div class="logo-icon">
              <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.4 2.9A3.7 3.7 0 0 0 2 12v4c0 .6.4 1 1 1h2"/>
                <circle cx="7" cy="17" r="2"/>
                <circle cx="17" cy="17" r="2"/>
              </svg>
            </div>
            <div class="logo-text">
              <h3>Auto-École</h3>
              <span>Gestion</span>
            </div>
          </div>
        </transition>

        <v-btn
          :icon="rail ? 'mdi-menu' : 'mdi-menu-open'"
          variant="text"
          @click="rail = !rail"
          class="rail-toggle"
        ></v-btn>
      </div>

      <v-divider></v-divider>

      <!-- Navigation Menu -->
      <v-list nav class="sidebar-menu">
        <v-list-item
          v-for="item in menuItems"
          :key="item.path"
          :to="item.path"
          :prepend-icon="item.icon"
          :title="item.title"
          :value="item.path"
          active-class="menu-item-active"
          class="menu-item"
          rounded="lg"
        >
          <template v-slot:append v-if="item.badge && !rail">
            <v-badge
              :content="item.badge"
              color="error"
              inline
            ></v-badge>
          </template>
        </v-list-item>
      </v-list>

      <template v-slot:append>
        <div class="sidebar-footer pa-4">
          <v-divider class="mb-4"></v-divider>

          <v-menu location="top" :close-on-content-click="false">
            <template v-slot:activator="{ props }">
              <div class="user-profile" v-bind="props">
                <v-avatar :size="rail ? 32 : 40" color="primary">
                  <img v-if="user.photoURL" :src="user.photoURL" :alt="user.displayName" />
                  <span v-else>{{ userInitials }}</span>
                </v-avatar>

                <transition name="fade">
                  <div v-if="!rail" class="user-info">
                    <div class="user-name">{{ user.displayName || 'Utilisateur' }}</div>
                    <div class="user-email">{{ user.email }}</div>
                  </div>
                </transition>
              </div>
            </template>

            <v-list class="user-menu">
              <v-list-item>
                <template v-slot:prepend>
                  <v-avatar color="primary">
                    <img v-if="user.photoURL" :src="user.photoURL" :alt="user.displayName" />
                    <span v-else>{{ userInitials }}</span>
                  </v-avatar>
                </template>
                <v-list-item-title>{{ user.displayName }}</v-list-item-title>
                <v-list-item-subtitle>{{ user.email }}</v-list-item-subtitle>
              </v-list-item>

              <v-divider></v-divider>

              <v-list-item prepend-icon="mdi-account-circle" title="Mon profil"></v-list-item>
              <v-list-item prepend-icon="mdi-cog" title="Paramètres"></v-list-item>

              <v-divider></v-divider>

              <v-list-item
                prepend-icon="mdi-logout"
                title="Se déconnecter"
                @click="logout"
                class="logout-item"
              ></v-list-item>
            </v-list>
          </v-menu>
        </div>
      </template>
    </v-navigation-drawer>

    <!-- App Bar -->
    <v-app-bar elevation="0" class="dashboard-appbar" color="white">
      <v-app-bar-title class="page-title">
        {{ currentPageTitle }}
      </v-app-bar-title>

      <v-spacer></v-spacer>

      <!-- Search -->
      <v-text-field
        v-model="search"
        prepend-inner-icon="mdi-magnify"
        placeholder="Rechercher..."
        variant="outlined"
        density="compact"
        hide-details
        class="search-field"
        single-line
        clearable
      ></v-text-field>

      <v-spacer></v-spacer>

      <!-- Notifications -->
      <v-menu offset-y>
        <template v-slot:activator="{ props }">
          <v-btn icon v-bind="props" class="mr-2">
            <v-badge
              v-if="notifications.length > 0"
              :content="notifications.length"
              color="error"
              overlap
            >
              <v-icon>mdi-bell-outline</v-icon>
            </v-badge>
            <v-icon v-else>mdi-bell-outline</v-icon>
          </v-btn>
        </template>

        <v-list class="notifications-list">
          <v-list-subheader>Notifications</v-list-subheader>

          <v-list-item
            v-for="(notification, index) in notifications"
            :key="index"
            class="notification-item"
          >
            <template v-slot:prepend>
              <v-avatar :color="notification.color" size="40">
                <v-icon color="white" size="20">{{ notification.icon }}</v-icon>
              </v-avatar>
            </template>

            <v-list-item-title>{{ notification.title }}</v-list-item-title>
            <v-list-item-subtitle>{{ notification.subtitle }}</v-list-item-subtitle>
          </v-list-item>

          <v-divider v-if="notifications.length > 0"></v-divider>

          <v-list-item v-if="notifications.length === 0">
            <v-list-item-title class="text-center text-grey">
              Aucune notification
            </v-list-item-title>
          </v-list-item>

          <v-list-item v-else>
            <v-btn block variant="text" color="primary">
              Voir tout
            </v-btn>
          </v-list-item>
        </v-list>
      </v-menu>
    </v-app-bar>

    <!-- Main Content -->
    <v-main class="dashboard-main">
      <div class="main-content">
        <router-view v-slot="{ Component }">
          <transition name="page" mode="out-in">
            <component :is="Component" />
          </transition>
        </router-view>
      </div>
    </v-main>
  </v-app>
</template>

<script>
import { ref, computed, onMounted } from 'vue';
import { useRouter, useRoute } from 'vue-router';
import { getAuth, signOut } from 'firebase/auth';

export default {
  name: 'DashboardLayout',

  setup() {
    const router = useRouter();
    const route = useRoute();
    const auth = getAuth();

    const drawer = ref(true);
    const rail = ref(false);
    const search = ref('');

    const user = ref({
      displayName: '',
      email: '',
      photoURL: ''
    });

    const menuItems = ref([
      {
        title: 'Tableau de bord',
        icon: 'mdi-view-dashboard',
        path: '/dashboard',
      },
      {
        title: 'Statistiques',
        icon: 'mdi-chart-line',
        path: '/dashboard/kpis',
      },
      {
        title: 'Échanges',
        icon: 'mdi-message-text',
        path: '/dashboard/exchange',
      },
      {
        title: 'Auto-écoles',
        icon: 'mdi-car',
        path: '/dashboard/autoecoles',
      },
      {
        title: 'Élèves',
        icon: 'mdi-account-group',
        path: '/dashboard/eleves',
      },
      {
        title: 'Quiz',
        icon: 'mdi-help-box',
        path: '/dashboard/quiz',
      },
      {
        title: 'Cours',
        icon: 'mdi-book-open-page-variant',
        path: '/dashboard/cours',
      },
    ]);

    const notifications = ref([
      {
        title: 'Nouvel élève inscrit',
        subtitle: 'Il y a 5 minutes',
        icon: 'mdi-account-plus',
        color: 'success'
      },
      {
        title: 'Quiz complété',
        subtitle: 'Il y a 1 heure',
        icon: 'mdi-check-circle',
        color: 'info'
      }
    ]);

    const currentPageTitle = computed(() => {
      const currentItem = menuItems.value.find(item => item.path === route.path);
      return currentItem ? currentItem.title : 'Dashboard';
    });

    const userInitials = computed(() => {
      if (user.value.displayName) {
        return user.value.displayName
          .split(' ')
          .map(n => n[0])
          .join('')
          .toUpperCase()
          .slice(0, 2);
      }
      return 'U';
    });

    const checkCurrentUser = () => {
      const currentUser = auth.currentUser;
      if (currentUser) {
        user.value = {
          displayName: currentUser.displayName || '',
          email: currentUser.email || '',
          photoURL: currentUser.photoURL || ''
        };
      }
    };

    const logout = async () => {
      try {
        await signOut(auth);
        localStorage.removeItem('token');
        router.push('/connexion');
      } catch (error) {
        console.error('Erreur lors de la déconnexion:', error);
      }
    };

    onMounted(() => {
      checkCurrentUser();
    });

    return {
      drawer,
      rail,
      search,
      user,
      menuItems,
      notifications,
      currentPageTitle,
      userInitials,
      logout
    };
  }
};
</script>

<style scoped>
/* Sidebar */
.dashboard-sidebar {
  border-right: 1px solid #E9EDF7 !important;
}

.purity-sidebar {
  background: white !important;
}

.sidebar-header {
  padding: 16px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  min-height: 64px;
}

.logo-full {
  display: flex;
  align-items: center;
  gap: 12px;
}

.logo-icon {
  width: 40px;
  height: 40px;
  background: linear-gradient(135deg, #4318FF 0%, #6B46C1 100%);
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  box-shadow: 0 4px 12px rgba(67, 24, 255, 0.3);
}

.logo-text h3 {
  margin: 0;
  font-size: 18px;
  font-weight: 600;
  color: #1f2937;
}

.logo-text span {
  font-size: 12px;
  color: #6b7280;
}

.rail-toggle {
  opacity: 0.6;
  transition: opacity 0.2s;
}

.rail-toggle:hover {
  opacity: 1;
}

.sidebar-menu {
  padding: 8px 12px;
}

.menu-item {
  margin-bottom: 4px;
  transition: all 0.2s;
}

.menu-item-active {
  background: linear-gradient(135deg, #4318FF 0%, #6B46C1 100%) !important;
  color: white !important;
  box-shadow: 0 4px 12px rgba(67, 24, 255, 0.3);
}

.menu-item-active .v-icon {
  color: white !important;
}

/* User Profile in Sidebar */
.sidebar-footer {
  background: #f9fafb;
}

.user-profile {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 8px;
  border-radius: 8px;
  cursor: pointer;
  transition: background 0.2s;
}

.user-profile:hover {
  background: rgba(0, 0, 0, 0.04);
}

.user-info {
  flex: 1;
  overflow: hidden;
}

.user-name {
  font-size: 14px;
  font-weight: 600;
  color: #1f2937;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.user-email {
  font-size: 12px;
  color: #6b7280;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

/* User Menu */
.user-menu {
  min-width: 280px;
}

.logout-item {
  color: #ef4444 !important;
}

/* App Bar */
.dashboard-appbar {
  border-bottom: 1px solid #e0e0e0 !important;
}

.page-title {
  font-size: 24px;
  font-weight: 600;
  color: #1f2937;
}

.search-field {
  max-width: 400px;
}

/* Notifications */
.notifications-list {
  max-width: 380px;
  max-height: 400px;
  overflow-y: auto;
}

.notification-item {
  border-bottom: 1px solid #f3f4f6;
}

.notification-item:last-child {
  border-bottom: none;
}

/* Main Content */
.dashboard-main {
  background: #F8F9FA;
}

.main-content {
  padding: 24px;
  max-width: 1400px;
  margin: 0 auto;
}

/* Transitions */
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.2s;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}

.page-enter-active,
.page-leave-active {
  transition: all 0.3s ease;
}

.page-enter-from {
  opacity: 0;
  transform: translateY(10px);
}

.page-leave-to {
  opacity: 0;
  transform: translateY(-10px);
}

/* Responsive */
@media (max-width: 960px) {
  .search-field {
    max-width: 250px;
  }

  .main-content {
    padding: 16px;
  }
}

@media (max-width: 600px) {
  .search-field {
    display: none;
  }
}
</style>
