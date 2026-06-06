<template>
  <div class="elsa-card elsa-card-3">
    <div class="elsa-card__header">
      <h5>
        Step 3
        <div class="elsa-card__title pt-1">
          Explore how others say it
        </div>
        <p class="elsa-card__subtitle mb-0">
          with <a target="_blank" :href="'https://youglish.com/pronounce/' + word + '/english'">YouGlish.com</a>
        </p>
      </h5>
    </div>
    <ElsaCardsWidget v-if="videoShow" :word="word" />
  </div>
</template>
<script>
export default {
  props: {
    word: {
      type: String,
      default: 'confidence'
    },
    videoShow: {
      type: Boolean,
      default: false
    }
  }
}
</script>
