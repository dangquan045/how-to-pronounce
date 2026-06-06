<template>
  <div class="achievements">
    <h1 class="title desktop">
      Join millions of users speaking English <br> more confidently with ELSA
    </h1>
    <h1 class="title mobile">
      Join millions of users <br> speaking English more <br> confidently with ELSA
    </h1>
    <div class="cards">
      <div class="card card__1">4.8 Stars</div>
      <div class="card card__2">760K+ Ratings</div>
      <div class="card card__3">50M+ Downloads</div>
    </div>
    <div class="downloads row d-inline-block pt-5">
      <a id="download-ios-body" data-name="Download iOs" href="https://elsaspeak.onelink.me/A06P/r6x1ok1f" class="ml-3 app-download-CTA" target="_blank" 
      @click="$emit('click-CTA', 'rating')">
        <img :src="appstore" class="appstore lazy">
      </a>
      <a id="download-android-body" data-name="Download Android" href="https://elsaspeak.onelink.me/l4WW/husjygu6" class="ml-3 app-download-CTA" target="_blank"
      @click="$emit('click-CTA', 'rating')">
        <img :src="googleplay" class="googleplay lazy">
      </a>
    </div>
  </div>
</template>

<script>
import appstore from '@/assets/img/Appstore.png'
import googleplay from '@/assets/img/GooglePlay.png'
export default {
  data () {
    return {
      appstore,
      googleplay
    }
  },
  mounted () {
    const width = window.innerWidth || document.documentElement.clientWidth || document.body.clientWidth
    const AppDownloadCTA = document.querySelectorAll('.app-download-CTA')
    if (width >= 840) {
      for (let i = 0; i < AppDownloadCTA.length; i++) {
        AppDownloadCTA[i].removeAttribute('href')
      }
    }
  }
}
</script>

<style lang="scss" scoped>
 .achievements {
   width: 100vw;
   text-align: center;
   padding: 64px 0px;
   @media (max-width: 480px) {
     .downloads {
      img {
        width: 40vw;
      }
    }
   }

   .title {
      font-weight: 600;
      margin-bottom: 2.5rem;
      br {
        display: none;
        @media (max-width: 1200px) {
          display: block;
        }
      }
      @media (max-width: 992px) {
        margin-bottom: 0.5rem;
      }
      @media (max-width: 480px) {
        line-height: 40px;
        font-weight: 600;
        font-size: 30px;
      }
   }
   .cards {
      display: flex;
      flex-direction: row;
      justify-content: center;
      @media (max-width: 992px) {
        flex-direction: column;
        align-items: center;
      }
   }

   .card {
     width: 326px;
     height: 176px;
     border: none;
     margin-right: 32px;
     display: flex;
     justify-content: center;
     align-items: center;
     color: white;
     font-weight: bold;
     font-size: 24px;
     &__1 {
       background: url('assets/img/achievement1.svg');
       @media (max-width: 992px) {
        background: url('assets/img/achievement1-mobile.svg')
       }
     }
     &__2 {
       background: url('assets/img/achievement2.svg');
       @media (max-width: 992px) {
        background: url('assets/img/achievement2-mobile.svg')
       }
     }
     &__3 {
       background: url('assets/img/achievement3.svg');
       @media (max-width: 992px) {
        background: url('assets/img/achievement3-mobile.svg')
       }
     }
    @media (max-width: 1200px) {
      width: 300px;
      height: 170px;
      background-size: contain;
      background-repeat: no-repeat
    }
    @media (max-width: 992px) {
      width: 85vw;
      height: 36vw;
      background-size: cover;
      background-repeat: no-repeat;
      margin-right: 0px;
      margin-top: 15px;
    }
    @media (max-width: 496px) {
      width: 85vw;
      height: 36vw;
      background-size: cover;
      background-repeat: no-repeat;
      margin-right: 0px;
      margin-top: 15px;
    }
   }
 }
</style>
