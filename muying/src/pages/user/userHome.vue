<template>
    <el-container class="view">
      <el-aside class="menu">
        <Menu @changeIndex="changeIndex"></Menu>
      </el-aside>
      <el-main>
        <div class="myHomePage"
             v-if="this.activeIndex ==='1'">
          <MyHomePage></MyHomePage>
        </div>
        <div class="updateUserInformation"
             v-if="this.activeIndex ==='2'">
          <UpdateUserInfoPage></UpdateUserInfoPage>
        </div>
        <div class="uploadPaperwork"
             v-if="this.activeIndex ==='3'">
          <upload-paperwork-page></upload-paperwork-page>
        </div>
        <div class="userList"
             v-if="this.activeIndex ==='4'">
          <UserList></UserList>
        </div>
        <!-- <div class="createColumn"
             v-if="this.activeIndex ==='4'">
          <add-column-page></add-column-page>
        </div> -->
      </el-main>
  
    </el-container>
  
  </template>
    
    <script>
  import Menu from '../../components/User/Menu.vue'
  import MyHomePage from '../../components/User/MyHomePage.vue'
  import UploadPaperworkPage from '../../components/User/UploadPaperworkPage.vue'
  import UpdateUserInfoPage from '../../components/User/UpdateUserInfoPage.vue'
  import UserList from '../../components/User/UserList.vue'
  export default {
    name: 'UserHomePage',
    components: {
      Menu,
      MyHomePage,
      UpdateUserInfoPage,
      UserList,
      UploadPaperworkPage,
    },
    data() {
      return {
        activeIndex: '1',
      }
    },
    methods: {
      changeIndex(index) {
        this.activeIndex = index
        console.log(this.activeIndex)
      },
    },
  }
  </script>
       
  <style scoped>
  :deep(.el-aside) {
    width: 200px;
    /* overflow: auto; */
    text-align: center;
  }
  /* :deep(.el-main) {
    overflow: auto;
  } */
  /* .homepage {
    width: 100%;
    height: 100%;
  } */
  /* .menu {
    text-align: center;
  } */
  .myHomePage {
    margin-top: 0px;
    width: 100%;
    height: 100%;
  }
  </style>