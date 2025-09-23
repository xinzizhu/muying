<template>
  <div class="buj">
    <!-- <img src="../../public/image/首界面/界面框架/导览框.png"> -->
  <nav>
    <div class="logo "><img src="http://cdn.muying.online/photo/icon3.jpg"></div>
    <div>
          <p class="divp"> 幕影&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
            &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</p>
    </div>
    <router-link to="/homeview"
                class="el-menu-item"
                active-class="active"
                id="home-button">
      首页
    </router-link>
    <router-link to="/forum"
                    class="el-menu-item"
                    active-class="active">
          社区
    </router-link>
    <router-link to="/museum"
                    class="el-menu-item"
                    active-class="active">
          博物馆
    </router-link>
    <router-link to="/history"
                    class="el-menu-item"
                    active-class="active">
          历史
    </router-link>
    <router-link to="/create"
                    class="el-menu-item"
                    active-class="active">
          创作
    </router-link>
        
        <!-- 专栏不要了 -->
    
    <router-link to="/game"
                    class="el-menu-item"
                    active-class="active">
          游戏
     </router-link>
    <!-- <router-link to="/techs"
                class="el-menu-item"
                active-class="active">
      技巧
    </router-link> -->
    <!-- <div :class="isLogined?'hide':'display'">登录</div> -->
    <!-- <div :class="isLogined?'dropdown':'hide'"> -->
  </nav>
  <div class="dropdown">
    <div :class="isLogined?'hide':''">
      <!-- <button>登录</button> -->
      <el-button round class="mybutton" @click="login">登录</el-button>
    </div>
    
    <div :class="isLogined?'':'hide'">
      <div 
        class="login-button"
        @click="loginButtonAction">
        <!-- <img class="image"
          ref="image"
          :src="$global.userAvater" /> -->
        <el-dropdown placement="bottom" class="dropdiv">
          <el-button class="mybutton"> 
            <img class="image"
              ref="image"
              :src="$global.userAvater" />
          </el-button>
          <template #dropdown>
            <div class="dropmenu">
              <router-link to="/user" class="dropitem"><p>我的主页</p></router-link>
              <!-- <router-link to="/user/managecontent"
                    v-if="($global.roleId==3)" class="dropitem"><p>内容管理</p></router-link> -->
              <router-link to="/" class="dropitem" @click="loginOutAction"><p>退出登录</p></router-link>
            </div>
          </template>
        </el-dropdown>
      </div>
      <!-- <div class="dropdown-content">
        <router-link to="/user/userhome"><a>我的主页</a></router-link>
          <router-link to="/user/managecontent"
                    v-show="($global.roleId==3)"><a>内容管理</a></router-link>
        <router-link to="/"><a @click="loginOutAction">退出登录</a></router-link>
      </div> -->
    </div>
  </div>
