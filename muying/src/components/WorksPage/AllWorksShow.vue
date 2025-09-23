<template>
  <div class="Works">
      <div class="workcontainer" v-cloak>
          <div v-for="(work, index) in result" :key="work.id" class="animate__fadeInDown workitem">
            <div class="work"
              @click="showWork(work.img_url)">
              
              <el-image :src="work.img_url"
                          class="workImg">
                  <template #placeholder>
                  加载中。。。。。
                  </template>
              </el-image>
              <div class="workInfo">
                <div class="workTitle">{{work.title}}</div>
                <!-- <div class="workDate">{{work.create_time}}</div> -->
              </div>
            </div>
          </div>
      </div>

      <el-dialog
      align-center
      v-model="dialogVisible"
      class="workdialog"
      width="60vw"
      destroy-on-close="true"
      >
          <div class="dialogdiv">
          <!-- {{ this.showUrl }} -->
            <Show :showUrl="this.showUrl"></Show>
          </div>
      </el-dialog>
  </div>
  
</template>
  
  <script>
//   import PaperworkShow from './PaperworkShow.vue'
import Show from './Show.vue'
  export default {
    components: { Show },
    name: 'AllWorks',
    data() {
      return {
          dialogVisible : false,
          showUrl:'',
        index: 0,
        result: [
            {
                id:1,
                img_url:'/photo/museum/works/1.png',
                title:'武将',
                create_time:'2024.12.29'
            },
            {
                id:2,
                img_url:'/photo/museum/works/2.png',
                title:'秀才',
                create_time:'2024.12.30'
            },
            {
                id:3,
                img_url:'/photo/museum/works/3.png',
                title:'旦角',
                create_time:'2024.12.2'
            },
            // {
            //     id:4,
            //     img_url:'/public/photo/museum/works/4.png',
            //     title:'wu',
            //     create_time:'2024.12.20'
            // },
            {
                id:5,
                img_url:'/photo/museum/works/5.png',
                title:'伉儷',
                create_time:'2024.12.20'
            },
            {
                id:6,
                img_url:'/photo/museum/works/6.png',
                title:'红鸾星动',
                create_time:'2024.12.20'
            },
            {
                id:7,
                img_url:'/photo/museum/works/7.png',
                title:'玉帝',
                create_time:'2024.12.20'
            },
            {
                id:8,
                img_url:'/photo/museum/works/8.png',
                title:'杨戬',
                create_time:'2024.12.21'
            },
            {
                id:9,
                img_url:'/photo/museum/works/9.png',
                title:'林黛玉',
                create_time:'2024.12.24'
            },
            {
                id:10,
                img_url:'/photo/museum/works/10.png',
                title:'龙王',
                create_time:'2024.12.25'
            },
        ],
        currentPage: 1,
        count: 0,
        totalCount: 0,
      }
    },
    methods: {
      getPaperwork(size) {
        let params = new URLSearchParams()
        let url = 'api/paperwork/getPaperwork'
        params.append('currentPage', this.currentPage)
        params.append('pageSize', 10000)
        this.$http.get(url, { params: params }).then((res) => {
          this.totalCount = res.data.data.length
          this.getPaperworkInner(size)
        })
      },
      getPaperworkInner(size) {
        let params = new URLSearchParams()
        let url = 'api/paperwork/getPaperwork'
        params.append('currentPage', this.currentPage)
        params.append('pageSize', size)
        this.$http.get(url, { params: params }).then((res) => {
          this.result.push(...res.data.data)
          this.count += res.data.data.length
          if (this.count < this.totalCount) {
            this.currentPage++
            setTimeout(() => {
              this.getPaperwork(size)
            }, 100)
          }
        })
      },

      showWork(workUrl){
          this.dialogVisible = !this.dialogVisible
          this.showUrl = workUrl
      },
    },
    // mounted() {
    //   this.getPaperwork(3)
    // },
  }
  
  // 定时器
  </script>
  
  <style scoped>
  .Works {
    height: 92vh;
    width: 100%;
    /* background: url('/image/bg1.jpg') center 0 no-repeat; */
    background: url('http://cdn.muying.online/photo/museum/back2.jpg') center 0 no-repeat;
    background-size: 100% 110%;
    background-attachment: fixed;
    overflow: auto;
    /* animation: switch 8s infinite; */
  }
  
  @keyframes switch {
    25% {
      background-image: url('/image/bg2.jpg');
    }
    50% {
      background-image: url('/image/bg3.jpg');
    }
    75% {
      background-image: url('/image/bg4.jpg');
    }
    0%,100% {
      background-image: url('/image/bg1.jpg');
    }
  }
.workcontainer{
  width: 100%;
  display: flex;
  flex-wrap: wrap;
  /* 根据需要设置容器的间距 */
  justify-content: space-between; 
}
 /* 在填充数据之前隐藏 */
[v-cloak] {
    display: none;
}

.workitem{
  width: 30%; /* 设置子元素宽度 */
  /* height: 30vh; */
  box-sizing: border-box; /* 确保边框和内边距包含在宽度内 */
  margin-bottom: 0px; /* 例如，为每个item添加底部间距 */
  /* 如果需要在item之间添加水平间距，可以设置margin-right */
}

  .work {
    width: 350px;
    height: 250px;
    padding-top: 30px;
    overflow: hidden;
    background-color: rgba(56, 50, 50, 0.8);
    color: white;
    margin: 40px;
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
  }
  
  .work:hover {
    cursor: pointer;
    box-shadow: 0 0 10px rgb(144, 44, 44);
  }
  
  .workImg {
    height: 60%;
    cursor: pointer;
  }
  
  .workImg:hover {
    transform: scale(1.1);
    transition: all 0.5s;
  }
  
  .workInfo {
    height: 40%;
    width: 100%;
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
  }
  
  .workTitle {
    font-size: 20px;
    font-weight: bold;
    margin-bottom: 10px;
  }
  
  .workAuthor {
    font-size: 16px;
    margin-bottom: 10px;
  }
  
  .workDate {
    font-size: 16px;
  }
  
  :deep(.el-carousel .el-carousel--vertical) {
    flex: 1;
  }
  :deep(.workdialog){
      /* background-color:#e6e6e6; */
      background-color: rgb(249, 238, 233);
  }
  /* .workdialog{
      background: rebeccapurple;
  } */
  .dialogdiv{
      width: 100%;
      height: 63vh;
      /* background-color:aquamarine; */
  }
  </style>
