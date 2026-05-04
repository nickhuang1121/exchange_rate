<template>
  <WelcomePage></WelcomePage>
</template>

<script>
import WelcomePage from './components/WelcomePage.vue';

export default {
  name: 'App',
  data: function () {
    return {
    }
  },
  components: {
    WelcomePage,
  },
  methods: {

  },
  mounted() {
    this.$store.dispatch('loadFirebaseNewLastOne');
    this.$store.dispatch('loadFirebaseAllRate');
    
  }
}
</script>

<style >
body {
  min-width: 320px;
  background: #f3f7f8;
}

#app {
  margin: 0 auto;
  padding: 0px;
  display: block;
  width: 100%;
  max-width: 1280px;
  min-height: 100vh;
  background: #fff;
}

@media (min-width: 1024px) {
  body {
    background: #eaf4f5;
  }

  #app {
    box-shadow: 0 24px 70px rgba(0, 70, 78, 0.12);
  }
}
</style>
