<template>
  <div class="elsa-card elsa-card-2">
    <div class="elsa-card__header">
      <h2>
        Step 2
        <div class="elsa-card__title pt-1">
          Let's hear how you pronounce "{{ word }}"
        </div>
      </h2>
    </div>
    <PracticeSpeaking v-if="!hasResult" :word="word" />
    <PracticeResult v-else />
  </div>
</template>

<script>
import { mapGetters } from 'vuex'
export default {
  data () {
    return {
      move: false
    }
  },
  computed: {
    ...mapGetters(['getPronounceData', 'getWordData']),
    hasResult () {
      return this.getPronounceData !== null
    },
    word () {
      return this.getWordData?.sentence || 'confidence'
    }
  },
  methods: {
    sayTheWord () {
      this.move = !this.move
    }
  }
}
</script>
