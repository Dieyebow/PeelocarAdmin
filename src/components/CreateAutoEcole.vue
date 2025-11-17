<template>
  <section class="wrapper bg-light">
    <div class="container">
      <div class="row">
        <div>
          <h3 class="display-4 mb-7 mt-5 fs-30">
            <button
              class="btn btn-rounded btn-green"
              @click.prevent="gobackward"
            >
              <i class="uil uil-previous fs-20"></i>
            </button>
            Enregistrement Auto-Ecole
          </h3>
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
                <div class="col-md-6">
                  <div class="form-floating mb-4">
                    <input
                      id="form_name"
                      type="text"
                      v-model="form.nameGerant"
                      name="nameGerant"
                      class="form-control"
                      required
                    />
                    <label for="form_name">Nom au complèt * </label>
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
                      Please enter your first name.
                    </div>
                  </div>
                </div>
                <!-- /column -->
                <div class="col-md-6">
                  <div class="form-floating mb-4">
                    <input
                      id="form_email"
                      type="email"
                      v-model="form.email"
                      name="email"
                      class="form-control"
                      required
                    />
                    <label for="form_email">Email *</label>
                    <div
                      class="valid-feedback"
                      :style="{ display: isEmailValid ? 'none' : 'none' }"
                    >
                      C'est correct !
                    </div>
                    <div
                      class="invalid-feedback"
                      :style="{ display: !isEmailValid ? 'block' : 'none' }"
                    >
                      Merci d'entrer un adress mail valide
                    </div>
                  </div>
                </div>
                <!-- /column -->
                <div class="col-md-6">
                  <div class="form-floating mb-4">
                    <input
                      id="form_tel"
                      type="text"
                      v-model="form.phoneNumber"
                      name="phoneNumber"
                      class="form-control"
                      required
                    />
                    <label for="form_tel">Téléphone</label>
                    <div
                      class="valid-feedback"
                      :style="{ display: isPhoneValid ? 'none' : 'none' }"
                    >
                      C'est correct !
                    </div>
                    <div
                      class="invalid-feedback"
                      :style="{ display: !isPhoneValid ? 'block' : 'none' }"
                    >
                      Merci d'entrer un numéro de téléphone valide
                    </div>
                  </div>
                </div>
                <!-- /column -->
                <div class="col-md-6">
                  <div class="form-select-wrapper">
                    <select
                      v-model="form.region"
                      class="form-select"
                      id="form-select"
                      required
                    >
                      <option selected disabled value="">Région</option>
                       <option
                        v-for="region in regions"
                        :key="region.id"
                        :value="region.id"
                      >
                        {{ region.name }}
                      </option>
                    </select>
                    <div class="valid-feedback">C'est correct !</div>
                    <div class="invalid-feedback">
                      Please select a department.
                    </div>
                  </div>
                </div>
                <!-- /column -->
                <div class="col-md-6">
                  <div class="form-floating mb-4">
                    <input
                      id="form_autoEcole"
                      v-model="form.nomAutoecole"
                      type="text"
                      name="nomAutoecole"
                      class="form-control"
                      required
                    />
                    <label for="form_autoEcole">Nom Auto-ecole</label>
                    <div
                      class="valid-feedback"
                      :style="{
                        display: isNomAutoecoleValid ? 'none' : 'none',
                      }"
                    >
                      C'est correct !
                    </div>
                    <div
                      class="invalid-feedback"
                      :style="{
                        display: !isNomAutoecoleValid ? 'block' : 'none',
                      }"
                    >
                      Please provide a valid email address.
                    </div>
                  </div>
                </div>
                <!-- /column -->

                <!-- /column -->
                <div class="col-12">
                  <input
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
    indicatif_tel: function () {
      console.log("on monte l'indicatif_tel", this.country);
      if (this.country == "Sénégal") {
        this.tel = "+221";
      }
    },
    rule_password_match: function (v) {
      return (v) =>
        (v == this.password_confirm && v == this.password) ||
        "Les deux mots de passe ne sont pas identiques";
    },
    rule_password_confirm: function (v) {
      return (v) =>
        v === this.password_confirm ||
        "Les deux mots de passe ne sont pas identiques";
    },
    rule_requise: function (v) {
      return (v) => !!v || "Ce champ est obligatoire, merci de le remplir";
    },
    isFormInvalid() {
      // Check if any required fields are empty
      return (
        !this.form.nameGerant ||
        !this.form.email ||
        !this.form.phoneNumber ||
        !this.form.region ||
        !this.form.nomAutoecole
      );
    },
    isNameValid() {
      return (
        /^[a-zA-Z0-9 àâäèéêëîïôœùûüÿçÀÂÄÈÉÊËÎÏÔŒÙÛÜŸÇ\n\r\-\,\.\']*$/.test(
          this.form.nameGerant
        ) || this.form.nameGerant !== ""
      );
    },
    isNomAutoecoleValid() {
      return (
        /^[a-zA-Z0-9 àâäèéêëîïôœùûüÿçÀÂÄÈÉÊËÎÏÔŒÙÛÜŸÇ\n\r\-\,\.\']*$/.test(
          this.form.nomAutoecole
        ) || this.form.nomAutoecole !== ""
      );
    },
    isEmailValid() {
      // Regular expression to validate email format
      return (
        /^(([^<>()\[\]\\.,;:\s@"]+(\.[^<>()\[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,24}))*$/.test(
          this.form.email
        ) || !this.form.email
      );
      //this.isEmailValid = emailRegex.test(this.form.email);
    },
    isPhoneValid() {
      return (
        /^[0-9 \n\r\-\+\,\.\']*$/.test(this.form.phoneNumber) ||
        !this.form.phoneNumber
      );
    },
    isButtonDisabled() {
      return !(
        this.isNameValid &&
        this.isNomAutoecoleValid &&
        this.isEmailValid &&
        this.isPhoneValid
      );
    },
    buttonClass() {
      return this.isButtonDisabled ? "disabled" : ""; // Add Bootstrap classes for styling
    },
  },
  data() {
    return {
      select: null,
      country: null,
      valuepassword: true,
      valuepassword_confirm: true,
      errores: null,
      message_type: "success",
      show_alert: false,
      message_button: "Envoyer",
      loading: false,

      drawer: true,
      valid: false,
      place: "",
      redirect: "https://reservation.woto.sn/",
      listgarages: [],
      listspecialities: [],
      redirect: "https://reservation.woto.sn/",
      listskills: [],
      listregions: [],
      token_google: "AIzaSyBtfKA_6iojSKZNAWUG15C5Fa1SdJG3OPE",
      markers: [],
      firstname: null,
      lastname: null,
      password: null,
      password_confirm: null,
      email: null,
      tel: null,
      alert_message: null,
      rule_required: [
        (v) => !!v || "Ce champ est obligatoire, merci de le remplir",
      ],
      rule_email: [
        (v) => !!v || "E-mail est requise",
        (v) =>
          /^(([^<>()\[\]\\.,;:\s@"]+(\.[^<>()\[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,24}))*$/.test(
            v
          ) || "Adresse e-mail incorrect",
      ],
      rule_tel: [
        (v) => !!v || "Ce champ est obligatoire, merci de le remplir",
        (v) => /^[0-9 \n\r\-\+\,\.\']*$/.test(v) || "Caractère non autorisé",
      ],
      rule_alphnum: [
        (v) => !!v || "Ce champ est obligatoire, merci de le remplir",
        (v) =>
          /^[a-zA-Z0-9 àâäèéêëîïôœùûüÿçÀÂÄÈÉÊËÎÏÔŒÙÛÜŸÇ\n\r\-\,\.\']*$/.test(
            v
          ) || "Caractère non autorisé",
      ],
      nameRules: [
        (v) => !!v || "Name is required",
        (v) => v.length <= 10 || "Name must be less than 10 characters",
      ],
      passwordRules: (value) => {
        const pattern =
          /^(?=.*[a-z])(?=.*[A-Z])(?=.*[0-9])(?=.*[!@#\$%\^&\*])(?=.{8,})/;
        return (
          pattern.test(value) ||
          "Min. 8 caractères avec au moins une majuscule, un chiffre et un caractère spécial."
        );
      },

      form: {
        nameGerant: null,
        nomAutoecole: null,
        email: null,
        region: null,
        phoneNumber: null,
      },

      regions: [
        { id: 1, name: "Dakar" },
        { id: 2, name: "Diourbel" },
        { id: 3, name: "Fatick" },
        { id: 4, name: "Kaffrine" },
        { id: 5, name: "Kaolack" },
        { id: 6, name: "Kedougou" },
        { id: 7, name: "Kolda" },
        { id: 8, name: "Louga" },
        { id: 9, name: "Matam" },
        { id: 10, name: "Saint-Louis" },
        { id: 11, name: "Sedhiou" },
        { id: 12, name: "Tambacounda" },
        { id: 13, name: "Thies" },
        { id: 14, name: "Ziguinchor" },
      ],
      submitted: false,
      hasErrors: false,

      displayError: false,
      path: "https://autoecole.mojay.pro"

    };
  },

  mounted(){

       this.placeholders();
  },
  methods: {
    placeholders (){
        this.form.email  =   'mamadou.dieye@mojay.pro'
        this.form.nameGerant =  'Mamadou Dieye'
        this.form.nomAutoecole =  'Peelo Car'
        this.form.phoneNumber =  '781528375'
        this.form.region =   1
        
    },
    scrollBehavior() {
      document.getElementById("inscription").scrollIntoView();
    },
    addindicatif(newcountry) {
      if (newcountry == "Sénégal") {
        return "+221";
      }
      if (newcountry == "France") {
        return "+33";
      }
      if (newcountry == "Angleterre") {
        return "+44";
      }
      if (newcountry == "Espagne") {
        return "+34";
      }
      if (newcountry == "Emirats Arab") {
        return "+971";
      }
      if (newcountry == "Etat-unis") {
        return "+1";
      }
      return "";
    },

    validate() {
      if (!this.loading) {
        this.valid = true;
        this.loading = true;
        this.message_button = "Envoi en cours !";
      }
    },
    gobackward() {
      //this.fillkycbackup();
      this.$emit("previous", true);
      //this.$parent.activekyc = false;
    },
    onSubmit() {
      this.submitted = true;
      if (
        this.isNameValid &&
        this.isNomAutoecoleValid &&
        this.isEmailValid &&
        this.isPhoneValid &&
        !this.isFormInvalid
      ) {
        console.log(" le formulaire est bon",localStorage.token);
        axios.defaults.headers.common["Authorization"] = localStorage.token;
        axios
          .post(`${this.path}/signup/autoecole`, this.form)
          .then((response) => {
            console.log("Formulaire envoyé avec succès :", response.data);

             if(response.data.success){
                 this.$emit("notification",{message:"Nouvelle auto-ecole créée !", type:'success'});
                 this.$emit("previous", true);
             }else{
                  this.$emit("notification",{message:"Une auto-ecole inscrite avec ce numéro existe déjà !", type:'danger'});
                  this.$emit("previous", false);
             }

          })
          .catch((error) => {
            console.error(
              "Une erreur s'est produite lors de l'envoi du formulaire :",
              error
            );
          });
      } else {
        console.log("Merci de remplir correctement le formulaire");
        this.displayError = true;
      }
    },
  },
};
</script>
