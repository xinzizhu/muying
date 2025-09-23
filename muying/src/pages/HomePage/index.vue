<template>
  <div class="home">
    <router-view></router-view>
  </div>
</template>


<script>
export default {
  name: 'HomePage',
  data() {
    return {
      msg: '',
    }
  },
}
</script>

<style>
#app {
  font-family: 'Songti SC';
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  /* text-align: center; */
  color: #2c3e50;
  margin-top: 0px;
}
.home{
  width: 100%;
  height: 92vh;
}
</style>
