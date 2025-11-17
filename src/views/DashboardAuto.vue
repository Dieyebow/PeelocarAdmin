<template>
  <v-app>
    <div>
      <div class="content-wrapper">
        <header class="wrapper bg-soft-primary">
          <nav
            class="navbar navbar-expand-lg center-nav transparent navbar-light pt-2 pb-2"
          >
            <div class="container flex-lg-row flex-nowrap align-items-center">
              <!-- /.navbar-collapse -->
              <nav class="menu">
    <span class="menu-item">
      <router-link to="/dashboard/kpis">Dashboard</router-link>
    </span>
    <span class="menu-item">
      <router-link to="/dashboard/exchange">Exchange</router-link>
    </span>
  </nav>

              <div class="navbar-other w-100 d-flex ms-auto">
                <ul
                  class="navbar-nav flex-row align-items-center ms-auto"
                  data-sm-skip="true"
                >
                  <li class="nav-item dropdown language-select text-lowercase">
                    <a
                      class="nav-link dropdown-item dropdown-toggle"
                      href="#"
                      role="button"
                      data-bs-toggle="dropdown"
                      aria-haspopup="true"
                      aria-expanded="false"
                    >
                      <img :src="user.photoProfil" class="pp" alt="" />
                    </a>

                    <ul class="dropdown-menu">
                      <li class="nav-item text-navy">
                        <a class="dropdown-item" href="#">
                          {{ user.fullName }}</a
                        >
                      </li>
                      <li class="nav-item text-navy">
                        <a class="dropdown-item" href="#">{{ user.email }}</a>
                      </li>
                      <li class="nav-item">
                        <hr class="mt-1 mb-1" />
                        <a
                          class="dropdown-item"
                          href="#"
                          @click.prevent="logout"
                          >Se Deconecter</a
                        >
                      </li>
                    </ul>
                  </li>

                  <li class="nav-item d-lg-none">
                    <div class="navbar-hamburger">
                      <button
                        class="hamburger animate plain"
                        data-toggle="offcanvas-nav"
                      >
                        <span></span>
                      </button>
                    </div>
                  </li>
                </ul>
                <!-- /.navbar-nav -->
              </div>
              <!-- /.navbar-other -->
            </div>
            <!-- /.container -->
          </nav>
          <!-- /.navbar -->
        </header>
        <!-- /header -->

        <!-- /section -->

        <div class="container">
          <div class="row">
            <!-- /column -->
            <!-- /column -->
            <div class="col-md-4 text-left">
              <recently-opened
                @blockToCharge="chargeTheBlock"
              ></recently-opened>
            </div>

            <div class="col-md-8">
              <section id="snippet-2" class="wrapper pt-16">
                <div class="card">
                  <div class="card-body bg-light rounded-top">
                    <Notification
                      v-if="showNotif"
                      :type="typenotif"
                      :message="message"
                    />

                    <mini-stats :stats="microstats"></mini-stats>
                    <hr>
                    <div v-if="currentBlock.id == blockAutoEcoleId">
                      <table-ecoles
                        v-if="!showCreationForm"
                        :autoecoles="autoEcolesDatas"
                      >
                      </table-ecoles>
                      <create-auto-ecole
                        @notification="displayNotif"
                        @previous="showOrHideForm"
                        v-if="showCreationForm"
                      ></create-auto-ecole>

                      <button
                        v-if="!showCreationForm"
                        @click="showCreationForm = true"
                        class="btn btn-soft-green rounded-pill"
                      >
                        Créer une Auto-ecole
                      </button>
                    </div>

                    <div v-if="currentBlock.id == blockElevesId">
                      <table-eleves :eleves="elevesDatas"></table-eleves>
                    </div>

                    <div v-if="currentBlock.id == blockFormationId">
                      <pre> activeformationtab == {{ activeformationtab }}</pre>

                      <ul class="nav nav-tabs nav-pills">
                        <li class="nav-item">
                          <a
                            class="nav-link active"
                            data-bs-toggle="tab"
                            href="#tab1-1"
                            @click.prevent="activeformationtab = 'Quizz'"
                          >
                            <i class="uil uil-phone-volume pe-1"></i>
                            <span>Quiz</span>
                          </a>
                        </li>
                        <li class="nav-item">
                          <a
                            class="nav-link"
                            data-bs-toggle="tab"
                            href="#tab12"
                            @click.prevent="activeformationtab = 'Cours'"
                          >
                            <i class="uil uil-shield-exclamation pe-1"></i>
                            <span>Cours</span>
                          </a>
                        </li>
                        <li class="nav-item">
                          <a
                            class="nav-link"
                            data-bs-toggle="tab"
                            href="#tab1-3"
                            @click.prevent="activeformationtab = 'Exam'"
                          >
                            <i class="uil uil-laptop-cloud pe-1"></i>
                            <span>Examen Blanc</span>
                          </a>
                        </li>
                      </ul>
                      <!-- /.nav-tabs -->

                      <div class="tab-content">
                        <div
                          class="tab-pane fade show active"
                          id="tab1-1"
                          v-if="activeformationtab == 'Quizz'"
                        >
                          <list-quizz></list-quizz>

                          <create-quizz
                            v-if="showFormQuiz"
                            @notification="displayNotif"
                            @previous="showOrHideFormQuiz"
                          ></create-quizz>
                          <button
                            class="btn btn-soft-green rounded-pill"
                            v-if="!showFormQuiz"
                            @click="displayFormQuiz"
                          >
                            Créer quiz
                          </button>
                        </div>
                        <!--/.tab-pane -->

                        <div
                          class="tab-pane fade show active"
                          id="tab12"
                          v-if="activeformationtab == 'Cours'"
                        >
                         
                          <list-courses :pushItNew="pushNewcour" @notification="displayNotif" > </list-courses>
                          
                          <create-cours @newCours="addnewcour"
                            v-if="showFormCours"
                            @notification="displayNotif"
                            @previous="showOrHideFormCours"
                          ></create-cours>

                          <button
                            class="btn btn-soft-green rounded-pill"
                            v-if="!showFormCours"
                            @click="displayFormCours"
                          >
                            Créer un cours
                          </button>
                        </div>
                        <!--/.tab-pane -->
                        <div
                          class="tab-pane fade show active"
                          id="tab1-3"
                          v-if="activeformationtab == 'Exam'"
                        >
                          ... Examen Blanc
                        </div>
                        <!--/.tab-pane -->
                      </div>
                      <!-- /.tab-content -->
                    </div>
                  </div>
                </div>
              </section>
            </div>

            <!-- /column -->
          </div>
          <!-- /.row -->
        </div>

        <!-- /.container -->
      </div>
    </div>
  </v-app>
