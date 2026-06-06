<template>
  <div id="elsa">
    <Nuxt />
    <SocialFooterBar />
  </div>
</template>
<script>
export default {
  head () {
    return {
      ...this.$nuxtI18nHead(),
      script: [
        {
          src: '//fw-cdn.com/12648360/5024532.js',
          async: true,
          chat: 'true'
        }
      ]
    }
  }
}
</script>
<style lang="scss" scoped>
  #elsa {
    width: 100%;
    min-height: 100vh;
    display: flex;
    flex-direction: column;
    background-color: #F2F7FFB2;
    overflow: hidden;
    margin-bottom: 96px;
    @media screen and (max-width: 840px) {
      margin-bottom: 0 !important;
    }
  }
</style>
