<template>
  <div class="intro">
    <el-row class="about_nsbbs_img">
      <img src="http://cdn.muying.online/photo/forumview/b2.png"
           style="width: 100%;">
    </el-row>

    <el-row>
      <el-col :span="24"
              style="position: relative; top: -25px; text-align: center">
        <el-avatar :size="80"
                   src="http://cdn.muying.online/photo/icon2.jpg" /><!--头像-->
      </el-col>
      <el-col :span="24"
              style="text-align: center">
        <div class="divtext">
          欢迎来到幕影的社区，光影传神韵，匠心映古意。珍爱原创影，矢志续华章。
        </div>
      </el-col>
      <el-divider style="font-size: 12px;">统计数据</el-divider>
      <el-col :span="24"
              style="text-align: center">
        <el-row>
          <el-col :span="12">
            <p>文章</p>
            <el-badge :value="articletotal"
                      :max="9999"
                      type="primary">
            </el-badge>
          </el-col>

          <el-col :span="12">
            <p>评论</p>
            <el-badge :value="all_comment_count"
                      :max="9999"
                      type="primary">
            </el-badge>
          </el-col>

          <!-- <el-col :span="8">
            <p>访客</p>
            <el-badge :value="all_visit_count"
                      :max="9999"
                      type="primary">
            </el-badge>
          </el-col> -->
        </el-row>

      </el-col>

    </el-row>
  </div>

</template>

<script>
import { onMounted } from 'vue'

export default {
  name: 'ProjectIntroduction',
  props: ['articletotal'],
  data() {
    return {
      all_comment_count: 0,
      all_visit_count: 0,
    }
  },
  methods: {
    getCommentCount() {
      let params = new URLSearchParams()
      let url = '/api/forum/getCommentCount'
      this.$http.get(url).then(
        //成功
        (res) => {
          this.all_comment_count = res.data.data.all_comment_count
          console.log('all comments:' + this.all_comment_count)
        },
        //失败
        (err) => {
          console.log('error')
          console.log(err)
        }
      )
    },
    getVisitCount() {
      let params = new URLSearchParams()
      let url = '/api/forum/getVisitCount'
      this.$http.get(url).then(
        //成功
        (res) => {
          this.all_visit_count = res.data.data.all_visit_count
          console.log('all_visit_count:' + this.all_visit_count)
        },
        //失败
        (err) => {
          console.log('error')
          console.log(err)
        }
      )
    },
  },
  mounted() {
    this.getCommentCount()
    this.getVisitCount()
  },
}
</script>

<style scoped>
.about_nsbbs_img:after {
  position: absolute;
  content: '';
  width: 100%;
  height: 200px;
  /* top: 0;
  left: 20;
  box-shadow: 0 0px 35px 10px #ffffff inset; */
}
.divtext{
  font-family: 'Songti SC';
  font-weight: bold;
  line-height: 28px; 
  padding: 0 5px 5px 5px;
}
</style>
  
