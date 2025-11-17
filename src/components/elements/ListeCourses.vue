<template>
  <div>
    <section class="wrapper bg-light">
      <div class="container py-14 py-md-16">
        <h2 class="display-4 mb-3 text-center">Cours</h2>
        <p class="lead text-center mb-10 px-md-16 px-lg-0">
          La liste des Cours créé
        </p>


        <v-dialog v-model="dialog" persistent max-width="290">
  <v-card>
    <v-card-title class="headline">Confirmation</v-card-title>
    <v-card-text>Êtes-vous sûr de vouloir supprimer ce cours ? Tous les éléments associés seront également supprimés.</v-card-text>    <v-card-actions>
      <v-spacer></v-spacer>
      <v-btn color="green darken-1" text @click="dialog = false">Non</v-btn>
      <v-btn color="green darken-1" text @click="deleteCourse(idToRemove)">Oui</v-btn>
    </v-card-actions>
  </v-card>
</v-dialog>


<v-dialog v-model="dialogEdition" persistent max-width="800px">
  
      <v-card>
        <v-card-title>
          <span class="headline">Edit Course</span>
        </v-card-title>
        <v-card-text>
          <div ref="jsoneditor" style="width: 100%; height: 400px;"></div>
        </v-card-text>

        <v-card-actions>
 
        <ul class="nav nav-tabs nav-pills">
    
    <li v-for="(tab, keytab) in optionSelected" :key="keytab" class="nav-item mb-5">
      <a class="nav-link" @click.prevent="pushInIt(tab)" :href="'#'">
        <i :class="'uil ' + tab.icon"></i>
        <span>&nbsp;{{ tab.name }}</span>
        <span>&nbsp;&nbsp;{{ tab.number }}</span>
      </a>
    </li>
  </ul>
 

  <div class="col-lg-6 mb-0" v-if="Quizz.length">
  <v-select
  :items="Quizz"
  item-text="title"
  item-value="_id"
  v-model="quizSelected"
   label="Select a quiz"
   
></v-select>
    </div>
</v-card-actions>

        <v-card-actions>

          <v-spacer></v-spacer>
          <v-btn color="blue darken-1" text @click="dialogEdition = false">Close</v-btn>
          <v-btn color="blue darken-1" text @click="saveChanges">Save</v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>

        <div class="row">
          <div class="col-lg-12 mb-0">
            <div id="accordion-1" class="accordion-wrapper" :if="Courses">

             

              <div class="card" v-for="(cours, index) in Courses" :key="index + 1">
                <div
                  class="card-header"
                  :id="`accordion-heading-${index + 1}-${index + 1}`"
                >
                  <button
                    class="collapsed"
                    data-bs-toggle="collapse"
                    :data-bs-target="`#accordion-collapse-${index + 1}-${
                      index + 1
                    }`"
                    aria-expanded="false"
                    :aria-controls="`accordion-collapse-${index + 1}-${
                      index + 1
                    }`"
                  >
                    {{ cours.title }}
                  </button>
                </div>


                <div
                  :id="`accordion-collapse-${index + 1}-${index + 1}`"
                  class="collapse"
                  :aria-labelledby="`accordion-heading-${index + 1}-${
                    index + 1
                  }`"
                  :data-bs-target="`#accordion-${index + 1}-${index + 1}`"
                >

                <div class="card-body">

                  <a href="#" @click.prevent="openDialog(cours,index)">Supprimer le cours</a>
                  <hr>
                  <a href="#" @click.prevent="openEditor( index)">Editer le cours</a>

                     <pre>
                      {{ cours }}
                    </pre>
                    <pre>
                      hasImage == {{hasImage(cours.image)}}
                    </pre>

                    <div>
                     </div>


                    <figure>
                            <img
                              class="img-fluid rounded-top"
                              v-if="!hasImage(cours.image)"
                              :src="cours.image"
                              alt="Cours image"
                            />
                          </figure>
                </div>


              </div>
             
              </div>
            </div>
            <!-- /.accordion-wrapper -->
          </div>
          <!--/column -->

          <!--/column -->
        </div>
        <!--/.row -->
      </div>
      <!-- /.container -->
    </section>
    <!-- /section -->
  </div>
</template>

<script>
import axios from "axios";
import _ from "lodash";

