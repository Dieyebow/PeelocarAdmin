<template>
  <section class="wrapper bg-light">
    <div class="container">
      <div class="row">
        <div>
          <button class="btn btn-rounded btn-green" @click.prevent="gobackward">
            <i class="uil uil-previous fs-20"></i>
          </button>
          &nbsp;Retour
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
                      v-model="form.nameCours"
                      name="nameGerant"
                      class="form-control"
                      required
                    />
                    <label for="form_name">Nom du cours * </label>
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
                  <div class="col-md-12">
                    <label for="imageCours">thumbnail</label>
                    <picture-input
                      ref="pictureInput"
                      accept="image/*"
                      size="500"
                      width="600"
                      height="600"
                      id="imageCours"
                      buttonClass="my-button"
                      @change="onPictureChange"
                      @remove="onPictureRemove"
                    ></picture-input>
                  </div>
                </div>

                <div class="col-12 mt-5">
                  <input
                    @click.prevent="onSubmit"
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
import PictureInput from "vue-picture-input";

export default {
  components: {
    PictureInput,
  },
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
          this.form.nameCours
        ) || this.form.nameCours !== ""
      );
    },
    isButtonDisabled() {
      return !this.isNameValid;
    },
  },
  data() {
    return {
      path: "https://autoecole.mojay.pro",
      displayError: false,
      form: {
        nameCours: null,
        image: null,
      },
    };
  },
  mounted() {},
  methods: {
    onPictureChange(image) {
      if (image) {
        this.form.image = image;
      }
    },
    onPictureRemove() {
      this.newQuiz.image = "";
    },
    placeholders() {},
    gobackward() {
      //this.fillkycbackup();
      this.$emit("previous", true);
      //this.$parent.activekyc = false;
    },
    onSubmit() {
      if (this.isNameValid) {
        let formData = new FormData();
        formData.append(
          "image",
          document.getElementById("imageCours").files[0]
        );

        formData.append("nameCours", this.form.nameCours);

        // axios.defaults.headers.common["Authorization"] = localStorage.token;

        axios
          .post(`${this.path}/create/cours`, formData, {
            headers: {
              "Content-Type": "multipart/form-data",
              Authorization: localStorage.token,
            },
          })
          .then((response) => {
            console.log("response.data", response.data);
            if (response.data.newCours) {
              this.$emit("notification", {
                message: "Nouveau cours créé !",
                type: "success",
              });
              this.$emit("previous", true);
              this.$emit("newCours", response.data.newCours);
            }
          })
          .catch((error) => {});
      }
    },
  },
};
</script>
