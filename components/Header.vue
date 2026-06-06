<template>
  <div id="hearder">
    <TopBar
      @click-CTA="$emit('click-CTA', 'top')"
    />
    <HeroSection />
  </div>
</template>
