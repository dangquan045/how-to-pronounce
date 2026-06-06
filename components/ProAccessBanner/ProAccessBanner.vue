<template>
  <div class="pro-access-banner">
    <p>Subscribe to <br> Pro Access</p>
    <ButtonBase
    @click="buttonClick"
    id="btn-learn-more-about-elsa-pro"
    data-name="Learn more about ELSA Pro">
      <div class="pro-access-banner__button-text">
        Learn More About ELSA Pro
      </div>
    </ButtonBase>
  </div>
</template>
<script>
import ProLogo from '@/assets/img/pro-bg.svg'
export default {
  data () {
    return {
      ProLogo
    }
  },
  methods: {
    buttonClick () {
      this.$gtm.pushEvent({
        event: 'HTP Event',
        event_category: 'Click',
        label: 'Learn More About ELSA Pro'
      })
      window.open('https://elsaspeak.com/en/product')
    }
  }
}
</script>
<style lang="scss" scoped>
.pro-access-banner {
    height: calc(100vw / 2.769);
    width: 100vw;
    background-image: url('@/assets/img/pro-bg.svg');
    background-repeat: no-repeat;
    background-size: cover;
    padding-top: 13vw;
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    margin-top: 64px;
    position: relative;
    @media (max-width: 992px) {
      background-image: url('@/assets/img/pro-bg-mobile.svg');
      background-repeat: no-repeat;
      background-size: cover;
      height: auto;
    }

    p {
      font-size: 4rem;
      font-style: normal;
      font-weight: 600;
      line-height: 90px;
      text-align: center;
      color: #ffffff;
      padding-top: 2rem;
      @media (max-width: 1300px) {
        font-size: 3rem;
      }

      @media (max-width: 1100px) {
        font-size: 2.5rem;
      }

      @media (max-width: 992px) {
        font-size: 10.666vw;
        line-height: 11.2vw;
        padding-top: 46.9vw;
        padding-bottom: 4.266vw;
      }
    }

    br {
        display: none;
        @media (max-width: 992px) {
          display: block;
        }
      }

    button {
      max-width: 361px;
      z-index: 2;
      @media (max-width: 992px) {
        max-width: 91.46666667vw;
        height: 18.6vw;
        margin-bottom: 2rem;
      }
    }

    &__button-text {
      font-size: 22px;
      @media (max-width: 992px) {
        font-size: 5.88vw;
      }
    }
}

</style>
