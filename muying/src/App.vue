<template>
  <div class="divall">
    <div class="divnav">
      <the-header/>
    </div>
    <div class="divmain">
      <router-view></router-view>
    </div>
  </div>
  
</template>

<script>
import TheHeader from './components/TheHeader.vue'
export default {
  name: 'App',
  components: {
    TheHeader,
  },
  mounted() {
    let url = '/api/user/keepSession'
    let params = new URLSearchParams()
    this.$http.post(url,params).then((res) => {
      if (res.data.status === 200) {
        this.$global.userId = res.data.data.user_id
        this.$global.userName = res.data.data.user_name
        this.$global.isLogined = true
        this.$global.roleId = res.data.data.role_id
        this.$global.userAvater = res.data.data.user_avatar
        this.$global.userIntroduction = res.data.data.user_introduction
        this.$global.rank = res.data.data.rank
        this.$router.push('/')
        // this.$router.push('/')
      }
    })
  },
}
</script>

<style scoped>
header {
  width: 100%;
}

.login-container {
  width: 100%;
  height: 92vh;
  /* height: auto; */
  /*height: 100%;*/
  transform-origin: 0 0;
  position: relative;
  overflow-x: hidden; /* 隐藏水平滚动条 */
}
.divall{
  width: 100vw;
  height: 100vh;
}
.divnav{
  width: 100vw;
  height: 8vh;
  box-sizing: border-box;
}
.divmain{
  width: 100vw;
  height: 92vh;
  box-sizing: border-box;
  overflow-x: hidden; /* 隐藏水平滚动条 */
}
</style>
