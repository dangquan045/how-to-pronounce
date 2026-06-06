<template>
  <div class="elsa-card__body">
    <div class="word-container">
      <div class="word-bubble part-1">
        {{ word }}
      </div>
      <img
        class="earth-face"
        :src="require('@/assets/img/earth.svg')"
      >
    </div>
    <ButtonBase
    :disabled="!isRecording && loading"
    :id="!isRecording?'btn-practice':null"
    data-name="Say the word"
    @click="!isRecording ? startRecording() : stopRecording()"
    >
      <div v-if="!isRecording & !loading" class="elsa-card__button-text">
        <div class="microphone-icon" /> Tap then say the word
      </div>
      <div v-if="isRecording && !loading" class="elsa-card__button-text">
        <div class="microphone-recording-icon" /> Tap here to stop recording
      </div>
      <div v-if="!isRecording && loading" class="elsa-card__button-text">
        <img width="36" :src="loadingImg">
      </div>
    </ButtonBase>
  </div>
</template>

<script>
import { mapGetters, mapActions } from 'vuex'
import FormData from 'form-data'
import loadingImg from '@/assets/icons/loading.svg'
export default {
  props: {
    word: {
      type: String,
      default: 'confidence'
    }
  },
  data () {
    return {
      loadingImg,
      audioContext: null,
      recorder: null,
      stream: null,
      base64Audio: '',
      isRecording: false,
      loading: false
    }
  },
  computed: {
    ...mapGetters(['getCanDoExcercise', 'getPronounceData'])
  },
  watch: {
    isRecording (val) {
      // max 10s for recording
      const vm = this
      if (val) {
        setTimeout(() => {
          if (vm.isRecording === true) {
            vm.stopRecording()
          }
        },
        10000)
      }
    }
  },
  async mounted () {
    try {
      await this.$recaptcha.init()
    } catch (e) {
      alert('Google Recaptcha error. Please reload the page and try again.')
    }
  },
  methods: {
    ...mapActions(['setPronounceData', 'setPronounceVoice']),
    async sendData () {
      try {
        let token = ''
        try {
          token = await this.$recaptcha.execute('sendaudio')
        } catch (error) {
          alert('Google Recaptcha error. Please reload the page and try again.')
        }
        const regex = /^data:audio\/wav;base64,(.*?$)/
        const formData = new FormData()
        formData.append('sentence', this.word)
        formData.append('packet_file', regex.exec(this.base64Audio)[1])
        formData.append('return_feedback_hints', true)
        formData.append('g-recaptcha-response', token)
        formData.append('g-recaptcha-version', 3)
        this.$axios.setHeader('Content-Type', 'multipart/form-data')
        this.$axios.post(this.$config.apiProxyPronounce, formData)
          .then((response) => {
            const pronounceData = response?.data
            if (pronounceData.phonemes !== undefined) {
              this.loading = false
              this.setPronounceData(pronounceData)
            }
          })
          .catch((error) => {
            this.$sentry.captureException('Speech server API: ', error)
            if (error.data) {
              alert(error.data.msg)
            } else {
              alert('Google Recaptcha error. Please reload the page and try again.')
            }
          })
        // send token to server alongside your form data
      } catch (error) {
        this.$sentry.captureException('Speech: ', error)
      }
    },
    startRecording () {
      this.$gtm.pushEvent({
            event: 'HTP Event',
            event_category: 'Click',
            label: 'Say the word'
          })
      try {
        window.AudioContext = window.AudioContext || window.webkitAudioContext
        navigator.getUserMedia = navigator.getUserMedia || navigator.webkitGetUserMedia
        window.URL = window.URL || window.webkitURL
        const constraints = { audio: true, video: false }
        const vm = this
        navigator.mediaDevices
          .getUserMedia(constraints)
          .then(function (stream) {
            vm.audioContext = new AudioContext()
            vm.stream = stream
            const input = vm.audioContext.createMediaStreamSource(stream)
            vm.recorder = new window.Recorder(input, { numChannels: 1 })
            const startAudio = new Audio(vm.$config.startAudio)
            startAudio.play()
            setTimeout(() => {
              vm.recorder.record()
              vm.isRecording = true
            }, 500)
          })
      } catch {
        alert(
          'Microphone not supported. Make sure you are using a browser that allows microphone recording. (Safari for iPhone/IPad, Chrome/Firefox for Android)'
        )
      }
    },
    stopRecording () {
      this.$gtm.pushEvent({
        event: 'HTP Event',
        event_category: 'Click',
        label: 'Stop Recording'
      })
      this.isRecording = false
      this.loading = true
      const stopAudio = new Audio(this.$config.stopAudio)
      stopAudio.play()
      this.recorder && this.recorder.stop()
      this.stream && this.stream.getAudioTracks()[0].stop()
      this.createBase64Data()
    },
    createBase64Data () {
      const vm = this
      vm.recorder && vm.recorder.exportWAV((blob) => {
        const reader = new FileReader()
        reader.readAsDataURL(blob)
        reader.onload = function () {
          vm.base64Audio = reader.result
          vm.setPronounceVoice(vm.base64Audio)
          vm.sendData()
        }
        this.recorder.clear()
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
    height: calc( 100% - (79px) );
    min-height: 400px;
    flex-direction: column;
    justify-content: space-between;
    @media (max-width: 992px) {
      height: 400px;
    }
    .word-container {
      text-align: center;
      height: 100%;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      width: 100%;
      .earth-face {
        width: 105px;
      }
    }
    .word-bubble {
      width: 449px;
      height: 177px;
      background: url('@/assets/img/bubble.svg');
      font-size: 34px;
      font-weight: 600;
      line-height: 24px;
      letter-spacing: 0px;
      text-align: left;
      color: #33B6FF;
      display: flex;
      justify-content: center;
      align-items: center;
      padding-bottom: 38px;
      background-size: cover;
      background-repeat: no-repeat;
      @media (max-width: 992px) {
        width: 93vw;
        height: 150px;
        font-size: 34px;
        background-size: 98% 100%;
        margin-left: 2%;
        padding-right: 2%;
        font-size: 34px;

      }
    }
    button {
      max-width: 361px;
    }
  }

  &__button-text {
    display: flex;
    flex-direction: row;
    align-items: center;
  }
  .microphone-icon {
    width: 35px;
    height: 31px;
    background: url('@/assets/icons/microphone.svg');
    margin-right: 8px;
  }
  .microphone-recording-icon {
    width: 35px;
    height: 31px;
    animation: microRecording 2s infinite;
    margin-right: 8px;
  }

  @keyframes microRecording {
    0% {
       background: url('@/assets/icons/microphone.svg');
    }
    33% {
       background: url('@/assets/icons/microphone_recording_1.svg');
    }
    66% {
       background: url('@/assets/icons/microphone_recording_2.svg');
    }
    100% {
       background: url('@/assets/icons/microphone.svg');
    }
  }

}
</style>
