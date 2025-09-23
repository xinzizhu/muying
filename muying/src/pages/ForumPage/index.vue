<template>
<div >
    <router-view class="fview"></router-view>
</div>
</template>

<script >
export default {
  name: 'ForumPageIndex',
}
</script>
   
<style scoped>
.fview{
  height: 92vh;
  width: 100%;
  box-sizing: border-box;
  overflow: hidden;
  background-image: url('http://cdn.muying.online/photo/forumview/back.jpg');
  background-repeat: repeat;
}
</style>