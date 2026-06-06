<template>
  <div class="elsa-modal" @click="$emit('close-modal')">
    <div class="elsa-modal__body">
      <img
        class="elsa-modal__close"
        :src="closeIcon"
        alt=""
        @click="$emit('close-modal')"
      >
      <div class="elsa-modal__content">
        <img
          class="elsa-modal__content-image"
          :src="modalImage"
          alt=""
        >
        <p v-if="score" class="elsa-modal__content-score">
          Your score {{ score }}%
        </p>
        <p v-else class="elsa-modal__content-score">
          Hey...
        </p>
        <h6 v-if="!ctaPosition" class="elsa-modal__content-heading">
          {{ scoreTitle }}
        </h6>
        <p v-if="!ctaPosition" class="elsa-modal__content-score-text">
          {{ scoreText }}
        </p>
        <p
          v-if="!platform.includes('Android') && !platform.includes('iPhone')"
          class="elsa-modal__content-qr-text"
        >
          Scan the QR code to download the ELSA app
        </p>
        <img
          v-if="platform.includes('Android')"
          class="elsa-modal__content-googleplay"
          :src="googlePlay"
          alt=""
          @click="oneLink"
        >
        <img
          v-else-if="platform.includes('iPhone')"
          class="elsa-modal__content-appstore"
          :src="appStore"
          alt=""
          @click="oneLink"
        >
        <img
          v-else
          class="elsa-modal__content-qr"
          :src="QR"
          alt=""
        >
        <div v-if="!ctaPosition" class="elsa-modal__content-buttons">
          <button
            @click="$emit('not-intrested')"
          >
            Maybe later.
          </button>
          <button
            @click="$emit('already-have-app')"
          >
            I already have ELSA!
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import closeIcon from '@/assets/img/modal-close.svg'
import modalImage from '@/assets/img/modal-image.svg'
import ratingQR from '@/assets/img/desktop-How-to-pronounce-rating-download-CTA.png'
import footerQR from '@/assets/img/desktop-How-to-pronounce-footer-download-CTA.png'
import htpQR from '@/assets/img/HTP-PopUp_lrqbow4h_qr_code.png'
import topMenuNavQR from '@/assets/img/desktop-Elsa-global-how-to-pronounce-top-menu-download-CTA.png'
import floatingMenuQR from '@/assets/img/desktop-Elsa-global-how-to-pronounce-bottom-floating-menu-download-CTA.png'
import appStore from '@/assets/img/Appstore.png'
import googlePlay from '@/assets/img/GooglePlay.png'
export default {
  props: {
    score: {
      type: Number,
      default: 0
    },
    ctaPosition: {
      type: String,
      default: null
    }
  },
  data () {
    return {
      closeIcon,
      modalImage,
      htpQR,
      topMenuNavQR,
      floatingMenuQR,
      ratingQR,
      footerQR,
      appStore,
      googlePlay,
      platform: 'pc',
      scoreTitle: '',
      scoreText: '',
      QR: ''
    }
  },
  mounted () {
    this.platform = window.navigator.userAgent
    if (this.score < 50) {
      this.scoreTitle = 'Good job!'
      this.scoreText = 'Now that you’ve tested our powerful AI, download the ELSA app to continue improving your English pronunciation.'
    } else if (this.score < 80) {
      this.scoreTitle = 'Amazing!'
      this.scoreText = 'Now that you’ve tested our powerful AI, download the ELSA app to continue improving your English pronunciation.'
    } else if (this.score < 94) {
      this.scoreTitle = 'Wow!'
      this.scoreText = 'You almost sound like a native English speaker! Why don’t you download the ELSA app to improve your score? With the help of our powerful AI, we think you could get 100%!'
    } else {
      this.scoreTitle = 'Perfect score!'
      this.scoreText = 'But having good pronunciation is just the start. Download the ELSA app to practice other essential skills like word stress, intonation, listening, and fluency.'
    }
    if (this.ctaPosition === 'top') {
      this.QR = this.topMenuNavQR
    } else if (this.ctaPosition === 'bottom') {
      this.QR = this.floatingMenuQR
    } else if (this.ctaPosition === 'footer') {
      this.QR = this.footerQR
    } else if (this.ctaPosition === 'rating') {
      this.QR = this.ratingQR
    } else {
      this.QR = this.htpQR
    }
  },
  methods: {
    oneLink () {
      window.open('https://elsaspeak.onelink.me/rEuf/lrqbow4h')
    }
  }
}
</script>

