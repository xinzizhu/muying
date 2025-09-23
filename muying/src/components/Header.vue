<template>
    <!-- <img src="../../public/image/首界面/界面框架/导览框.png"> -->
    <nav>
        <div class="logo rotating-image"><img src="http://cdn.muying.online/photo/homeView/icon/login.png"></div>
        <div>
          <p class="divp"> 幕影&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
            &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</p>
        </div>
        <router-link to="/"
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

        <router-link to="/create"
                    class="el-menu-item"
                    active-class="active">
          创作
        </router-link>


        <!-- 专栏不要了 -->
        <router-link to="/paperwork"
                    class="el-menu-item"
                    active-class="active">
          作品
        </router-link>
        <router-link to="/history"
                    class="el-menu-item"
                    active-class="active">
          历史
        </router-link>
        <router-link to="/artists"
                    class="el-menu-item"
                    active-class="active">
          艺术家
        </router-link>
        <router-link to="/techs"
                    class="el-menu-item"
                    active-class="active">
          技巧
        </router-link>
        <!-- <div :class="isLogined?'hide':'display'">登录</div> -->
        <!-- <div :class="isLogined?'dropdown':'hide'"> -->
        <div class="dropdown">
          <div :class="isLogined?'hide':''">
            <!-- <button>登录</button> -->
            <el-button round class="mybutton" @click="login">登录</el-button>
          </div>
          
          <div :class="isLogined?'':'hide'">
            <div 
              class="login-button"
              href="#"
              @click="loginButtonAction">
              <img class="image"
                ref="image"
                :src="$global.userAvater" />
            </div>
            <div class="dropdown-content">
              <router-link to="/user/userhome"><a>我的主页</a></router-link>
              <router-link to="/user/managecontent"
                          v-show="($global.roleId==3)"><a>内容管理</a></router-link>
              <router-link to="/"><a @click="loginOutAction">退出登录</a></router-link>
            </div>
          </div>
        </div>
    </nav>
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
  #home-button {
    margin-left: 50px;
  }
  
  p {
    font-size: large;
    font-weight: bold;
    color: white;
  }
  
  nav {
    display: -webkit-flex;
    display: flex;
    align-items: center;
    justify-content: center;
    /* background-color: #1d1c16; */
    background-image: url("http://cdn.muying.online/photo/homeView/frame/navbackgroung.png");
    top: 0;
    width: 100%;
    height: 8vh;/*111111111111111111111111111111111111111111111111111*/
    z-index: 200;
    transition: 0.4s;
  }
  
  .image {
    width: 50px;
    height: 50px;
  }
  .divp{
    margin-left:50px;
    font-family: shufa;
    font-size: 25px;
  }
  
  nav .el-menu-item {
    /* height: 8vh; */
    color: #ffffff;
    padding: 24px 27px;
    position: relative;
    text-align: center;
    display: flex;
    /* border-bottom: solid 3px; */
    border-bottom-color: transparent;
    box-sizing: border-box;
    font-family: 'Songti SC';
    font-size: normal;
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
  
  nav .login-button {
    background-color: #ffffff;
    width: 50px;
    height: 50px;
  }
  
  nav .login-button:hover {
    cursor: pointer;
  }
  /*自定义*/

  /* .display {
    margin-left:60px;
  } */
  
  .mybutton {
    border-radius: 50%;
    width: 45px;
    height: 45px;
    margin-top: 8px;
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

  .hide {
    display: none;
  }

  .dropdown {
    position: relative;
    display: inline-block;
    width: 6%;
    height: 100%;
    margin-left:150px; 
  }
  
  .dropdown-content {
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
  }

  @keyframes rotate {
      from {
          transform: rotate(0deg);
      }
      to {
          transform: rotate(360deg);
      }
  }
   
  /* 应用动画到图片 */
  .rotating-image {
      animation: rotate 2s linear infinite; /* 2秒旋转一圈，线性速度，无限次循环 */
  }
  </style>
    