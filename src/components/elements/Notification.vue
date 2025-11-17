<template>
  <div
    :class="'alert alert-icon alert-dismissible fade show alert-'+type"  
    role="alert"
  >
    <i class="uil uil-clock"></i> {{message}}
    <a href="#" class="alert-link hover"></a>.
    <button
      type="button"
      class="btn-close"
      data-bs-dismiss="alert"
      aria-label="Close"
    ></button>
  </div>
</template>

<script>
import axios from "axios";

export default {
  title: "Notification",
  components: {},
  props: {
    message: String,
    type:String
  },
  watch: {},
  computed: {},

  data() {
    return {};
  },
  mounted() {},

  methods: {},
};
</script>
