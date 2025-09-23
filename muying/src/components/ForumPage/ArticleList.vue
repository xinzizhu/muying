<template>

  <SearchComponent @gettext="searchtext" />
  <el-row v-for="item, index of result">
    <div class="articlecard">
      <el-card shadow="hover">
        <template #header>
          <el-row>
            <el-col :span="2">
              <el-row class="jj">
                <img :src=item.avatar
                   class="user-image" />
              </el-row>
              <el-row class="jj1">
                <div class="article-card-username">
                  <div class="username-cha">{{ item.username }}</div>
                </div>
              </el-row>
              <!-- <div class="jjj">
                <div class="jimg">
                  <img :src=item.avatar
                  class="user-image" />
                </div>
                <div class="article-card-username">
                  <div class="username-cha">{{ item.username }}</div>
                </div>
              </div> -->
            </el-col>
            
            <el-col :span="20">
              <!-- <el-row>
                <div class="article-card-username">
                  <div class="username-cha">{{ item.username }}</div>
                </div>
              </el-row> -->
              <el-row>
                <div class="article-title">
                  {{ item.title }}
                </div>
              </el-row>
            </el-col>

            <el-col :span="2">
              <!--删除帖子    admin才展示-->
              <div class="box2"
                   v-if="this.$global.roleId === '3'">
                <div class="delete-article">
                  <el-button type="danger"
                             @click="deletearticle(item.id)"
                             plain>删除帖子</el-button>
                </div>
              </div>
            </el-col>

          </el-row>

        </template>
        <!-- 文本内容 -->
        <router-link :to="'/forum/articlePage/' + this.result[index].id">
          <div class="article-list-body">
            {{ item.content }}
          </div>
        </router-link>

        
        <el-row class="article-tips">
          <!-- 点赞 -->
          <el-button round
                     text
                     @click="likeTopic(item.id, index)"
                     class="thumbupbutton">

            <div v-show="!this.isthumbups[index]">
              <img class="small-icon"
                   src="http://cdn.muying.online/photo/forumview/icons/before-thumbup.png" />

            </div>
            <div v-show="this.isthumbups[index]"><img class="small-icon"
                   src="http://cdn.muying.online/photo/forumview/icons/dianzan_kuai.png" />
            </div>
            &nbsp;&nbsp;
            {{
                this.thumbupsCounts[index]
            }}
          </el-button>

          <div>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</div>
          <!-- 评论 -->
          <router-link :to="'/forum/articlePage/' + this.result[index].id">
            <el-button round
                       text
                       class="commentcount">
              <el-icon>
                <Comment />
              </el-icon>
              &nbsp;&nbsp;{{ item.commentCount }}
            </el-button>
          </router-link>

        </el-row>

      </el-card>
    </div>
  </el-row>
  <!-- 页脚 -->
  <div style="text-align: -webkit-center">
    <div class="example-pagination-block"
         style="width: max-content">
      <el-pagination layout="prev, pager, next"
                     :total="result.length"
                     :page-size="10"
                     @current-change="getPageNum" />
    </div>
  </div>

</template>

