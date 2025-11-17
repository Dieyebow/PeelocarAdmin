<template>
  <div>
   
    <table class="table">
  <thead>
    <tr>
      <th scope="col">#</th>
      <th scope="col">Auto-Ecole</th>
      <th scope="col">Admin</th>
      <th scope="col">Nombre d'élèves</th>
      <th scope="col">Tel</th>

      <th scope="col">Date de création</th>

    </tr>
  </thead>
  <tbody>
    <tr v-for="ecole,key in autoecoles" :key="key">
      <th scope="row"> {{key}} </th>
      <td>{{ecole.nomAutoecole}}</td>
      <td>{{ecole.Admin_displayName}}</td>
      <td>0</td>
      <td>{{ecole.phoneNumber}}</td>
      <td>{{readabledate(ecole.created_at)}}</td>

    </tr>
    
  </tbody>
</table>
  </div>
</template>
<style >

</style>

<script>
import axios from "axios";

export default {
  title: "TableEcoles",
  components: {},
  props: {
     autoecoles:Object
  },
  watch: {},
  computed: {},

  data() {
    return {
      
    };
  },
  mounted() {},

  methods: {
    readabledate(date){
      return new Date(date).toLocaleTimeString([], {  year: 'numeric',
  month: '2-digit',
  day: '2-digit', hour: undefined, // Remove hour, minute, and second formatting
  minute: undefined,
  second: undefined});
      /**

      return new Date(date).toLocaleTimeString([], {
  year: 'numeric',
  month: '2-digit',
  day: '2-digit',
  hour: undefined, // Remove hour, minute, and second formatting
  minute: undefined,
  second: undefined,
});
 */

    }
  },
};
</script>