<template>
    <v-container>
  <v-row class="mb-4" align="center" justify="space-between">
    <v-col cols="12" md="4">
      <v-select
        v-model="itemsPerPage"
        :items="[5, 10, 20, 50,100,200,500,1000,2000]"
        label="Items per page"
        dense
      ></v-select>
    </v-col>
    <v-col cols="12" md="4" class="text-right">
      <v-btn
        color="primary"
        class="ml-4"
        @click="toggleSort"
      >
        Trier par activité
      </v-btn>
    </v-col>
  </v-row>
  
  <!-- User Cards Section -->
  <v-row dense>
    <v-col cols="12" md="6" lg="4" v-for="user in paginatedUsers" :key="user.user_phone_number">
      <v-card class="mx-auto" outlined>
        <template v-slot:prepend>
          <v-avatar color="green darken-2" size="48">
            <span class="text-h6 font-weight-bold text-white">{{ getInitials(user.fullname) }}</span>
          </v-avatar>
        </template>
        <template v-slot:append>
          <v-icon color="success" icon="mdi-check"></v-icon>
        </template>
        <v-card-title class="text-h6 font-weight-medium">{{ user.fullname }}</v-card-title>
        <v-card-subtitle class="text-subtitle-2 text-gray-500">{{ user.user_phone_number }}</v-card-subtitle>
        <v-card-text>
          <p>Total Messages: {{ user.totalMessages }}</p>
          <v-progress-linear
            :model-value="(user.activeDays.length / 7) * 100"
            color="red"
            class="my-2"
            height="6"
          ></v-progress-linear>
          <span class="text-body-2 text-gray-500">{{ user.activeDays.length }} active days</span>
        </v-card-text>
      </v-card>
    </v-col>
  </v-row>

  <!-- Pagination -->
  <v-pagination
    v-model="currentPage"
    :length="totalPages"
    class="mt-6"
    color="primary"
  ></v-pagination>
</v-container>
  </template>

  <script>
   export default {
  data() {
    return {
      userList: [],
      selectedUser: null,
      itemsPerPage: 5,
      currentPage: 1,
      isSorted: false, // État pour le tri
    };
  },
  computed: {
    // Utilisateurs paginés avec tri appliqué
    paginatedUsers() {
      let users = [...this.userList];
      if (this.isSorted) {
        users.sort((a, b) => {
          const activityA = (a.activeDays.length / 7) * 100;
          const activityB = (b.activeDays.length / 7) * 100;
          return activityB - activityA; // Tri décroissant
        });
      }
      const start = (this.currentPage - 1) * this.itemsPerPage;
      const end = start + this.itemsPerPage;
      return users.slice(start, end);
    },
    totalPages() {
      return Math.ceil(this.userList.length / this.itemsPerPage);
    },
  },
  created() {
    this.fetchUserData();
  },
  methods: {
    fetchUserData() {
      fetch(
        `https://autoecole.mojay.pro/get/exchange/659816a89f5a6dc6bc104da5?page=1&limit=1000`
      )
        .then((response) => response.json())
        .then((data) => {
          this.userList = data.eleveList;
        });
    },
    toggleSort() {
      this.isSorted = !this.isSorted; // Active ou désactive le tri
      this.currentPage = 1; // Réinitialiser à la première page
    },
    getInitials(fullname) {
      const names = fullname.split(" ");
      return names.map((name) => name.charAt(0).toUpperCase()).join("");
    },
  },
};
  </script>

  <style>

.v-card {
  background-color: #2d2d2d; /* Fond sombre */
  color: #ffffff; /* Texte blanc */
  border-radius: 12px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.2);
  transition: transform 0.3s ease, box-shadow 0.3s ease;
}

.v-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 8px 16px rgba(0, 0, 0, 0.3);
}



.text-gray-500 {
  color: #9e9e9e;
}

.v-pagination__item--active {
  background-color: #4caf50;
  color: white;
}
/* Container Styling */
.container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 2rem;
  background-color: #f9fafc; /* Légère couleur de fond */
  border-radius: 12px;
  box-shadow: 0 10px 20px rgba(0, 0, 0, 0.05);
}

/* Header Styling */
.v-card {
  background-color: #e7f5e9; /* Vert clair pour le header */
  color: #1b5e20; /* Vert foncé pour le texte */
  border-radius: 12px;
  font-family: 'Roboto', sans-serif;
  padding: 1.5rem;
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
}

/* Card Styling */
.v-card.outlined {
  background-color: #ffffff; /* Blanc pur pour les cartes */
  border: 1px solid #e0e0e0; /* Bordure subtile */
  border-radius: 12px;
  transition: transform 0.2s ease, box-shadow 0.2s ease;
}

.v-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 10px 15px rgba(0, 0, 0, 0.1); /* Ombre lors du survol */
}

/* Avatar Styling */
.v-avatar {
  border-radius: 50%;
  background-color: #dcedc8; /* Fond vert clair */
  color: #33691e; /* Texte vert foncé */
  font-weight: 700;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.25rem;
  width: 48px;
  height: 48px;
}

/* Typography Styling */
.text-h4 {
  font-size: 1.8rem;
  font-weight: 700;
  margin: 0;
}

.text-subtitle-1 {
  font-size: 1.25rem;
  font-weight: 500;
  color: #4f4f4f;
}

.text-body-2 {
  font-size: 1rem;
  color: #757575;
}

.text-green-dark {
  color: #2e7d32; /* Vert foncé pour les montants */
  font-weight: 700;
}

/* Progress Bar Styling */
.v-progress-linear {
  border-radius: 6px;
  height: 8px;
}

/* Pagination Styling */
.v-pagination {
  margin-top: 2rem;
  justify-content: center;
}

.v-pagination__item {
  background-color: #ffffff; /* Blanc pur pour les numéros de page */
  color: #4caf50; /* Vert principal */
  font-weight: 500;
  border-radius: 50%;
  transition: background-color 0.2s ease, color 0.2s ease;
}



.v-pagination__item:hover {
  background-color: #81c784; /* Vert clair au survol */
}

/* Responsive Adjustments */
@media (max-width: 768px) {
  .v-card {
    padding: 1rem;
  }

  .text-h4 {
    font-size: 1.5rem;
  }

  .text-subtitle-1 {
    font-size: 1rem;
  }
}
</style>