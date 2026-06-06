<template>
  <section class="seen-as text-center">
    <h1 class="seen">
      As seen in
    </h1>
    <div class="logos">
      <div class="image-container">
        <img class="lazy" width="136" :src="require(`@/assets/img/as-seen-1.png`)">
      </div>
      <div class="image-container">
        <img class="lazy" width="61" :src="require(`@/assets/img/as-seen-2.png`)">
      </div>
      <div class="image-container">
        <img class="lazy" width="102" :src="require(`@/assets/img/as-seen-3.png`)">
      </div>
      <div class="image-container">
        <img class="lazy" width="155" :src="require(`@/assets/img/as-seen-4.png`)">
      </div>
      <div class="image-container">
        <img class="lazy" width="136" :src="require(`@/assets/img/as-seen-5.png`)">
      </div>
      <div class="image-container">
        <img class="lazy" width="155" :src="require(`@/assets/img/as-seen-6.png`)">
      </div>
    </div>
  </section>
</template>

<script>
import brands from '@/assets/img/brands.png'
import brandsMobile from '@/assets/img/brands-m.png'
export default {
  data () {
    return {
      brands,
      brandsMobile
    }
  }
}
</script>

<style lang="scss" scoped>
.seen-as {
    height: 270px;
    width: 100vw;
    padding-top: 64px;
    background-color: #ffffff;
    @media (max-width: 992px) {
        height: auto;
        padding-top: 24px;

    }
}
.seen {
    line-height: 3.75rem;
    font-weight: 600;
    font-size: 2.5rem;
    margin-bottom: 2.5rem;
    @media (max-width: 992px) {
      font-size: 30px;
      line-height: 40px;
    }
}
.logos {
  display: flex;
  flex-direction: row;
  flex-wrap: wrap;
  align-items: center;
  @media (min-width: 993px) {
    justify-content: center;
    flex-wrap: nowrap;
  }

}
.image-container {
  width: 50%;
  height: 70px;
  @media (min-width: 992px) {
    margin: 0 20px;
    flex-grow: 0;
    width: 150px;
  }
}
</style>
