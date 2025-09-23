<template>

  <div>
    <el-carousel :interval="4000"
                 type="card"
                 height="300px">
      <el-carousel-item>
        <img class="car-image"
             src="http://cdn.muying.online/photo/forumview/cur/c1.png" />

      </el-carousel-item>
      <el-carousel-item>
        <img class="car-image"
             src="http://cdn.muying.online/photo/forumview/cur/c2.png" />

      </el-carousel-item>
      <el-carousel-item>
        <img class="car-image"
             src="http://cdn.muying.online/photo/forumview/cur/c3.png" />

      </el-carousel-item>
      <el-carousel-item>
        <img class="car-image"
             src="http://cdn.muying.online/photo/forumview/cur/c4.png" />

      </el-carousel-item>
    </el-carousel>
  </div>
</template>
<script>
export default {
  name: 'CarouselView',
  data() {
    return {}
  },
}
</script>

<style scoped>
.car-image {
  width: 100%;
  height: 100%;
}
</style>