<style lang="scss" scoped>

.elsa-modal {
  position: fixed;
  overflow-x: scroll;
  top: 0;
  bottom: 0;
  left: 0;
  right: 0;
  display: flex;
  justify-content: center;
  background-color: #000000da;
  z-index: 100;

    &__body {
        text-align: center;
        background-image: url('@/assets/img/modal-bg.svg');
        height: max-content;
        padding-bottom: 32px;
        max-width: 1068px;
        width: 100%;
        margin: 5% 5%;
        border-radius: 20px;
        z-index: 3;
        background-size: cover;
        @media (max-width: 768px) {
            max-width: 343px;
            background-image: url('@/assets/img/modal-bg-mobile.svg');
        }
    }
    &__close {
        cursor: pointer;
        display: flex;
        justify-content: right;
        margin: 20px 20px 0 0;
        float: right;
        width:100%;
        max-height: 32px;
        max-width: 32px;
        @media (max-width: 768px) {
            max-height: 24px;
            max-width: 24px;
        }
    }
    &__content {
        display: flex;
        flex-direction: column;
        flex-wrap: nowrap;
        align-items: center;
        justify-content: center;
        width: 100%;
        margin-top: 5%;
        @media (max-width: 768px) {
            height: 90%;
            margin-top: 0;
        }
        &-image {
            width: 100%;
            max-width: 628px;
            height: 258px;
            @media (max-width: 768px) {
                margin-top: 80px;
                margin-bottom: 16px;
                height: 135px;
            }
        }
        &-qr {
            width: 100%;
            max-width: 134px;
            margin-bottom: 16px;
        }
        &-googleplay, &-appstore {
            width: 100%;
            max-width: 128px;
            height: 40px;
            margin-bottom: 12%;
        }
        &-score {
            color: #FFFFFF;
            font-size: 20px !important;
            font-weight: 600;
            position: relative;
            bottom: 177px;
            @media (max-width: 768px) {
                width: 100%;
                padding: 0 12px;
                bottom: 110px;
                font-size: 12px !important;
            }
        }
        &-heading {
            background: linear-gradient(195.71deg, #FFB33A -19.33%, #FF576A 87.05%);
            background-clip: text;
            -webkit-text-fill-color: transparent;
            font-size: 46px !important;
            font-weight: 700 !important;
            @media (max-width: 768px) {
                font-size: 24px !important;
                padding: 0 40px;
            }
        }
        &-score-text {
            color: #121131;
            font-size: 28px !important;
            width: 628px;
            @media (max-width: 768px) {
                width: 100%;
                padding: 0 12px;
                font-size: 14px !important;
            }
        }
        &-qr-text {
            color: #478DFF;
            font-size: 18px !important;
            font-weight: 500 !important;
        }
        &-buttons {
            margin-top: auto;
            button {
                border: 1px solid #EEECEC;
                box-shadow: 0px 8px 16px rgba(0, 0, 0, 0.06);
                width: 260px;
                height: 48px;
                font-size: 14px;
                border-radius: 12px;
                letter-spacing: -0.25px;
                color: #8181A5;
                background: #FFFFFF;
                @media (max-width: 768px) {
                    font-size: 12px;
                    width: 145px;
                    height: 36px;
                }
            }
        }
    }
}
</style>
