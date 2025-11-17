<template>
  <v-app>
    <div>
      <section id="snippet-1" class="wrapper pt-16">
        <div class="card">
          <div class="card-body bg-light rounded-top">
            <div
              v-for="(element, index) in elementProd"
              @click.prevent="openPage(index)"
              :key="index"
              class="rdk shadow-sm  bg-white rounded mb-6"
              :class="{ 'bg-soft-green': clickedIndex === index, '': clickedIndex !== index }"
            >
              <ul class="list-unstyled mb-0">
                <li class="d-flex flex-row vertical-center">
                  <span
                    class="badge bg-pale-green text-green rounded me-2 align-self-start"
                  >
                    <i :class="'uil uil-' + element.icon + ' fs-55'"></i>
                  </span>
                  <div>
                  <p class="mt-0 mb-0 rlr">{{ element.title }}</p>
                  </div>
                </li>
              </ul>
            </div>
          </div>
          <!--/.card-body -->

          <!--/.card-footer -->

          <!--/.card-footer -->
        </div>
        <!--/.card -->
      </section>
    </div>
  </v-app>
</template>
<style>
.vertical-center {
       display: flex;
      align-items: center; /* Centrer verticalement */
     }
</style>

<script>
export default {
  title: "RecentlyOpened",
  components: {},
  data() {
    return {
      elementProd: [
        {
          id:"autoecoles",
          icon: "car",
          title: "Auto-Ecoles",
          path: "/dashboard/auto-ecole/list",
        },
        {
          id: "formations",
          icon: "suitcase",
          title: "Formations",
          path: "/dashboard/formations",
        },
        { id:"eleves",
        icon: "users-alt", title: "Élèves", path: "/dashboard/eleves" },
      ],
            clickedIndex: null // Track the clicked index

    };
  },

  watch: {},
  computed: {},
  mounted() {},
  methods: {
      openPage(index) {
      this.clickedIndex = index; // Update clickedIndex on click
      // You can add your page opening logic here
      this.$emit('blockToCharge',this.elementProd[index]);
    },
  },
};
</script>
