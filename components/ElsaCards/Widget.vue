<template>
  <div id="youglish-widget" class="elsa-card__body">
    <div class="loading" />
  </div>
</template>
<script>
export default {
  props: {
    word: {
      type: String,
      default: 'confidence'
    }
  },
  data () {
    return {
      views: 0,
      curTrack: 0,
      totalTracks: 0,
      widget: null,
      scriptLoadedChecker: 0,
      widgetShow: false
    }
  },
  watch: {
    word () {
      this.onYouglishAPIReady(this.word)
    },
    scriptLoadedChecker () {
      // Check every 500ms
      // eslint-disable-next-line no-undef
      if (typeof YG === 'undefined') {
        setTimeout(() => {
          this.scriptLoadedChecker++
        }, 100)
      } else {
        this.onYouglishAPIReady(this.word)
      }
    }
  },
  mounted () {
    const tag = document.createElement('script')
    tag.src = 'https://youglish.com/public/emb/widget.js'
    tag.async = true
    // eslint-disable-next-line nuxt/no-globals-in-created
    const firstScriptTag = document.getElementsByTagName('script')[0]
    firstScriptTag.parentNode.insertBefore(tag, firstScriptTag)
    this.scriptLoadedChecker++
  },
  methods: {
    onYouglishAPIReady (word) {
      // var widget;
      // eslint-disable-next-line no-undef
      this.widget = new YG.Widget('youglish-widget', {
        autoStart: 0,
        components: 216,
        captionSize: 24,
        captionColor: '#757575',
        events: {
          onFetchDone: this.onFetchDone,
          onVideoChange: this.onVideoChange,
          onCaptionConsumed: this.onCaptionConsumed,
          onPlayerStateChange: this.onPlayerStateChange
        }
      })
      // 4. process the query
      this.widget.fetch(word, 'english', 'us')
    },
    // 5. The API will call this method when the search is done
    onFetchDone (event) {
      if (event.totalResult !== 0) { this.totalTracks = event.totalResult }
    },
    onPlayerStateChange (event) {
      if (event.state === 1) {
        this.$gtm.pushEvent({
          event: 'HTP Event',
          event_category: 'Video',
          label: 'Video Start Playing'
        })
      }
    },
    // 6. The API will call this method when switching to a new video.
    onVideoChange (event) {
      this.curTrack = event.trackNumber
      this.views = 0
      this.$gtm.pushEvent({
        event: 'HTP Event',
        event_category: 'Video',
        label: 'Video Change'
      })
    },
    // 7. The API will call this method when a caption is consumed.
    onCaptionConsumed (event) {
      if (++this.views < 3) {
        this.widget.replay()
      } else if (this.curTrack < this.totalTracks) {
        this.widget.next()
        this.widget.play()
      }
    }
  }
}
</script>
<style lang="scss" scoped>
  .loading {
    width: 40px;
    height: 40px;
    left: 50%;
    top: 50%;
    position: absolute;
    background: url('@/assets/icons/loading.svg')
  }
</style>
