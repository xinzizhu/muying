<template>
  <div class="bodydiv">
    <div  >
      <el-container class="homepage">
        <el-main>
          <ArtistContent :article="article" />
          <ArticleComment  /> 
        </el-main>

        <el-aside>
          <AuthorContent :article-author="article" />
          <!-- <ArticleDirectory/> -->
          <!-- <AuthorsList/> -->
          <img src="http://cdn.muying.online/photo/forumview/article/right.png" alt="思绪万千" class="rimage"/>
          
        </el-aside>
      </el-container>
    </div>
  </div>
</template>
<script>
import ArticleComment from "../../components/ForumPage/ArticleComment.vue";
import ArtistContent from "../../components/ForumPage/ArticleContent.vue";
import AuthorContent from "../../components/ForumPage/AuthorContent.vue";

export default {
  provide(){
    return {
      topicId:this.$route.params.id
      
    }
  },
  components: {
    ArticleComment,
    ArtistContent,
    AuthorContent,
},
data(){
  return{
      article:{
        isok:false
      }
  }
},
methods:{
  getTopicDetail() {
      let params = new URLSearchParams()
      let url = '/api/forum/getTopicDetail'
      params.append('topicId', this.$route.params.id)
      this.$http.get(url, { params: params }).then(
        //成功
        (res) => {
          this.article = res.data.data

        },
        //失败
        (err) => {
          console.log('error')
          console.log(err)
        }
      )

      console.log(this.article)
    },
},
mounted(){
  this.getTopicDetail()

}
};
</script>
<style scoped>
.bodydiv{
  width: 100%;
  height: 92vh;
  overflow: hidden;
}
:deep(.el-aside) {
  width: 400px;
  padding-right: 50px;
  
  
}
:deep(.el-main) {
  padding-left: 50px;
  
}

.content {
  font-family: 'Songti SC';
  background-color: aliceblue;
}

.rimage{
  width: 250px;
  margin-left: 100px;
  margin-top: 50px;
  box-sizing: border-box;
}

</style>