</div>
   <login-form @logined="logined"
                ref="loginForm"></login-form>
  
  </template>
  
  <script>
  import LoginForm from './LoginRegister/LoginForm.vue'
  import RegisterForm from './LoginRegister/RegisterForm.vue'
  export default {
    name: 'TheHeading',
    data() {
      return {
        display: false,
        register: false,
        isLogined: false,
      }
    },
    components: {
      LoginForm,
      RegisterForm,
    },
    methods: {
      changeDisplay() {
        this.display = !this.display
      },
      changeRegister() {
        this.register = !this.register
      },

      loginButtonAction() {
        if (this.isLogined) {
          return null
        }
        return this.login()
      },
      loginOutAction() {
        if (this.isLogined) {
          return this.logout()
        }
      },

      login() {
        this.$refs.loginForm.init()
      },
      logout() {
        this.$global.userAvater = 'http://cdn.muying.online/photo/homeView/icon/login.png'
        this.isLogined = false
        this.$global.isLogined = false
        ;(this.$global.roleId = 0),
          (this.$global.userIntroduction = ''),
          (this.$global.userId = -1)
  
        let params = new URLSearchParams()
        let url = 'api/user/logout'
        this.$http.get(url, { params: params }).then((res) => {
          if (res.data.status == 200) {
            ElNotification.success({
              message: '退出登录成功',
              position: 'bottom-right',
              duration: 2000,
            })
            this.$router.push('/')
          }
        })
      },
      logined() {
        console.log('logined')
        this.isLogined = true
      },
    },
    mounted() {
      setTimeout(() => {
        this.isLogined = this.$global.isLogined
        this.$refs.image.src = this.$global.userAvater
      }, 1000)
    },
  }
  </script>
  
  <style lang="css" scoped>
  .buj{
    display: flex;
    width: 100vw;
    height: 8vh;
  }
  /* #home-button {
    margin-left: 50px;
  } */
  
  p {
    font-size: large;
    font-weight: bold;
    color: white;
  }
  
  nav {
    display: flex;
    align-items: center; /* 垂直居中 */
    justify-content: center; /* 水平居中 */
    background-image: url("http://cdn.muying.online/photo/homeView/frame/navbackgroung.png");
    top: 0;
    width: 85%;
    height: 8vh; /* 固定高度为8vh */
    z-index: 200;
    transition: 0.4s;
  }
  
  .image {
    width: 50px;
    height: 50px;
    border-radius: 50%;
  }
  .divp{
    margin-left:30px;
    font-family: shufa;
    font-size: 25px;
  }
  
  nav .el-menu-item {
    width: 100px;
    height: 8vh;
    display: flex;
    align-items: center; /* 垂直居中 */
    justify-content: center; /* 水平居中 */
    color: #ffffff;
    padding: 24px 20px;
    position: relative;
    text-align: center;
    display: flex;
    /* border-bottom: solid 3px; */
    border-bottom-color: transparent;
    box-sizing: border-box;
    font-family: 'Songti SC';
    font-size: 16px;
    font-weight: bold;
  }
  
  nav .el-menu-item.active {
    background-color: #9d4938;
    /* border-bottom: solid 3px; */
    border-bottom-color: brown;
    box-sizing: border-box;
  }
  
  nav .el-menu-item:hover {
    background-color: #b7713fd1;
    /* border-bottom: solid 3px; */
    border-bottom-color: brown;
    box-sizing: border-box;
  }
  /*自定义*/

  /* .display {
    margin-left:60px;
  } */
  
  .dropdown {
    display: flex;
    align-items: center; /* 垂直居中 */
    justify-content: center; /* 水平居中 */
    width: 15%;
    height: 100%;
    background-image: url("http://cdn.muying.online/photo/homeView/frame/navbackgroung.png");
  }
  .hide {
    display: none;
  }

  .mybutton {
    border-radius: 50%;
    width: 50px;
    height: 50px;
    font-size: 16px;
    font-weight: bold;
    border: none;
    color: grey;
  }
  
  .mybutton:hover {
    background-color: #b7713fd1;
    cursor: pointer;
    color:#000000
  }

  .login-button {
    /* background-color: #3b0f0f; */
    width: 50px;
    height: 50px;
    border-radius: 50px;
    box-sizing: border-box;
  }
  
  .login-button:hover {
    cursor: pointer;
  }

  .dropdiv{
    width: 100%;
    height: 100%;
    /* border-radius: 25px; */
  }
  .dropdiv button{
    width: 100%;
    height: 100%;
  }
  .dropdiv button:focus{
    outline: none;
  }
  /* .dropdiv button:hover{
    outline: none;
  } */
.dropmenu{
  display: flex;
  flex-direction: column; /* 子元素垂直排列 */
  /* align-items: center; 
  justify-content: center;  */
  overflow: hidden;
  width: 150px;
  height: 100px;
  background-color: #a24e3d;
}
.dropitem{
  width: 100%;
  height: 40%;
  text-align: center;
  justify-content: center; /* 水平居中 */
}
.dropitem p{
  font-family: 'Songti SC';
  font-size: 16px;
}


  /* .dropdown-content {
    display: none;
    position: absolute;
    background-color: #f9f9f9;
    min-width: 160px;
    box-shadow: 0px 8px 16px 0px rgba(0, 0, 0, 0.2);
  }
  
  .dropdown-content a {
    color: #000000;
    padding: 12px 16px;
    text-decoration: none;
    display: block;
    text-align: center;
  }
  
  .dropdown-content a:hover {
    background-color: #f1f1f1;
  }
  
  .dropdown:hover .dropdown-content {
    display: block;
  }
  
  .dropdown:hover .dropbtn {
    background-color: #3e8e41;
  } */

  @keyframes rotate {
      from {
          transform: rotate(0deg);
      }
      to {
          transform: rotate(360deg);
      }
  }
   .logo{
    width: 50px;
    display: flex;
    align-items: center; /* 垂直居中 */
    border-radius: 50%;
   }
   .logo img{
    width: 40px;
    border-radius: 50%;
   }
  /* 应用动画到图片 */
  .rotating-image {
      animation: rotate 2s linear infinite; /* 2秒旋转一圈，线性速度，无限次循环 */
  }
  </style>
    