</template>

<style>
.pp {
  width: 50px;
  border-radius: 100%;
}

.rdk:hover {
  background-color: rgba(var(--bs-gray-rgb), var(--bs-bg-opacity)) !important;
}
.rlr {
  margin-top: 0 !important;
  margin-bottom: 0 !important;
}
.rdk:active {
  background-color: rgba(var(--bs-gray-rgb), var(--bs-bg-opacity)) !important;
}

.active {
  color: #6bbea3 !important;
}

.nav-link:hover {
  color: #6bbea3 !important;
}
</style>

<script>
import {
  GoogleAuthProvider,
  signInWithPopup,
  getAuth,
  signOut,
} from "firebase/auth";
import axios from "axios";
import MicroStat from "../components/MicroStat.vue";
import RecentlyOpened from "../components/RecentlyOpened.vue";
import CreateAutoEcole from "../components/CreateAutoEcole.vue";

import Notification from "../components/elements/Notification.vue";
import TableEcoles from "../components/elements/TableEcoles.vue";

import TableEleves from "../components/elements/TablesEleves.vue";

import CreateQuiz from "@/components/CreateQuiz.vue";
import CreateCours from "@/components/CreateCours.vue";

import ListQuizz from "@/components/elements/ListeQuiz.vue";
import ListCours from "@/components/elements/ListeCourses.vue";
import _ from "lodash";

