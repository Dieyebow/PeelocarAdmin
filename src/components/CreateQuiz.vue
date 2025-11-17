<template>
  <section class="wrapper bg-light">
    <div class="container">
      <div class="row">
        <div>
           <button class="btn btn-rounded btn-green" @click.prevent="gobackward">
                <i class="uil uil-previous fs-20"></i>
            </button> &nbsp;Retour
        </div>
        <div class=" ">
          <div>
            <form
              @submit.prevent="onSubmit"
              class="contact-form needs-validation"
              method="post"
              action="./assets/php/contact.php"
              novalidate
            >
              <div class="messages"></div>
              <div class="row gx-4">
                <div class="col-md-12">
                  <div class="form-floating mb-4">
                    <input
                      :id="'form_name'"
                      type="text"
                      v-model="form.nameQuizz"
                      name="nameGerant"
                      class="form-control"
                      required
                    />
                    <label for="form_name">Nom du quizz * </label>
                    <div
                      class="valid-feedback"
                      :style="{ display: isNameValid ? 'none' : 'none' }"
                    >
                      C'est correct !
                    </div>
                    <div
                      class="invalid-feedback"
                      :style="{ display: !isNameValid ? 'none' : 'none' }"
                    >
                      Merci de remplir le champ
                    </div>
                  </div>
                </div>

                <div class="col-12">
                  <input @click.prevent="onSubmit"
                    type="submit"
                    class="btn btn-soft-green rounded-pill"
                    value="Enregistrer"
                    :disabled="isButtonDisabled"
                  />
                  <p id="showerror" v-show="displayError" class="text-danger">
                    <strong>*</strong> Tous les champs doivent être rempli.
                  </p>
                </div>
                <!-- /column -->
              
                <!-- /column -->

                <!-- /column -->
                
                <!-- /column -->
              </div>
              <!-- /.row -->
            </form>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script>
import axios from "axios";

export default {
  watch: {
    // whenever question changes, this function will run
    country: function (newcountry, oldcountry) {
      this.tel = this.addindicatif(newcountry);
    },
  },
  computed: {

    isNameValid() {
      return (
        /^[a-zA-Z0-9 àâäèéêëîïôœùûüÿçÀÂÄÈÉÊËÎÏÔŒÙÛÜŸÇ\n\r\-\,\.\']*$/.test(
          this.form.nameQuizz
        ) || this.form.nameQuizz !== ""
      );
    },
    isButtonDisabled() {
      return !(
        this.isNameValid 
      );
    },

  },
  data() {
    return {
      path: "https://autoecole.mojay.pro",
      displayError: false,
      form: {
        nameQuizz: null,
      },
    }
  },
  mounted(){


  },
  methods: {
    placeholders (){


    },
    gobackward() {
      //this.fillkycbackup();
      this.$emit("previous", true);
      //this.$parent.activekyc = false;
    },
    onSubmit() {

      if (
          this.isNameValid 
        ){

          axios.defaults.headers.common["Authorization"] = localStorage.token;
          axios
          .post(`${this.path}/create/quizz`, this.form)
          .then((response) => {

            console.log('response.data',response.data)
            if(response.data.newQuizz){
              this.$emit("notification",{ message:"Nouveau quiz créé !", type:'success'});
              this.$emit("previous", true);
            }

})
.catch((error) => {
});

        }
    },
  },
};
</script>
