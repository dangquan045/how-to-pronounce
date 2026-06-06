<template>
  <div>
    <div class="coloring mt-3 mb-3" :class="{'hoverable':hoverable }" :style="fontSize" @click="$emit('click')" v-html="html" />
    <slot />
  </div>
</template>

<script>
export default {
  props: {
    pronounceData: {
      type: Object,
      default: () => {}
    },
    size: {
      type: Number,
      default: 34
    },
    hoverable: {
      type: Boolean,
      default: true
    }
  },
  data () {
    return {
      html: ''
    }
  },
  computed: {
    fontSize () {
      return [
        { fontSize: `${this.size}px` }
      ]
    }
  },
  created () {
    const scoreNomalTag = '<span class="m-0 score-normal">'
    const scoreAlmostTag = '<span class="m-0 score-almost">'
    const scoreErrorTag = '<span class="m-0 score-error">'
    const endTag = '</span>'
    if (this.pronounceData.phonemes.length) {
      this.pronounceData.phonemes.forEach((phoneme) => {
        if (phoneme.nativeness_score_user < 0.4) {
          this.html += scoreErrorTag + phoneme.text.toLowerCase() + endTag
        } else if (phoneme.nativeness_score_user < 0.8) {
          this.html += scoreAlmostTag + phoneme.text.toLowerCase() + endTag
        } else {
          this.html += scoreNomalTag + phoneme.text.toLowerCase() + endTag
        }
      })
    }
  }
}
</script>

<style lang="scss">

.hoverable {
    &:hover {
      cursor: pointer;
    }
  }
.coloring {
  span {
      display: inline-block!important;
      font-style: normal;
      font-weight: 700;
      // font-size: 30px;
      // line-height: 60px;
      text-align: center;
  }

  .score-error {
      color: red;
    }
  .score-almost {
      color: #FF9400;
    }
  .score-normal {
      color: #05c150;
    }
}

.feedback-popup {
    position: absolute;
    width: 450px;
    height: 500px;
    background-color: #f0f0f0;
    z-index: 9;
    background: #FFFFFF;
    box-shadow: 0px 0px 20px rgba(0, 0, 0, 0.2);
    border-radius: 12px;
    display: flex;
  }
</style>