export default {
  title: "DashboardAuto",
  props: {},
  components: {
    "recently-opened": RecentlyOpened,
    "mini-stats": MicroStat,
    "create-auto-ecole": CreateAutoEcole,
    Notification: Notification,
    "table-ecoles": TableEcoles,
    "table-eleves": TableEleves,
    "create-quizz": CreateQuiz,
    "create-cours": CreateCours,
    "list-quizz": ListQuizz,
    "list-courses": ListCours,
  },

  computed: {},
  data() {
    return {
      user: {
        fullName: "",
        email: "",
        photoProfil: "",
      },
      elementProd: [
        {
          icon: "car",
          title: "Auto-Ecole",
          path: "/dashboard/auto-ecole/list",
        },
        {
          icon: "suitcase",
          title: "Formations",
          path: "/dashboard/formations",
        },
        { icon: "users-alt", title: "Élèves", path: "/dashboard/eleves" },
      ],
      kpis: [

        {
          name: "Auto-Ecole",
          icon: "uil-car-sideview",
          id: "auto-ecole",
          number: 0,
        }

      ],
      microstats: [
        {
          name: "Auto-Ecole",
          icon: "uil-car-sideview",
          id: "auto-ecole",
          number: 0,
        },
        {
          name: "Élèves",
          icon: "uil-users-alt",
          id: "eleves",
          number: 0,
        },
        {
          name: "Quiz",
          icon: "uil-quiz",
          id: "quiz",
          number: 0,
        },
        {
          name: "Ce mois",
          icon: "uil-schedule",
          id: "ce-mois",
          number: 0,
        },
      ],
      auth: null,
      showCreationForm: false,
      message: "",
      showNotif: false,
      typenotif: "",
      path: "https://autoecole.mojay.pro",
      currentBlock: {},
      blockAutoEcoleId: "autoecoles",
      blockElevesId: "eleves",
      blockFormationId: "formations",
      autoEcolesDatas: [],
      elevesDatas: [],
      pushNewcour:{},
      showFormQuiz: false,
      showFormCours: false,
      activeformationtab: "Quizz",
    };
  },
  mounted() {
    this.auth = getAuth();
    this.checkCurrentUser();
    this.getCountAutoecole();
    this.getCountQuizz();
    this.getCountEleves();
    this.getElevesAutoecole();
  },
  watch: {
    activeformationtab: function (valueit) {
      console.log("activeformationtab ===>", valueit);
      
    },
  },
  methods: {
    displayFormQuiz() {
      this.showFormQuiz = !this.showFormQuiz;
    },
    displayFormCours() {
      this.showFormCours = !this.showFormCours;
    },
    addnewcour(newCour){
        // addnewcour
        console.log('addnewcour ==>',this.pushNewcour);
        this.pushNewcour = newCour;
    },
    checkCurrentUser() {
      const user = this.auth.currentUser;
      if (user) {
        console.log("user est bien bonn ==>", user);

        this.user.fullName = user.displayName;
        this.user.email = user.email;
        this.user.photoProfil = user.photoURL;
      } else {
        console.log("user n'est pas disponible == ", user);
      }
      //console.log('user ==>',{ displayName, email, photoURL});
    },
    chargeTheBlock(block) {
      console.log("this is the block i need to charge", block);
      this.currentBlock = block;
      console.log("block.id ==> ", block.id);
      console.log("blockAutoEcoleId ===>", this.blockAutoEcoleId);
      if (block.id == this.blockAutoEcoleId) {
        this.getAllAutoecoleFormAdmin();
      }

      if (block.id == this.blockElevesId) {
        console.log("charger la liste des élèves !!");
        this.getElevesAutoecole();
      }
    },
    getUserInfo() {
      const token = localStorage.getItem("token");
      console.log("token");
    },
    displayNotif(datanotif) {
      console.log('Nouvelle notification ==>',datanotif);
      this.message = datanotif.message;
      this.typenotif = datanotif.type;

      this.showNotif = true;
    },
    showOrHideForm(status) {
      this.showCreationForm = !status;
    },
    showOrHideFormQuiz(status) {
      this.showFormQuiz = false;
    },
    showOrHideFormCours(status) {
      this.showFormCours = false;
    },
    logout() {
      signOut(this.auth)
        .then(() => {
          // Sign-out successful.
          this.$router.push("/connexion");

          this.user = null;
        })
        .catch(() => {
          // An error happened.
        });
    },
    updateNumberIfName(newName, newNumber) {
      console.log("updateNumberIfName ==>", newName, newNumber);
      this.microstats.forEach((itemToUpdate, key) => {
        // console.log("forEach value key", itemToUpdate, key);
        if (itemToUpdate.id === newName) {

        //  console.log("Condition verifiéé ==>");
        //  console.log("itemToUpdate.id ==>", itemToUpdate.id);
        //  console.log("newName", newName);

          this.microstats[key]["number"] = newNumber;
        }
      });
    },
    getElevesAutoecole() {
      let Oldthis = this;
      axios.defaults.headers.common["Authorization"] = localStorage.token;
      axios
        .get(`${this.path}/get/list/eleves`)
        .then((response) => {
          console.log("response.data ==>", response.data);
          if (response.data.eleves) {
            Oldthis.elevesDatas = response.data.eleves;
          }
        })
        .catch((error) => {});
    },
    getCountAutoecole() {
      axios.defaults.headers.common["Authorization"] = localStorage.token;
      axios
        .get(`${this.path}/get/numbers/autoecoles`)
        .then((response) => {
          console.log("response.data ==>", response.data);
          this.updateNumberIfName("auto-ecole", response.data.count);
        })
        .catch((error) => {});
    },
    getCountQuizz() {
      axios.defaults.headers.common["Authorization"] = localStorage.token;
      axios
        .get(`${this.path}/get/numbers/quiz`)
        .then((response) => {
          console.log("response.data ==>", response.data);
          this.updateNumberIfName("quiz", response.data.count);
        })
        .catch((error) => {});
    },
    getCountEleves() {
      axios.defaults.headers.common["Authorization"] = localStorage.token;
      axios
        .get(`${this.path}/get/numbers/eleves`)
        .then((response) => {
          console.log("response.data ELEVES ==>", response.data);
          this.updateNumberIfName("eleves", response.data.count);
        })
        .catch((error) => {});
    },
    getAllAutoecoleFormAdmin() {
      axios.defaults.headers.common["Authorization"] = localStorage.token;
      axios
        .get(`${this.path}/get/datas/autoecoles`)
        .then((response) => {
          console.log("response.data ==>", response.data);
          if (response.data.autoecoles) {
            this.autoEcolesDatas = response.data.autoecoles;
          }
        })
        .catch((error) => {
          console.log("error", error);
        });
    },
  },
};
</script>

<style>
/* Style de base pour le menu */
.menu {
  display: flex; /* Aligne les éléments horizontalement */
  gap: 20px; /* Espacement entre les éléments */
  background-color: #f8f9fa; /* Couleur de fond */
  padding: 10px 20px; /* Espacement interne */
  border-radius: 8px; /* Coins arrondis */
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1); /* Ombre subtile */
}

/* Style pour chaque élément du menu */
.menu-item {
  font-size: 16px; /* Taille de la police */
  font-weight: 500; /* Police semi-gras */
}

/* Style pour les liens */
.menu-item a {
  text-decoration: none; /* Supprime le soulignement */
  color: #007bff; /* Couleur du lien */
  transition: color 0.3s ease; /* Animation de transition */
}

/* Changement de couleur au survol */
.menu-item a:hover {
  color: #0056b3; /* Couleur au survol */
}

/* Pour un menu responsive */
@media (max-width: 768px) {
  .menu {
    flex-direction: column; /* Alignement vertical pour les petits écrans */
    gap: 10px; /* Moins d'espacement entre les éléments */
  }
}
</style>