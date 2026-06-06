<template>
  <div class="elsa-card__body">
    <div class="result-container">
      <div class="feedback-title pt-3">
        <p>
          Click on the word to see detailed feedback
          <fa-icon class="feedback-title__arrow" :icon="['fa', 'arrow-down']" />
        </p>
        <div class="btn-listening-container">
          <button class="btn-listening" @click="listenYourPronounce(1)">
            <img :src="require('@/assets/icons/ear.svg')">
          </button>
        </div>
      </div>
      <PracticeColoring :pronounce-data="getPronounceData" @click="showFeedback">
        <div v-if="isShowFeedback" class="feedback-popup">
          <div class="feedback-popup__close" @click="isShowFeedback = !isShowFeedback">
            X
          </div>
          <div class="progress-score">
            <PracticeColoring :pronounce-data="getPronounceData" :size="28" :hoverable="false" />
            <div class="comparision-sound">
              <button class="btn-listening" @click="listenToTheWord">
                <img width="20" :src="require('@/assets/icons/volume-blue.svg')">
              </button>
              <button class="btn-listening" @click="listenYourPronounce(2)">
                <img width="22" :src="require('@/assets/icons/ear.svg')">
              </button>
            </div>
          </div>
          <div class="progress" :class="`progress__${getPronounceClass}`">
            <div
              class="progress-bar"
              role="progressbar"
              :style="`width: ${getPronounceData.nativeness_score_percentage_user}%;`"
              :aria-valuenow="getPronounceData.nativeness_score_percentage_user"
              aria-valuemin="0"
              aria-valuemax="100"
            >
              <div class="progress__label" :style="progressBarStyle">
                {{ getPronounceData.nativeness_score_percentage_user }} %
              </div>
            </div>
          </div>
          <div class="feedback-data">
            <div class="feedback-container">
              <div class="feedback-header">
                <div class="feedback-header__ipa">
                  Sound
                </div>
                <div class="feedback-header__feedback">
                  You Said
                </div>
              </div>
              <div class="feedback-body">
                <div v-for="feedback, index in feedbacks" :key="index" class="feedback-row">
                  <div class="feedback-row__ipa">
                    <span>/{{ feedback.trans }}/</span>
                    <!-- <button class="btn-listening">
                      <img width="15" :src="require('@/assets/icons/volume-blue.svg')">
                    </button> -->
                  </div>
                  <div class="feedback-row__feedback">
                    <span v-if="feedback.feedback === 'excellent'" class="feedback--excellent">
                      Excellent
                    </span>
                    <div v-else class="w-100 ipa-sound-feedback">
                      <div class="w-100 ipa-sound">
                        <span :class="`feedback--${feedback.nativeness_score_user < 0.4 ? 'incorrect' : 'almost'}`">{{ getError(feedback.error_type) }}</span>
                        <!-- <button class="btn-listening" @click="listen(feedback.feedback.audio_link)">
                          <img width="15" :src="require('@/assets/icons/volume-blue.svg')">
                        </button> -->
                      </div>
                      <p>{{ feedback.feedback.text }}</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </PracticeColoring>
      <div class="word-bubble" :class="`word-bubble--${getPronounceClass}`">
        <div class="feedback-chart">
          <div v-if="getPronounceClass === 'incorrect'" class="word-bubble__text">
            <span class="word-bubble__result-title word-bubble__result-title--incorrect">Try again</span>
            <p class="word-bubble__result-text">
              Did you say the entire word?
            </p>
          </div>
          <div v-else class="word-bubble__text">
            <span v-if="getPronounceClass === 'almost'" class="word-bubble__result-title word-bubble__result-title--almost">Almost Correct</span>
            <span v-if="getPronounceClass === 'correct'" class="word-bubble__result-title word-bubble__result-title--correct">Correct</span>
            <p class="word-bubble__result-text">
              You sound <span class="word-bubble__result-percent">{{ getPronounceData.nativeness_score_percentage_user }}%</span> like a native speaker!
            </p>
          </div>
          <div class="word-bubble__score-progress">
            <RadialBarChart :series="[getPronounceData.nativeness_score_percentage_user]" />
            <img class="powered" :src="require('@/assets/img/powered.svg')"/>
          </div>
        </div>
        <!-- <img class="powered" :src="require('@/assets/img/powered.svg')"></img> -->
        <img
          class="earth-face--mobile mobile"
          :src="require('@/assets/img/earth.svg')"
        >
      </div>
      <div class="w-100 desktop" style="margin-bottom: 10px;">
        <img
          class="earth-face"
          :src="require('@/assets/img/earth.svg')"
        >
      </div>
    </div>
    <div class="btn-container w-100">
      <ButtonBase class="button-try-again" @click="clearData">
        <div class="elsa-card__button-text">
          <div class="microphone-icon" /> Try again
        </div>
      </ButtonBase>
    </div>
  </div>
