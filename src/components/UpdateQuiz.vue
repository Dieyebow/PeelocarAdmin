<template>
  <div class="question">
    <form @submit.prevent="updateQuestion">
      <div class="form-group">
        <label for="image">Image URL:</label>
        <input type="text" id="image" v-model="image" required>
      </div>
      <div class="form-group">
        <label for="text">Question Text:</label>
        <textarea id="text" v-model="text" required></textarea>
      </div>
      <div class="form-group">
        <label for="audio">Audio URL:</label>
        <input type="text" id="audio" v-model="audio" required>
      </div>
      <div class="form-group">
        <label>Buttons:</label>
        <ul class="buttons">
          <li v-for="(button, index) in buttons" :key="index">
            <div>
              <label>Value:</label>
              <input type="text" v-model="buttons[index].value" required>
            </div>
            <div>
              <label>Title:</label>
              <input type="text" v-model="buttons[index].title" required>
            </div>
          </li>
        </ul>
        <button type="button" @click="addButton">Add Button</button>
      </div>
      <div class="form-group">
        <label for="answerText">Answer Text (use {{correctAnswer}} for correct answer):</label>
        <textarea id="answerText" v-model="answer.text" required></textarea>
      </div>
      <div class="form-group">
        <label for="answerAudio">Answer Audio URL:</label>
        <input type="text" id="answerAudio" v-model="answer.audio" required>
      </div>
      <button type="submit">Update Question</button>
    </form>
    <div v-if="showPreview">
      <h2>Preview</h2>
      <img :src="image" alt="Question image" />
      <p>{{text}}</p>
      <audio :src="audio" controls></audio>
      <ul class="buttons">
        <li v-for="button in buttons" :key="button.value">
          <button>{{button.title}}</button>
        </li>
      </ul>
      <div class="answer" v-if="answer">
        <audio :src="answer.audio" controls></audio>
        <p>{{answer.text.replace('{{correctAnswer}}', correctAnswer ? 'Vrai' : 'Faux')}}</p>
      </div>
    </div>
    <button type="button" @click="showPreview = !showPreview">Toggle Preview</button>
  </div>
</template>

<script>
export default {
  props: {
    // Inherit original props for initial data
    image: {
      type: String,
      required: true
    },
    text: {
      type: String,
      required: true
    },
    audio: {
      type: String,
      required: true
    },
    buttons: {
      type: Array,
      required: true
    },
    answer: {
      type: Object,
      required: false
    }
  },
  data() {
    return {
      correctAnswer: null, // Track selected answer for preview
      showPreview: false,
    }
  },
  methods: {
    updateQuestion() {
      // Emit event with updated data (you can modify this to suit your needs)
      this.$emit('updated-question', {
        image: this.image,
        text: this.text,
        audio: this.audio,
        buttons: this.buttons,
        answer: this.answer
      })
    },
    addButton() {
      this.buttons.push({ value: '', title: '' })
    },
  },
  watch: {
    buttons(newVal) {
      // Clear selected answer when buttons change
      this.correctAnswer = null;
    }
  }
}
</script>


