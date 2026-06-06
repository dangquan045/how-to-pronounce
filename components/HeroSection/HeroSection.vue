<template>
  <div class="hero-section">
    <div class="hero-section__left">
      <h1>How to pronounce "{{ word }}" in American English</h1>
      <h3 class="description desktop-768">
        Practice the pronunciation of any English word using ELSA’s advanced technology.
      </h3>
    </div>
    <div class="hero-section__right">
      <div class="hero-section__stickers desktop-768" />
      <img :src="require('@/assets/img/hero-sticker-group-m.svg')" width="80%" class="mobile-768 mobile-sticker">
    </div>
    <div class="description-container">
      <h3 class="description mobile-768">
        Practice the pronunciation of any English word using ELSA’s advanced technology.
      </h3>
    </div>
  </div>
</template>

<script>
import { mapGetters } from 'vuex'
export default {
  computed: {
    ...mapGetters(['getWordData']),
    word () {
      return this.getWordData?.sentence || 'confidence'
    }
  }
}
</script>

<style lang="scss" scoped>
  .hero-section {
    background: url("@/assets/img/hero-background.svg");
    color: $color-white;
    height: calc(441px);
    display: flex;
    justify-content: center;
    background-size: cover;
    background-repeat: no-repeat;
    padding: 0 10rem;
    @media (max-width: 1300px) {
      padding: 0 8rem;
    }
    @media (max-width: 1200px) {
      padding: 0 5rem;
    }
    @media (max-width: 1100px) {
      padding: 0 2rem;
    }
    @media (max-width: 992px) {
      padding: 0 1rem;
    }
    @media (max-width: 768px) {
      background: url("@/assets/img/hero-background-mobile.svg");
      background-size: cover;
      background-repeat: no-repeat;
      height: 138.666vw;
      flex-direction: column;
      justify-content: flex-start;
      padding-top: 70px;
      align-items: center;
    }
    @media (max-width: 480px) {
      padding-left: 0;
      padding-right: 0;
    }
    .mobile-768 {
      display: none;
      @media (max-width: 768px) {
        display: block;
      }
    }
    .desktop-768 {
      display: block;
      @media (max-width: 768px) {
        display: none;
      }
    }
    h1 {
      font-size: 48px;
      font-weight: 600;
      margin-top: 34px;
      @media (max-width: 992px) {
        font-size: 42px;
      }
      @media (max-width: 768px) {
        font-size: 9.6vw;
      }
    }
    h3 {
      font-size: 30px;
      font-weight: 500;
      margin-top: 4px;
    }

    &__left {
      width: 50%;
      display: flex;
      flex-direction: column;
      justify-content: center;
      @media (max-width: 768px) {
        width: 100vw;
        align-items: center;

      }
    }
    &__right {
      width: 50%;

      @media (max-width: 768px) {
          width: 100vw;
          display: flex;
          justify-content: center;
          padding: 4vw 0;
      }

    }
    &__stickers {
        position: absolute;
        width: 44vw;
        height: 294px;
        top: 119px;
        background: url("@/assets/img/hero-sticker-group.svg");
        background-size: contain;
        background-repeat: no-repeat;
      }
    .description {
      padding-bottom: 1rem;;
      @media (max-width: 992px) {
        font-size: 22px;
      }
      @media (max-width: 768px) {
        font-size: 21px;
        text-align: center;
        font-weight: 400;
      }
    }
    .description-container {
      flex-grow: 1;
      display: flex;
      flex-direction: column;
      justify-content: flex-end;
    }
  }
</style>
