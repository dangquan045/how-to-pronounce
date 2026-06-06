<template>
  <div class="elsa-card elsa-card-1">
    <div class="elsa-card__header">
      <h5>
        Step 1
        <div class="elsa-card__title pt-1">
          Listen to the word
        </div>
      </h5>
    </div>
    <div class="elsa-card__body">
      <div class="word-container">
        <div v-show="getWordData.sentence" class="elsa-card__word">
          {{ getWordData.sentence }}
          <div class="elsa-card__pronounciation">
            <div class="elsa-card__flag" />
            {{ getIpa }}
          </div>
        </div>

        <div v-show="getDefinition.length" class="elsa-card__definition">
          <div class="elsa-card__definition-title">
            Definition:
          </div>
          <p class="elsa-card__definition-text">
            {{ getDefinition }}
          </p>
        </div>
        <div v-show="getExamples.length">
          <div class="elsa-card__example-title">
            Examples:
          </div>
          <ul class="elsa-card__example-text">
            <li v-for="(example, index) in getExamples" :key="index">
              {{ example }}
            </li>
          </ul>
        </div>
      </div>
      <div class="btn-container w-100 flex">
        <ButtonBase @click="listenToTheWord" id="btn-listen-to-the-word" data-name="Listent to the word">
          <div class="elsa-card__button-text">
            <div class="volume-icon" />
            {{ listenText }}
          </div>
        </ButtonBase>
      </div>
    </div>
  </div>
</template>

<script>
import { mapActions, mapGetters } from 'vuex'
export default {
  props: {
    word: {
      type: String,
      default: 'confidence'
    }
  },
  data () {
    return {
      // wordDefinition: {},
      isNoResult: false,
      listenText: 'Tap to listen!'
    }
  },
  async fetch () {
    await this.getWordInfo()
  },
  computed: {
    getExamples () {
      const examples = []
      if (
        this.getWordData.definitions &&
        this.getWordData.definitions?.length
      ) {
        this.getWordData.definitions.forEach((el) => {
          if (el.example && el.example?.length > 0 && examples?.length < 2) {
            examples.push(el.example)
          }
        })
      }
      return examples
    },
    getIpa () {
      if (
        this.getWordData.transcript &&
        this.getWordData.transcript?.length
      ) {
        return `[${this.getWordData.transcript[0].transcript_ipa || ''} ]`
      }
      return ''
    },
    getDefinition () {
      if (
        this.getWordData.definitions &&
        this.getWordData.definitions?.length
      ) {
        return this.getWordData.definitions[0].definition || ''
      }
      return ''
    },
    ...mapGetters(['getWordData'])
  },
  methods: {
    async getWordInfo (keyword = this.word) {
      // const keyword = this.word
      const params = {
        user_lang: 'en',
        sentence: keyword.toLowerCase()
      }
      try {
        this.$axios.setHeader('Content-Type', 'application/json')
        this.$axios.setHeader('x-session-token', this.$config.xSessionToken)
        const res = await this.$axios.post(
          this.$config.apiComputeDictionaryUrl,
          params
        )
        if (res && res.data.transcript[0].spelling === 'OK') {
          this.setWordData(res.data)
        } else {
          await this.getWordInfo('confidence')
        }
      } catch (error) {
        this.setWordData(keyword)
        if (error.response && error.response.data) {
          this.$sentry.captureException(new Error('Get word info: ' + error.response.data.error_message))
        } else {
          this.$sentry.captureException('Get word info: ', error.response.status)
        }
      }
    },
    listenToTheWord () {
      let audio = null
      if (this.getWordData.tts_url !== undefined) {
        audio = new Audio(this.getWordData.tts_url)
        audio.play()
      } else if (this.getWordData.tts_bytes) {
        audio = new Audio(
          'data:audio/wav;base64,' + this.getWordData.tts_bytes
        )
        audio.play()
      }
      this.$gtm.pushEvent({
        event: 'HTP Event',
        event_category: 'Click',
        label: 'Listen to the word'
      })
      this.doExcercise()
      this.listenText = 'Tap here to listen again'
    },
    ...mapActions(['doExcercise', 'setWordData'])
  }
}
</script>

<style lang="scss" scoped>
.elsa-card {
  &__word {
    font-size: 34px;
    font-weight: 600;
    color: $color-dark;
    @media (max-width: 992px) {
      font-size: 34px;
    }
  }
  &__pronounciation {
    display: flex;
    flex-direction: row;
    font-size: 22px;
    font-weight: normal;
    color: $color-gray-1;
    align-items: center;
  }

  &__flag {
    width: 22px;
    height: 22px;
    background: red;
    margin-right: 10px;
    background: url('@/assets/icons/circle-flag-us.svg');
  }

  &__definition,
  &__example {
    margin-top: 16px;
    display: flex;
    flex-direction: column;

    &-title {
      font-size: 14px;
      font-weight: 600;
      color: $color-blue-dark;
      opacity: 0.7;
      margin-bottom: 7px;
    }
    &-text {
      font-size: 18px;
      font-weight: 400;
      color: $color-gray;
    }
  }

  &__example {
    &-highlight {
      font-weight: 600;
    }
    &-text {
      padding-left: 30px;
    }
  }
  .volume-icon {
    width: 33px;
    height: 26px;
    background: url('@/assets/icons/volume.svg');
    margin-right: 8px;
  }

  &__button-text {
    display: flex;
    flex-direction: row;
    align-items: center;
  }

  &__body {
    min-height: 450px;
    height: calc(100% - (79px));
    justify-content: space-between;
    .btn-container {
      display: flex;
      justify-content: center;
      align-items: flex-end;
    }
    button {
      max-width: 361px;
      align-self: center;
    }
    @media (max-width: 992px) {
      button {
        max-width: 320px;
      }
      min-height: 340px;
    }
  }
}
</style>
