<template>
  <div>
    <Header
      @click-CTA="clickCTA"
    />
    <div class="content">
      <div class="color-circle-1" />
      <div class="color-circle-2" />
      <div class="color-circle-3" />
      <div class="color-circle-4" />
      <div class="color-circle-5" />
      <div class="elsa-container">
        <SearchBox v-model="searchWord" />
        <div class="row-cards row-cards--1">
          <LazyElsaCardWordList />
          <ElsaCardWord :word="word" />
          <ElsaCardPractice :word="word" />
        </div>
        <div class="row-cards">
          <ElsaCardVideo :word="word" :video-show="videoShow" />
        </div>
      </div>
      <ProAccessBanner />
      <Testimonial />
      <SeenAs />
      <Achievements
        @click-CTA="clickCTA"
      />
      <SuccessModal
        v-if="checkResult || ctaPosition"
        v-show="showModal"
        :score="score"
        :cta-position="ctaPosition"
        @close-modal="closeModal"
        @not-intrested="modalShow = false"
        @already-have-app="removePopup"
      />
      <FloatingMenu
        @click-CTA="clickCTA"
      />
    </div>
    <Footer
      @click-CTA="clickCTA"
    />
  </div>
</template>

<script>
import { mapGetters } from 'vuex'
export default {
  asyncData ({ route, params }) {
    let word = 'confidence'
    if (params.word) {
      word = params.word
    }
    if (route.query.word) {
      word = route.query.word
    }
    return { word }
  },
  data () {
    return {
      searchWord: '',
      videoShow: false,
      showModal: false,
      score: 0,
      modalShow: true,
      haveApp: 0,
      ctaPosition: null
    }
  },
  head () {
    return {
      title: 'How to Pronounce ' + this.word.toUpperCase() + ' in American English | ELSA Speak',
      meta: [
        {
          hid: 'description',
          name: 'description',
          content:
            'Practice pronunciation of the word ' + this.word + ' with ELSA advanced technology and say ' + this.word + ' like Americans.'
        }
      ],
      link: [
        {
          hid: 'canonical',
          rel: 'canonical',
          href: 'https://elsaspeak.com/en/learn-english/how-to-pronounce/' + this.word
        }
      ]
    }
  },
  computed: {
    ...mapGetters(['getPronounceData']),
    checkResult () {
      if (this.getPronounceData !== null && this.modalShow === true && !this.haveApp) {
        this.viewPopup()
        return true
      } else {
        return false
      }
    }
  },
  mounted () {
    window.addEventListener('scroll', () => {
      this.videoShow = true
      this.haveApp = window.localStorage?.getItem('haveApp')
    })
  },
  methods: {
    removePopup () {
      window.localStorage.setItem('haveApp', 1)
      this.haveApp = window.localStorage?.getItem('haveApp')
    },
    viewPopup () {
      this.showModal = true
      this.score = this.getPronounceData?.nativeness_score_percentage_user
    },
    clickCTA (ctaPosition) {
      this.$gtm.pushEvent({
        event: 'HTP Event',
        event_category: 'Click',
        label: `Click Download at ${ctaPosition}`
      })
      const width = window.innerWidth || document.documentElement.clientWidth || document.body.clientWidth
      if (width >= 840) {
        this.showModal = true
        this.ctaPosition = ctaPosition
      }
    },
    closeModal () {
      this.ctaPosition = null
      this.showModal = false
    }
  }
}
</script>

<style lang="scss" scoped>
  .elsa-container {
    width: 1120px;
    max-width: 100%;
  }
  .content {
    width: 100%;
    // min-height: 2000px;
    display: flex;
    overflow-x: hidden;
    position: relative;
    flex-direction: column;
    align-items: center;
    background-color: rgb(236 244 255);
    .row-cards {
      display: flex;
      margin-top: 28px;
      align-items: stretch;
      width: 100%;
      @media (max-width: 992px) {
        flex-direction: column;
        align-items: center;
      }
      &:last-child {
        margin-bottom: 28px;
        @media (max-width: 992px) {
          margin-top: 0px;
        }
      }
      &:first-child {
        z-index: 99;
      }
    }
  }
  .color-circle-1 {
    position: absolute;
    width: 516px;
    height: 494.49px;
    left: 1077.34px;
    top: 1288.32px;
    border-radius: 100%;
    background: linear-gradient(180deg, #FFF35C -54.1%, #EF7B32 100%);
    mix-blend-mode: multiply;
    opacity: 0.25;
  }
  .color-circle-2 {
    position: absolute;
    width: 122.57px;
    height: 115.61px;
    left: 1195.09px;
    top: 1154.04px;
    border-radius: 100%;
    background: linear-gradient(
0deg
, #FF1EC0 -43.11%, #FFB443 153.97%);
    filter: blur(23.2px);
    opacity: 0.2;

  }
  .color-circle-3 {
    position: absolute;
    width: 458.27px;
    height: 424.52px;
    left: -150.05px;
    top: 284.6px;
    border-radius: 100%;
    /* mix-blend-mode: color; */
    background: linear-gradient(0deg, #FC2AC2 -43.11%, #FFB84E 153.97%);
    opacity: 0.2;
    filter: blur(23.2px);
  }
  .color-circle-4 {
    position: absolute;
    width: 402.72px;
    height: 373.06px;
    left: 641.41px;
    top: 900.74px;
    background: #2EC5CE;
    border-radius: 100%;
    opacity: 0.2;
    filter: blur(23.2px);
  }

  .color-circle-5 {
    position: absolute;
    width: 229.59px;
    height: 220.02px;
    left: 43.24px;
    top: 1551.96px;
    background: linear-gradient(0deg, #FC2AC2 -43.11%, #FFB84E 153.97%);
    mix-blend-mode: multiply;
    border-radius: 100%;
    opacity: 0.25;
   }
</style>
