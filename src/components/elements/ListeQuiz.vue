<template>
  <div>
    <section class="wrapper bg-light">
      <div class="container py-14 py-md-16">
        <h2 class="display-4 mb-3 text-center">Quizz</h2>
        <p class="lead text-center mb-10 px-md-16 px-lg-0">
          La liste des Quiz créé
        </p>
        
        <v-dialog v-model="dialog" max-width="500px">
        <v-card>
          <v-card-title>
            <span class="headline">Edit Quiz</span>
          </v-card-title>
          <div  v-if="dialog">
            <UpdateQuestion :question="questionToUpdate" :idquizz="idquiz"
            :keyQuestion="keyQuestion" :path="path"  />
            
          </div>

          <v-card-actions>
            <v-spacer></v-spacer>
            <v-btn color="blue darken-1" text @click="dialog = false">Close</v-btn>
            <v-btn color="blue darken-1" text @click="saveChanges">Save</v-btn>
          </v-card-actions>
        </v-card>
      </v-dialog>

        <div class="row">
          <div class="col-lg-12 mb-0">
            <div id="accordion-1" class="accordion-wrapper" if="Quizz">
              <div class="card" v-for="(quiz, index) in Quizz" :key="index + 1">
               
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
                    {{ quiz.title }}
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
                    <ul>
                      <li
                        v-for="question,keyq in quiz.list_quizz"
                        :key="question._id"
                      >
                
                      <a href="#" @click.prevent="updateTheQuestion(keyq,index)" class="">Edit</a>  
                        <div class="question">
                          <figure>
                            <img
                              class="img-fluid rounded-top"
                              v-if="hasImage(question)"
                              :src="question.image"
                              alt="Question image"
                            />
                          </figure>
                          <p class="lead mb-5 mt-5 px-md-16 px-lg-0 answer">
                            {{ question.text }}
                          </p>
                          <audio
                            v-if="hasAudio(question)"
                            controls
                            :src="question.audio"
                          ></audio>
                          <ul class="icon-list bullet-green">
                            <li
                              v-for="button,keybtn in question.buttons"
                              :key="keybtn"
                            >
                              <button
                                class="btn btn-soft-leaf rounded-pill"
                                @click="selectAnswer(button.value)"
                              >
                                {{ button.title }}
                              </button>
                              <span v-if="button.value == 'true'" class="emoji">&nbsp;&nbsp;🟢</span>
    <span v-else class="emoji">&nbsp;&nbsp;🔴</span>
                            </li>
                          </ul>

                          <hr class="mt-10 mb-10" />

                          <div>
                            <audio
                              v-if="hasAudio(question)"
                              controls
                              :src="question.answer.audio"
                            ></audio>

                            <p class="lead mb-5 mt-5 px-md-16 px-lg-0 answer">
                              {{ question.answer.text }}
                            </p>
                          </div>
                        </div>
                      </li>
                    </ul>
                  </div>

                  <a href="#" @click.prevent="addNewQuestion" class="btn btn-outline-green rounded-pill ml-50">Rajouter une question</a>
                   <addNewQuestion v-if="showFormNewQuestion" :idquizz="quiz._id" @newQuizzAdded="pushTheNewQuestion"  @close="wecloseAddnewquestion" />
                 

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
import addNewQuestion from "@/components/elements/AddNewQuestion.vue";

import UpdateQuestion from "@/components/elements/UpdateQuestion.vue";

export default {
  title: "ListeQuiz",
  components: {
     addNewQuestion,
    UpdateQuestion
  },
  data() {
    return {
      path: "https://autoecole.mojay.pro",
      Quizz: [],
      showFormNewQuestion: false,
      dialog: false,
      questionToUpdate: null,
      idquiz: null,
      keyQuestion: null
    }; 
  },
  watch: {},
  computed: {},
  monted() {},

  created() {
    console.log(" le quizz est créé à nouveau");
    this.getListQuiz();
  },
  methods: {
    selectAnswer(value) {},
    hasImage(object) {
      return _.has(object, "image");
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
        .get(`${this.path}/get/list/quiz`)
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
    wecloseAddnewquestion(){
      console.log('wecloseAddnewquestion');
      this.showFormNewQuestion = false;
    },
    addNewQuestion(){
        console.log('addNewQuestion ==>');
        this.showFormNewQuestion = true;

    },
    pushTheNewQuestion(datas){
      console.log('pushTheNewQuestion ==>',datas);
      this.Quizz = this.Quizz.map((quiz) => {
        if(quiz._id === datas.idquizz){
          quiz.list_quizz.push(datas.updatedQuizz);
        }
        return quiz;
      });
      this.showFormNewQuestion = false;
    },
    generateRandomString() {
      const characters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
      let result = '';
      for (let i = 0; i < 4; i++) {
        const randomIndex = Math.floor(Math.random() * characters.length);
        result += characters.charAt(randomIndex);
      }
      return result;
    },
    updateTheQuestion(key,indexquizz){
      console.log('updateTheQuestion ==>',key);
      console.log('indexquizz ===>',indexquizz);
      this.questionToUpdate = this.Quizz[indexquizz].list_quizz[key];
      this.dialog = true;
      this.idquiz = this.Quizz[indexquizz]._id; 
      this.keyQuestion = key


    }
  },
};
</script>
