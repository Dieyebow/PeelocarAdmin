<template>
  <div>
    <table class="table">
      <thead>
        <tr>
          <th scope="col">#</th>
          <th scope="col">Nom Prénom</th>
          <th scope="col">Téléphone</th>
          <th scope="col">Auto-école</th>
          <th scope="col">Statut</th>
          <th scope="col">Jours restants</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="(eleve, key) in eleves" :key="key">
          <th scope="row">{{ key }}</th>
          <td>{{ eleve.fullname }}</td>
          <td>{{ eleve.tel }}</td>
          <td>{{ eleve.name_autoecole }}</td>
          <td>
            <span :class="{'badge': true, 'text-white': true, 'rounded-pill': true, 'bg-leaf': daysRemaing  >  1, 'bg-orange': daysRemaing < 1}"
              >{{onlineStatus}}</span
            >
          </td>
          <td>{{ getDaysRemaing(eleve.created_at) }}  </td>
        </tr>
      </tbody>
    </table>
  </div>
</template>
<style></style>

<script>
import axios from "axios";

export default {
  title: "TableEleves",
  components: {},
  props: {
    eleves: Array,
  },
  watch: {},
  computed: {},

  data() {
    return {
      dayvalid: 90,
      daysRemaing: null,
      onlineStatus : null
    };
  },
   mounted() {

      this.getDaysRemaing(this.created_at)

  },
  methods: {
    getDaysRemaing(date) {
      console.log('getDaysRemaing(date) ==>',date)
      let currentDate = new Date();
      let createdAtDate = new Date(date);
      // Calculate the difference in milliseconds
      let diffInMilliseconds = currentDate - createdAtDate;
      // Convert milliseconds to days
      let diffInDays = diffInMilliseconds / (1000 * 60 * 60 * 24);
      // Calculate the remaining days before disconnection (90 days - current days)
      let resultatbi = this.dayvalid - diffInDays;
      this.onlineStatus = this.getOnlineStatus(resultatbi)
      this.daysRemaing  =  Math.round(resultatbi);
      return this.daysRemaing ;
    },
    getOnlineStatus(daysRemaing) {
     return daysRemaing < 1 ? 'Online' : 'Offline';
    }
  },
};
</script>