<script>
import SearchComponent from './SearchComponent.vue'
export default {
  name: 'ArticleList',
  components: {
    SearchComponent,
  },
  data() {
    return {
      result: [
        {
            u_rank: '0',
            create_time: '2024-12-13 T11:19:28.000+0000',
            isThumbs: true,
            avatar: 'http://117.50.179.215:8056/123.jpg',
            title: '一起欣赏皮影艺术',
            content: '皮影戏，古老又神奇的艺术形式。它用兽皮或纸板制成人物剪影，在光源投射下舞动，演绎着千百年的故事。那灵动的影子，或喜或悲，或怒或哀，仿佛被赋予了生命。看皮影，是穿越时空的对话，是光影里的传奇。让我们一同沉浸其中，感受这传统技艺的无穷魅力，领略先辈们的智慧与创造力，传承这份珍贵的文化瑰宝。',
            commentCount: 1,
            thumbsCount: 36,
            u_id: 15,
            role_id: 15,
            id: 10,
            topicTotal: 25,
            introduction: '81W',
            email: 'h99@L.com',
            status: '0',
            username: '创作者',
         },
      ],
      topiclist: {
        currentPage: '1',
        pageSize: '10',
        topicTotal: 20,
      },
      currentarticle: {
        articleId: 2,
        userId: 1,
      },
      isthumbups: [],
      thumbupsCounts: [],
      searchcontent: '',
    }
  },
  provide() {
    // 使用函数的形式，可以访问到 `this`
    return {
      articleId: this.currentarticle.articleId,
      userId: this.currentarticle.userId,
    }
  },
  methods: {
    deletearticle(topicid) {
      ElMessageBox.confirm('此操作将永久删除该帖子, 是否继续?', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning',
      })
        .then(() => {
          let params = new URLSearchParams()
          let url = '/api/forum/deleteTopic'
          params.append('topicId', topicid)
          //   console.log(topicid)

          this.$http.delete(url, { params: params }).then(
            (res) => {
              if (res.data.status === 200) {
                console.log(res.data.message)
                ElMessage({
                  message: res.data.message,
                  type: 'success',
                })
                this.getTopicList()
              } else if (res.data.status === 204) {
                console.log(res.data.message)
                ElMessage({
                  message: res.data.message,
                  type: 'warning',
                })
              }
            },
            (err) => {
              console.log('error')
              console.log(err)
            }
          )
        })
        .catch(() => {
          ElMessage({
            type: 'info',
            message: '已取消删除',
          })
        })
    },
    transforArticleId(index) {
      console.log(this.result[index].id)
    },
    likeTopic(topicid, index) {
      let params = new URLSearchParams()
      let url = '/api/forum/likeTopic'
      params.append('topicId', topicid)
      params.append('userId', this.$global.userId)
      this.$http.post(url, params).then((res) => {
        if (res.data.status === 200) {
          this.isthumbups[index] = true
          this.thumbupsCounts[index] += 1
          console.log(res.data.message)
          ElMessage({
            message: '点赞成功',
            type: 'success',
          })
        } else if (res.data.status === 400) {
          console.log(res.data.message)
          ElMessage({
            message: res.data.message,
            type: 'warning',
          })
        } else if (res.data.status === 4) {
          console.log(res.data.message)
          ElMessage({
            message: res.data.message,
            type: 'warning',
          })
        }
      })
    },
    getPageNum(value) {
      this.topiclist.currentPage = value
      console.log(value)
      this.getTopicList()
    },
    getTopicList() {
      let params = new URLSearchParams()
      let url = '/api/forum/getTopicList'
      params.append('currentPage', this.topiclist.currentPage)
      params.append('pageSize', this.topiclist.pageSize)
      params.append('userId', this.$global.userId) //
      this.$http.get(url, { params: params }).then(
        //成功
        (res) => {
          // console.log(res);
          // console.log("success");
          this.result = res.data.data
          this.topiclist.topicTotal = this.result[0].topicTotal
          console.log(this.topiclist.topicTotal)
          console.log(this.topiclist.topicTotal)
          console.log(this.topiclist.topicTotal)
          console.log(this.topiclist.topicTotal)
          this.$emit('transferTopicTotal', this.topiclist.topicTotal)
          this.isthumbups.splice(0, this.isthumbups.length)
          this.thumbupsCounts.splice(0, this.thumbupsCounts.length)

          for (var i = 0; i < this.result.length; i++) {
            this.isthumbups.push(this.result[i].isThumbs)
            this.thumbupsCounts.push(this.result[i].thumbsCount)
          }

          // console.log(this.isthumbups)
          // console.log(this.thumbupsCounts)
        },
        //失败
        (err) => {
          console.log('error')
          console.log(err)
        }
      )
    },

    updateData() {
      this.$refs.getTopicList()
    },

    searchtext(data) {
      this.searchcontent = data
      this.searchtopic()
    },

    searchtopic() {
      let params = new URLSearchParams()
      let url = '/api/forum/searchTopicByKeyword'
      let keyword = this.searchcontent
      params.append('keyword', keyword)
      params.append('userId', this.$global.userId)

      this.$http.get(url, { params: params }).then(
        //成功
        (res) => {
          console.log(res)
          console.log('success')
          console.log(res.data.data)
          this.result = res.data.data
          this.$emit('searchsuccessfully')
          ElMessage({
            message: '搜索成功',
            type: 'success',
          })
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
    this.getTopicList()
  },
}
</script>

<style scoped>
.small-icon {
  width: 15px;
}

.thumbupbutton {
  width: auto;
}
.jimg{
  width: 100%;
}
.article-card-username {
  /* width:100%; */
  display: flex;
  justify-content: space-around;
}

.box2 {
  display: flex;
  flex-direction: row-reverse;
}

/* .delete-button{
  background-color: #d0574e;
  color: black;
  padding: 15px 32px;
  text-align: center;
  text-decoration: none;
  display: inline-block;
  font-size: 13px;
  border: None;
  width: 120px;
  height: 50px;
} */
.delete-article {
  padding: 14px;
  right: 100px;
}

.user-image {
  width: 38px;
  /* padding: 8px; */
  padding: 4px 8px 0 12px;
  height: 38px;
}

#header {
  height: 100%;
}

.username-cha {
  font-size: 15px;
  /* padding: 8px; */
  padding: 0px 8px 1px 12px;
  color: #333;
}

.user-level {
  padding: 3px;
}

.article-list-body {
  
  height: 70px;
  color: black;
  text-align: left;
  overflow: hidden;
  /* text-overflow: ellipsis;
	display: -webkit-box;
	-webkit-line-clamp: 3;
	-webkit-box-orient: vertical; */
}

.article-title {
  font-size: 20px;
  /* padding: 0px; */
  padding-top: 20px;
  /* padding-left: 5px; */
}

.article-tips {
  padding-top: 2px;
}

.articlecard {
  /* color: red; */
  font-family: 'Songti SC';
  /* font-weight: bold; */
  margin: 10px;
}

.commentcount {
  padding-left: 15px;
}

.articlecard :deep(.el-card__header) {
  background-color: white;
  height: 65px;
  padding: 0;
  padding-left: 10px;
}

.el-card__body {
  background-color: #fdf9f2;
}

.articlecard {
  width: 100%;
}

.article_image {
  width: 100%;
  display: block;
}

.article_intro {
  font-size: xx-small;
}
.jjj{
  display: flex;
  justify-content: center; /* 水平居中 */
  align-items: center; /* 垂直居中 */
  height: 100%;
  width: 100%;
  background-color: aquamarine;
}
.jj{
  /* margin-top: 2px; */
  margin-bottom: 0px;
  /* background-color: red; */
}
.jj1{
  /* margin-top: 2px; */
  height: 20px;
  margin-bottom: 0px;
  /* background-color: aqua; */
}
</style>