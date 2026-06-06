<template>
  <div class="floating-menu">
    Join millions of learners in 195 countries speaking better English with ELSA&nbsp;&nbsp;&nbsp;&nbsp;
    <div class="bottom-download-CTA" @click="$emit('click-CTA', 'bottom')">
      <img
        :src="require('@/assets/icons/download-cta-icon-white.svg')"
      >
      Download ELSA App
    </div>
  </div>
</template>
<script>
export default {
}
</script>
<style lang="scss" scoped>
.floating-menu {
    text-align: center;
    font-weight: 600;
    z-index: 99999;
    background-color: white;
    display: flex;
    justify-content: center;
    align-items: center;
    height: 96px;
    width: 100%;
    font-size: 20px;
    flex-direction: row;
    position: fixed;
    bottom: 0;
    box-shadow: 0px -11px 44px rgba(137, 137, 145, 0.24);
    z-index: 3;
    .bottom-download-CTA {
        color: white !important;
        background: linear-gradient(180deg, #29F4FF -46.11%, #5257FF 151.97%);
        border-radius: 100px;
        font-weight: 600;
        font-size: 18px;
        letter-spacing: -0.25px;
        height: 48px;
        width: 14em;
        padding: 6px 20px;
        margin-left: 2em;
        display: flex;
        align-items: center;
        justify-content: center;
        cursor: pointer;
        img {
            width: 16px;
            margin-right: 0.5em;
        }
    }
    @media screen and (max-width: 840px) {
        display: none;
    }
}
</style>
