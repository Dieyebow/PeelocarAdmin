<template>
  <v-form ref="form" @submit.prevent="handleSubmit">
    <v-container>
      <a href="" color="primary" @click.prevent="$emit('close')">Close</a>

      <picture-input
        ref="pictureInput"
        accept="image/*"
        size="500"
        width="600"
            height="600"
        id="imageQuestion"
        buttonClass="my-button"
        @change="onChange"
        @remove="onPictureRemove"
      ></picture-input>

      <v-textarea label="Text" v-model="newQuiz.text" required></v-textarea>
      <v-file-input
        label="Audio"
        v-model="newQuiz.audio"
        accept="audio/*"
        id="audionewQuiz"
        required
      ></v-file-input>

      <v-subheader>Buttons</v-subheader>
      <v-row v-for="(button, index) in newQuiz.buttons" :key="index">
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
        <v-col cols="12" v-if="newQuiz.buttons.length > 1">
          <v-btn color="red" @click="removeButton(index)">Remove Button</v-btn>
        </v-col>
      </v-row>
      <v-row v-if="newQuiz.buttons.length < 3">
        <v-col cols="12">
          <v-btn color="green" @click="addButton">Add Button</v-btn>
        </v-col>
      </v-row>

      <v-subheader>Answer</v-subheader>
      <v-file-input
        label="Answer Audio URL"
        v-model="newQuiz.answer.audio"
        accept="audio/*"
        required
        id="audioanswer"
      ></v-file-input>
      <v-textarea
        label="Answer Text"
        v-model="newQuiz.answer.text"
        required
      ></v-textarea>

      <v-btn type="submit" color="primary">Add Quiz</v-btn>
    </v-container>
  </v-form>
</template>

<script>
import PictureInput from "vue-picture-input";
import axios from "axios";
import _ from "lodash";

export default {
  components: {
    PictureInput,
  },
  props: {
    idquizz: String,
  },
  data() {
    return {
      path: "https://autoecole.mojay.pro",
      newQuiz: {
        image: "",
        text: "Sur la voie publique, que signifie ce panneau de signalisation ? \n\nA 🟩: Tous les usagers doivent circuler à plus de 20km/h. \n\nB 🟨: Une aire piétonne \n\nC 🟥: une zone de circulation partagée",
        audio: "",
        buttons: [
          { title: "A 🟩", value: "false" },
          { title: "B 🟨", value: "false" },
          { title: "C 🟥", value: "true" },
        ],
        answer: {
          audio: "",
          text: "{{goodanswer}}\n\nCe panneau indique qu'on entre dans un  espace de circulation partagé, ouvert àtous les modes de déplacement. Les piétons y sont prioritaires et peuvent marcher librement sur la chaussée. Les véhicules sont limités à une vitesse maximum de 20km/h. Toutes les rues sont à double sens pour les cyclistes.",
        },
      },
    };
  },
  methods: {
    handleSubmit() {
      if (this.$refs.form.validate()) {
        // Convert the image and audio files to data URLs
        let formData = new FormData();

        //formDataPOST.append("image", this.newQuiz.image);
        formData.append(
          "image",
          this.newQuiz.image
        );

        console.log('imageQuestion ==>',document.getElementById("imageQuestion"));
 
        formData.append(
          "audio",
          document.getElementById("audionewQuiz").files[0]
        );

        formData.append(
          "audioanswer",
          document.getElementById("audioanswer").files[0]
        );

        //formDataPOST.append("audio", this.newQuiz.audio);
        //formDataPOST.append("answerAudio", this.newQuiz.answer.audio);
        formData.append("textAnswer", this.newQuiz.answer.text);
        formData.append("text", this.newQuiz.text);
        formData.append("buttons", JSON.stringify(this.newQuiz.buttons)) ;
  
        for (var pair of formData.entries()) {
          console.log(pair[0] + ", " + pair[1]);
        }
        //axios.defaults.headers.common["Authorization"] = localStorage.token;

        axios
          .post(
            `${this.path}/add/question/quizz/${this.idquizz}`,
            formData,
            {
              headers: {
                "Content-Type": "multipart/form-data",
                Authorization: localStorage.token,
              },
            }
          )
          .then((response) => {
            console.log('response.data from add/question/quizz/');
            console.log(response.data);
            // Reset the form
            this.$emit("newQuizzAdded",{
              idquizz: this.idquizz,
              updatedQuizz: response.data.updatedQuizz
            });
          })
          .catch((error) => {
            console.error(
              `error from  ${this.path}/add/question/quizz/${this.idquizz}`,
              error
            );
          });
      }
    },
    onChange(image) {
      console.log('onChange zerr ==>',image)
      
      if (image) {
        this.newQuiz.image = this.$refs.pictureInput.file
        console.log('this.newQuiz.image ==>',this.newQuiz.image);
      }
    },
    onPictureRemove() {
      this.newQuiz.image = "";
    },
    addButton() {
      this.newQuiz.buttons.push({ title: "", value: "" });
    },
    removeButton(index) {
      this.newQuiz.buttons.splice(index, 1);
    },
  },
};
</script>