import JSONEditor from 'jsoneditor';
import 'jsoneditor/dist/jsoneditor.css';
export default {
  title: "ListeCourses",
  components: {
 
},
  data() {
    return {
      path: "https://autoecole.mojay.pro",
      Courses: [],
      showFormNewQuestion: false,
      dialog: false,
      questionToUpdate: null,
      idquiz: null,
      keyQuestion: null,
      dialog: false,
      dialogEdition:false,
      idToRemove : null,
      currentCourse: null,
      editor: null,
      Quizz:[],
      quizSelected:null,
      editorOptions: {
        mode: 'code', // set your preferred mode
        modes: ['code', 'text', 'tree', 'view'], // set available modes
        // other options...
      },

      optionSelected: [
        {
          name: "Chapitre",
          icon: "uil uil-home-group",
          type: "chapter",
          template: {
            chapter: []
          }
        },
        {
          name: "Texte",
          icon: "uil uil-home",
          type: "text",
          template: {
            text: "",}
        },
        {
          name: "Image",
          icon: "uil uil-user",
          type: "image",
          template: {
            image: ""}
        },
        {
          name: "Audio",
          icon: "uil uil-bell",
          type: "audio",
          template: {
            audio: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3"}
        },
        {
          name: "Video",
          icon: "uil uil-bell",
          type: "video",
          template: {
            audio: ""}
        }
      ]

    };
  },
  props: {
    pushItNew:Object
  },
  watch: {

    pushItNew: function (newPushItNew, oldPushItNew) {
      console.log('Changement Done zer');
     
      console.log("newPushItNew", newPushItNew);
      console.log("oldPushItNew", oldPushItNew);
      this.Courses.push(newPushItNew);
      //this.pushTheNewQuestion(newPushItNew);
    },
    quizSelected: function(newQuizSelected){
       let currenting = this.editor.get();
      currenting.quizz_associated = newQuizSelected;
       this.editor.update(currenting);

    }
  },
  computed: {},
  monted() {},

  created() {
    console.log(" le Courses est créé à nouveau");
    this.getListCourses();
  },
  methods: {

    pushInIt(tab){
      //this.cur
      //optionSelected
      let currenting = this.editor.get();

         currenting.Sections.push(
        tab.template
      );
      this.editor.update(currenting)
    },
    openDialog(cours,index){
        this.dialog = true;
        console.log('deleteCourse cours  ==>',cours);
      console.log('index ==>',index);
      console.log('vrai element à tester ====>',this.Courses[index]);
      this.idToRemove = cours._id;
    },    
    openEditor(index){

      this.dialogEdition = true;
      this.currentCourse = this.Courses[index];
      console.log('this.$refs.jsoneditor ==>',this.$refs.jsoneditor);
      this.getListQuiz();
      this.$nextTick(() => {
         const options = this.editorOptions;
        this.editor = new JSONEditor(this.$refs.jsoneditor, options);
        this.editor.set(this.currentCourse);
      });

    },
    saveChanges() {
      // Save the changes to the server here...
      // You can get the edited data with this.editor.get()
      console.log('saveChanges done zer');

      this.dialogEdition = false;

      axios.defaults.headers.common["Authorization"] = localStorage.token;
      axios
        .post(`${this.path}/update/cours`,  { cours: this.editor.get()})

        .then((response) => {
            console.log('response to deletion ==>',response.data);
            this.$emit("notification", {
                message: response.data.message,
                type: "success",
              });
            // let removing = _.pullAt(this.Courses, index);
            // console.log('removing ==>',removing);
              
        })
        .catch((error) => {
          console.log('Error during deletion ==>',error);
          this.$emit("notification", {
                message: error.message,
                type: "error",
              });
        });


    },
    deleteCourse(idcours) {

     
      // Delete the course and all related elements here...
      this.dialog = false;
      axios.defaults.headers.common["Authorization"] = localStorage.token;
      axios
        .delete(`${this.path}/delete/cours`,  { data: { idcours} })

        .then((response) => {
            console.log('response to deletion ==>',response.data);
            this.$emit("notification", {
                message: response.data.message,
                type: "success",
              });
            // let removing = _.pullAt(this.Courses, index);
            // console.log('removing ==>',removing);

              const index = this.Courses.findIndex(course => course._id === idcours);
                if (index !== -1) {
                  this.Courses.splice(index, 1);
                }
              /**/

        })

        .catch((error) => {
          console.log('Error during deletion ==>',error);
          this.$emit("notification", {
                message: error.message,
                type: "error",
              });
        });

    },
    selectAnswer(value) {},
    hasImage(image) { 
      return _.isNull(image);
      // Returns true if image exists, false otherwise
    },
    hasAudio(object) {
      return _.has(object, "audio");
    },
    hasText(object) {
      return _.has(object, "text");
    },

    getListQuiz() {
      axios.defaults.headers.common["Authorization"] = localStorage.token;
      axios
        .get(`${this.path}/get/small/list/quiz`)
        .then((response) => {
          console.log("Formulaire envoyé avec succès :", response.data);
          this.Quizz = response.data.listQuiz;
        })
        .catch((error) => {
          console.error(
            "Une erreur s'est produite lors de l'envoi du formulaire :",
            error
          );
          this.$router.push("/connexion");

        });
    },

    getListCourses() {
        console.log('_____________________________');
        console.log('getListCourses');
      axios.defaults.headers.common["Authorization"] = localStorage.token;
      axios
        .get(`${this.path}/get/list/courses`)
        .then((response) => {
          console.log("Formulaire envoyé avec succès :", response.data);
          this.Courses = response.data.listCourses;
        })
        .catch((error) => {
          console.error(
            "Une erreur s'est produite lors de l'envoi du formulaire :",
            error
          );
          this.$router.push("/connexion");
        });
    },
    wecloseAddnewquestion() {
      console.log("wecloseAddnewquestion");
      this.showFormNewQuestion = false;
    },
    addNewQuestion() {
      console.log("addNewQuestion ==>");
      this.showFormNewQuestion = true;
    },
    pushTheNewQuestion(datas) {
      console.log("pushTheNewQuestion ==>", datas);
      this.Courses = this.Courses.map((quiz) => {
        if (quiz._id === datas.idCourses) {
          quiz.list_Courses.push(datas.updatedCourses);
        }
        return quiz;
      });
      this.showFormNewQuestion = false;
    },
    generateRandomString() {
      const characters =
        "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";
      let result = "";
      for (let i = 0; i < 4; i++) {
        const randomIndex = Math.floor(Math.random() * characters.length);
        result += characters.charAt(randomIndex);
      }
      return result;
    },
    updateTheQuestion(key, indexCourses) {
      console.log("updateTheQuestion ==>", key);
      console.log("indexCourses ===>", indexCourses);
      this.questionToUpdate = this.Courses[indexCourses].list_Courses[key];
      this.dialog = true;
      this.idquiz = this.Courses[indexCourses]._id;
      this.keyQuestion = key;
    },
  },
};
</script>