</template>

<script>
import { mapGetters, mapActions } from 'vuex'
import progressLabelIncorrect from '@/assets/icons/progress-label-incorrect.svg'
import progressLabelAlmost from '@/assets/icons/progress-label-almost.svg'
import progressLabelCorrect from '@/assets/icons/progress-label-correct.svg'
export default {
  data () {
    return {
      isShowFeedback: false,
      progresslabels: {
        incorrect: progressLabelIncorrect,
        almost: progressLabelAlmost,
        correct: progressLabelCorrect
      }
    }
  },
  computed: {
    ...mapGetters(['getPronounceData', 'getPronounceVoice', 'getWordData']),
    progressBarStyle () {
      const background = `background-image: url('${this.progresslabels[this.getPronounceClass]}');`
      let left = ''
      if (this.getPronounceData.nativeness_score_percentage_user > 90) {
        left = `left: calc(min(${this.getPronounceData.nativeness_score_percentage_user}%, 96%) - 18px);`
      } else {
        left = `left: calc(max(${this.getPronounceData.nativeness_score_percentage_user}%, 5%) - 18px);`
      }
      return background + left
    },
    getPronounceClass () {
      if (this.getPronounceData.nativeness_score_percentage_user < 40) {
        return 'incorrect'
      } else if (this.getPronounceData.nativeness_score_percentage_user < 80) {
        return 'almost'
      } else {
        return 'correct'
      }
    },
    feedbacks () {
      const feedbacks = []
      this.getPronounceData.phonemes.forEach((item) => {
        let feedback = 'excellent'
        if (item.score_type !== 'normal') {
          // case 1: has per_phoneme
          if (item && item.per_phoneme?.length > 0) {
            item.per_phoneme.forEach((perPhoneme) => {
              if (perPhoneme.feedback) {
                feedback = perPhoneme.feedback[0]
              }
            })
          }
          if (item.feedback) {
            feedback = item.feedback[0]
          }
        }
        feedbacks.push({ trans: item.trans, feedback, error_type: item.error_type, nativeness_score_user: item.nativeness_score_user })
      })
      return feedbacks
    }
  },
  methods: {
    ...mapActions(['clearPronounceData']),
    listen (linkAudio) {
      let audio = null
      if (linkAudio !== undefined) {
        audio = new Audio(linkAudio)
      }
      audio.play()
    },
    clearData () {
      this.$gtm.pushEvent({
        event: 'HTP Event',
        event_category: 'Click',
        label: 'Try Again'
      })
      this.clearPronounceData() 
    },
    showFeedback () {
      this.isShowFeedback = !this.isShowFeedback
      this.$gtm.pushEvent({
        event: 'HTP Event',
        event_category: 'Click',
        label: 'See more feedback details'
      })
    },
    getError (errorType) {
      const regex = /^\S+\s-\s\S+$/
      const rsRegex = /\S+$/
      if (new RegExp(regex).test(errorType)) {
        return `/${errorType.match(new RegExp(rsRegex))[0]}/`
      }
      return ''
    },
    listenYourPronounce (number) {
      const audio = new Audio(this.getPronounceVoice)
      audio.play()
      if(number == 1) {
        this.$gtm.pushEvent({
          event: 'HTP Event',
          event_category: 'Click',
          label: 'Listen User Voice'
        })
      }
      else {
        this.$gtm.pushEvent({
          event: 'HTP Event',
          event_category: 'Click',
          label: 'Listen User Voice on detail feedback'
        })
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
        label: 'Listen Sample Pronunciation'
      })
    }
  }
}
</script>
<style lang="scss" scoped>
.elsa-card {
  &__body {
    position: relative;
    align-items: center;
    min-height: 400px;
    height: calc( 100% - (79px) );

  }
  .result-container {
    text-align: center;
    height: 100%;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: flex-start;
    width: 100%;
  }
  .btn-container {
    display: flex;
    justify-content: center;
    align-items: flex-end;
    .button-try-again {
      width: 100%;
      max-width: 361px;
    }
  }

  .microphone-icon {
    width: 35px;
    height: 31px;
    background: url('@/assets/icons/microphone.svg');
    margin-right: 10px;
  }
  .earth-face {
    float: left;
    width: 90px;
    margin-top: -15px;
    @media (max-width: 992px) {
      margin-top: 0;
      margin-left: -25px;
      margin-bottom: 10px
    }
    &--mobile {
      position: absolute;
      bottom: -75px;
      left: 0px;
      width: 80px;
    }
  }
  &__button-text {
    display: flex;
    flex-direction: row;
    align-items: center;
  }
  .btn-listening-container {
    @media (max-width: 530px) {
      position: absolute;
      right: -7px;
    }
    @media (max-width: 400px) {
      right: -23px;
    }
  }
  .btn-listening {
    height: 40px;
    width: 40px;
    line-height: 0px;
    background: linear-gradient(180deg, rgba(252, 252, 252, 0.4) -28.97%, rgba(212, 214, 226, 0.4) 91.85%);
    border: none;
    border-radius: 50px;
    filter: drop-shadow(0px 0px 4px rgba(0, 0, 0, 0.15));
    display: flex;
    justify-content: center;
    align-items: center;
    right: 0;
    &:focus {
      outline: none;
    }

    @media (max-width: 992px) {
      height: 35px;
      width: 35px;
    }
  }
  .feedback-title {
    display: flex;
    width: 100%;
    justify-content: flex-end;
    max-width: 449px;
    @media (max-width: 530px) {
      max-width: 100%;
      justify-content: center;

    }
    p {
      border: 1px solid;
      padding: 5px 20px;
      font-size: 16px;
      color: #33B6FF;
      position: relative;
      // margin-left: 17%;
      margin-right: 25px;
      @media (max-width: 992px) {
        margin-right: 4.4rem;
        font-size: 12px;
      }
      @media (max-width: 530px) {
        margin-right: 1.5rem;
      }
    }
    &__arrow {
      position: absolute;
      bottom: -27px;
      left: 50%;
      @media (max-width: 530px) {
        left: 52%;
      }
    }
  }
  .word-bubble {
      width: 100%;
      max-width: 449px;
      // max-height: 177px;
      display: flex;
      align-items: center;
      padding-bottom: 38px;
      background-repeat: no-repeat;
      justify-content: flex-end;
      align-items: flex-start;
      position: relative;
      margin-bottom: 0;
      @media (max-width: 992px) {
        background: url('@/assets/img/bubble-orange.png');
        background-size: contain;
        background-repeat: no-repeat;
        width: 93vw;
        font-size: 34px;
        margin-left: 2%;
        padding-right: 2%;
        font-size: 34px;
        margin-bottom: 95px;
      }
      .feedback-chart {
        display: flex;
        align-items: center;
        width: 100%;
        justify-content: flex-end;
        column-gap: 10px;
      }
      &__score-progress {
        min-width: 130px;
        min-height: 130px;
        @media (max-width: 992px) {
          min-width: 120px;
        }
      }
      &--incorrect{
        background: url('@/assets/img/bubble-red.png');
        background-size: contain;
        background-repeat: no-repeat;
        min-height: 200px;
        @media (max-width: 992px) {
          background-size: 98% 100%;
          background-repeat: no-repeat;
        }

      }
      &--almost {
        background: url('@/assets/img/bubble-orange.png');
        background-size: contain;
        background-repeat: no-repeat;
        min-height: 200px;
        @media (max-width: 992px) {
          background-size: 98% 100%;
          background-repeat: no-repeat;
        }
      }
      &--correct {
        background: url('@/assets/img/bubble-green.png');
        background-size: contain;
        background-repeat: no-repeat;
        min-height: 200px;
        @media (max-width: 992px) {
          background-size: 98% 100%;
          background-repeat: no-repeat;
        }
      }
      &__result-title {
        font-size: 24px;
        font-style: normal;
        font-weight: 600;
        line-height: 36px;
        letter-spacing: 0.5px;

        &--incorrect{
          color: #fe0000;
        }
        &--almost{
          color: #FF9400;
        }
        &--correct {
          color: #27AE60
;
        }
      }
      &__result-text {
        font-size: 16px;
        font-style: normal;
        font-weight: 400;
        line-height: 28px;
        letter-spacing: 0.5px;
        color: #010101;
        @media (max-width: 992px) {
          font-size: 12px;
        }
      }
      &__result-percent {
        font-size: 16px;
        font-style: normal;
        font-weight: 700;
        line-height: 28px;
        letter-spacing: 0.5px;
        text-align: left;
        @media (max-width: 992px) {
          font-size: 12px;
        }
      }
      // .powered {
      //   position: absolute;
      //   bottom: 56px;
      //   right: 20px;
      //   @media (max-width: 992px) {
      //     bottom: 38px;
      //     // right: 8vw;
      //   }
      // }
  }
  .feedback-popup {
    position: absolute;
    width: 370px;
    height: auto;
    // overflow-x: hidden;
    z-index: 9;
    background: #FFFFFF;
    box-shadow: 0px 0px 20px rgba(0, 0, 0, 0.2);
    border-radius: 12px;
    display: flex;
    flex-direction: column;
    padding: 0 25px;
    @media (max-width: 992px) {
      width: 90vw;
      left: calc(40vw - (min(357px,90vw) / 2));
      max-width: 357px;
    }
    @media (max-width: 768px) {
      width: 90vw;
      left: calc(39.5vw - (min(357px,90vw) / 2));
      max-width: 357px;
    }
    &__close {
      position: absolute;
      font-weight: 700;
      color: #b3b3b3;
      right: 7px;
      font-size: 0.7rem;
      padding: 5px;
      cursor: pointer;
    }
    .progress-score {
      padding-top: 0.5rem;
      display: flex;
      justify-content: space-between;
      .comparision-sound {
        display: flex;
        align-items: center;
        button {
          margin-right: 10px;
        }
      }
    }
    .progress {
      height: 0.7rem;
      margin: 0px -26px 15px -26px;
      .progress__label {
        position: absolute;
        padding-top: 14px;
        text-align: center;
        font-size: 12px;
        font-weight: 700;
        top: 93px;
        width: 33px;
        height: 25px;
      }
    }
    .progress__correct {
      ::v-deep .progress-bar {
        border-radius: 1px 10px 10px 1px;
        background-color: #02c150;
      }
    }
    .progress__almost {
      ::v-deep .progress-bar {
        border-radius: 1px 10px 10px 1px;
        background-color: #ff9500;
      }
    }
    .progress__incorrect {
      ::v-deep .progress-bar {
        border-radius: 1px 10px 10px 1px;
        background-color: #fe0000;
      }
    }

    .feedback-container {
      margin: 12px -25px;
      .feedback-header {
        display: grid;
        grid-template-columns: 3.5fr 8.5fr;
        background: #EFEFF4;
        color: #322F65;
        font-size: 16px;
        &__ipa {
          padding: 10px 15px;
          border-right: 1px solid #E5E5EA;
        }
        &__feedback {
          padding: 10px 15px;
        }
      }
      .feedback-body {
        max-height: 280px;
        overflow-y: auto;
        .btn-listening {
          width: 31px;
          height: 31px;
        }
      }
      .feedback-row {
        display: grid;
        grid-template-columns: 3.5fr 8.5fr;
        &__ipa {
          padding: 10px 15px;
          border-right: 1px solid #E5E5EA;
          font-weight: 700;
          font-size: 18px;
          // display: flex;
          // justify-content: space-between;
        }
        &__feedback {
          padding: 10px 15px;
          text-align: left;
          .ipa-sound {
            display: flex;
          justify-content: space-between;
          }
          p {
            font-size: 14px;
          }
          .feedback--excellent {
            font-size: 16px;
            font-weight: 700;
            line-height: 22px;
            letter-spacing: 0px;
            color: #27AE60 !important;
          }
          .feedback--incorrect {
              color: red;
              font-weight: 700;
              font-size: 18px;
          }
          .feedback--almost {
              color: #FF9400;
              font-weight: 700;
              font-size: 18px;
          }
        }
      }
    }
    /* width */
    ::-webkit-scrollbar {
      width: 3px;
    }

    /* Track */
    ::-webkit-scrollbar-track {
      background: #f1f1f1;
    }

    /* Handle */
    ::-webkit-scrollbar-thumb {
      background: #888;
    }

    /* Handle on hover */
    ::-webkit-scrollbar-thumb:hover {
      background: #555;
    }
  }
}
</style>
