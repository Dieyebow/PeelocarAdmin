<template>
  <v-form @submit.prevent="handleSubmit" ref="updateForm">
    <v-container>
      <v-row>
        
        <v-col cols="12" md="6">
          <v-img max-height="600" max-width="600" :src="question.image">
          </v-img>
        </v-col>
        <v-col cols="12" md="6">
          <picture-input
            ref="pictureInput"
            width="600"
            height="600"
            margin="16"
            accept="image/jpeg,image/png"
            size="10"
            button-class="btn"
            :custom-strings="{
              upload: '<h1>Bummer!</h1>',
              drag: 'Uploader le logo',
            }"
            v-model="template.image"
            id="imageUpdate"
            @change="onChange"
          >
          </picture-input>
        </v-col>

        <hr class="mt-10 mb-10" />
        <v-col cols="12" md="6">
          <label>Audios</label>

          <audio controls :src="question.audio"></audio>
        </v-col>
        <v-col cols="12" md="6">
          <v-file-input
            label="Audio"
            v-model="template.newaudio"
            accept="audio/*"
            id="audioQuestion"
          ></v-file-input>
        </v-col>

        <v-col cols="12" md="12">
          <v-textarea v-model="question.text" label="Text"></v-textarea>
        </v-col>
        <v-col cols="12" md="12">
          <v-subheader>Buttons</v-subheader>
        </v-col>

        <v-row v-for="(button, index) in question.buttons" :key="index">
          <v-col cols="6">
            <v-text-field
              label="Button Title"
              v-model="button.title"
              required
            ></v-text-field>
          </v-col>
          <v-col cols="6">
            <v-text-field
              label="Button Value"
              v-model="button.value"
              required
            ></v-text-field>
          </v-col>
          <v-col cols="12" v-if="question.buttons.length > 1">
            <v-btn color="red" @click="removeButton(index)"
              >Remove Button</v-btn
            >
          </v-col>
        </v-row>
        <v-row v-if="question.buttons.length < 3">
          <v-col cols="12">
            <v-btn color="green" @click="addButton">Add Button</v-btn>
          </v-col>
        </v-row>

        <v-col cols="12" md="12">
          <v-subheader>Answer</v-subheader>
        </v-col>
        <v-col cols="12" md="12">
          <v-textarea
            label="Answer Text"
            v-model="question.answer.text"
            required
          ></v-textarea>
        </v-col>

        <v-col cols="12" md="6">
          <label>Audios</label>
          <audio controls :src="question.answer.audio"></audio>
        </v-col>

        <v-col cols="12" md="6">
          <v-file-input
            label="Audio"
            v-model="template.answeraudio"
            accept="audio/*"
            id="audioAnswerQuestion"
          ></v-file-input>
        </v-col>

        <v-btn type="submit" color="primary">Update question</v-btn>
      </v-row>
    </v-container>
  </v-form>
</template>

<script>
import PictureInput from "vue-picture-input";
import axios from "axios";
import _ from "lodash";
import { or } from "vuelidate/lib/validators";

export default {
  components: {
    PictureInput,
  },
  props: {
    question: {
      type: Object,
      required: true,
    },
    idquizz: {
      type: String,
      required: true,
    },
    path: {
      type: String,
      required: true,
    },
    keyQuestion: {
      type: Number,
      required: true,
    },
  },
  data() {
    return {
      template: {
        newaudio: [],
        answeraudio: [],
        image: [],
      },
    };
  },
  methods: {
    onChange(image) {
      if (image) {
        // this.template.image = image;
      }
    },
    saveData() {
      // Logic to save the updated data
      console.log(this.question);
    },
    onPictureChange(image) {
      if (image) {
        this.question.image = image;
      }
    },
    onPictureRemove() {
      this.question.image = "";
    },
    addButton() {
      this.question.buttons.push({ title: "", value: "" });
    },
    removeButton(index) {
      this.question.buttons.splice(index, 1);
    },

    handleSubmit() {
      console.log(
        "handleSubmit",
        `${this.path}/update/question/quizz/${this.idquizz}`
      );
      if (this.$refs.updateForm.validate()) {
        // Convert the image and audio files to data URLs
        let formData = new FormData();

        //formDataPOST.append("image", this.newQuiz.image);
        const imageUpdate = document.getElementById("imageUpdate").files[0];
        const audioQuestion = document.getElementById("audioQuestion").files[0];
        const audioAnswerQuestion = document.getElementById(
          "audioAnswerQuestion"
        ).files[0];

       
        console.log(
          "question answer IMAGE ==>",audioAnswerQuestion
        );
        console.log(
          "question answer  AUDIO ==>", audioQuestion
        );
        console.log(
          "question answer  ANSWER AUDIO ==>", audioAnswerQuestion );


        if(!_.isUndefined(imageUpdate)){
          formData.append("image", imageUpdate);
        }

        if(!_.isUndefined(audioQuestion)){
          formData.append("audio", audioQuestion);
        }

        if(!_.isUndefined(audioAnswerQuestion)){
          formData.append("audioanswer", audioAnswerQuestion);
        }

       
        //formDataPOST.append("audio", this.newQuiz.audio);
        //formDataPOST.append("answerAudio", this.newQuiz.answer.audio);
        formData.append("textAnswer", this.question.answer.text);
        formData.append("text", this.question.text);
        formData.append("buttons", JSON.stringify(this.question.buttons));
        formData.append("keyQuestion", this.keyQuestion);

        axios
          .post(
            `${this.path}/update/question/quizz/${this.idquizz}`,
            formData,
            {
              headers: {
                "Content-Type": "multipart/form-data",
                Authorization: localStorage.token,
              },
            }
          )
          .then((response) => {
            console.log("response.data from add/question/quizz/");
            console.log(response.data);
            // Reset the form
          })
          .catch((error) => {
            console.error(
              `error from  ${this.path}/add/question/quizz/${this.idquizz}`,
              error
            );
          });
      }
    },
  },
};
</script>
