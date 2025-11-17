<template>
  <div>
    <ul class="nav nav-tabs nav-pills">
    
      <li v-for="(tab, keytab) in stats" :key="keytab" class="nav-item mb-5">
        <a class="nav-link" @click.prevent="blockhref" :href="'#'">
          <i :class="'uil ' + tab.icon"></i>
          <span>&nbsp;{{ tab.name }}</span>
          <span>&nbsp;&nbsp;{{ tab.number }}</span>
        </a>
      </li>
    </ul>
  </div>
</template>

<script>
import axios from "axios";

export default {
  title: "MicroStat",
  components: {},
  props: { 
    stats: Array,
  },
  data() {
    return {
      path: "https://autoecole.mojay.pro",
      countAutoecole : 0
    };
  },

  watch: {},
  computed: {},
  mounted() {
  
    //this.getCountAutoecole();

  },
  methods: {
    blockhref(){
       console.log('on bloque le chargement de la Page');
    }
  },
};
</script>
