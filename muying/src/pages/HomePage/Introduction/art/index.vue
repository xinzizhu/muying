<template>
    <div class="view">
      <!-- 左侧图片 -->
      <div class="leftimg">
        <img v-if="currentNavItem ==='表演艺术'" src="http://cdn.muying.online/photo/art/表演艺术1.png" alt="表演艺术" width="60%"/>
        <img v-if="currentNavItem ==='造型艺术'" src="http://cdn.muying.online/photo/art/造型艺术1.png" alt="造型艺术" width="60%"/>
        <img v-if="currentNavItem ==='光影特色'" src="http://cdn.muying.online/photo/art/光影特色1.png" alt="光影特色" width="60%"/>
      </div>
  
      <!-- 内容区 -->
      <div class="content">
        <div class="c">
          <router-view></router-view>
        </div>
        <nav class="sidebar">
          <ul>
            <li>
              <div
                class="nav-item-wrapper"
                @click="navigateTo('造型艺术')"
                :class="{ active: currentNavItem === '造型艺术' || hoverItem === '造型艺术' }"
                @mouseover="hoverItem = '造型艺术'"
                @mouseleave="hoverItem = null"
              >
              <router-link to="/art/zaoxing">
                <img src="http://cdn.muying.online/photo/art/z.png" alt="造型艺术" class="nav-icon">
                <!-- <router-link to="/art/zaoxing" class="nav-link">造型艺术</router-link> -->
                 <div class="nav-link">造型艺术</div>
              </router-link>
              </div>
            </li>
            <li>
              <div
                class="nav-item-wrapper"
                @click="navigateTo('表演艺术')"
                :class="{ active: currentNavItem === '表演艺术' || hoverItem === '表演艺术' }"
                @mouseover="hoverItem = '表演艺术'"
                @mouseleave="hoverItem = null"
              >
              <router-link to="/art/biaoyan">
                <img src="http://cdn.muying.online/photo/art/b.png" alt="表演艺术" class="nav-icon">
                <!-- <router-link to="/art/biaoyan" class="nav-link">表演艺术</router-link> -->
                <div class="nav-link">表演艺术</div>
              </router-link>
               </div>
            </li>
            <li>
              <div
                class="nav-item-wrapper"
                @click="navigateTo('光影特色')"
                :class="{ active: currentNavItem === '光影特色' || hoverItem === '光影特色' }"
                @mouseover="hoverItem = '光影特色'"
                @mouseleave="hoverItem = null"
              >
              <router-link to="/art/guangying">
                <img src="http://cdn.muying.online/photo/art/g.png" alt="光影特色" class="nav-icon">
                <!-- <router-link to="/art/guangying" class="nav-link">光影特色</router-link> -->
                <div class="nav-link">光影特色</div>
              </router-link>
              </div>
            </li>
          </ul>
        </nav>
      </div>
      <!-- rightimg -->
      <div class="rimg">
        <img v-if="currentNavItem ==='表演艺术'" src="http://cdn.muying.online/photo/art/表演艺术2.png" alt="表演艺术" class="i"/>
        <img v-if="currentNavItem ==='造型艺术'" src="http://cdn.muying.online/photo/art/造型艺术2.png" alt="造型艺术" class="i"/>
        <img v-if="currentNavItem ==='光影特色'" src="http://cdn.muying.online/photo/art/光影特色2.png" alt="光影特色" class="i1"/>
      </div>
    </div>
  </template>
  
  <script>
  export default {
    data() {
      return {
        currentNavItem: '造型艺术',
        hoverItem: null,
      };
    },
    methods: {
      navigateTo(item) {
        this.currentNavItem = item;
        this.hoverItem = null; // 清除hover状态
        // 这里可以添加额外的逻辑，比如滚动到内容区域，但由于使用了router-link，通常不需要手动处理
      },
    },
  };
  </script>
  
  <style scoped>
  .view {
    display: flex;
    width: 100%;
    height: 92vh;
    border-top: 0;
    background-image: url('http://cdn.muying.online/photo/art/back.jpg');
  }
  /*左侧image*/
  .leftimg{
    width: 25%;
    height: 92vh;
    display: flex;
    justify-content: center; /* 水平居中 */
    align-items: center; /* 垂直居中 */
    overflow: hidden;
  }
  
  /* 内容区样式 */
  .content {
    display: flex;
    flex-direction: column; /* 垂直排列子元素 */
    width: 45%;
    height: 92vh;
    box-sizing: border-box;
  }
  .c{
    width: 100%;
    height: 83%;
    box-sizing: border-box;
  }
  
  .sidebar {
    width: 100%;
    height: 17%;
    /* background-image: url(../assets/photo/nav.png); */
    /* padding: 20px; */
    box-sizing: border-box;
    /* background-color: aqua; */
  }
  
  .sidebar ul {
    width: 100%;
    height: 80%;
    list-style-type: none;
    padding: 0;
    text-align: center; /* 使列表项居中显示 */
    /* background-color: black; */
  }
  
  .sidebar li {
    display: inline-block; /* 使li项在同一行显示 */
    width: 15%; 
    height: 80%;
    margin: 0 5%; /* 如果需要在li项之间有间隔，可以设置外边距 */
    vertical-align: top; /* 使li项顶部对齐 */
    margin-bottom: 0; /* 移除底部间距，因为我们在nav-item-wrapper中设置了间距 */
    box-sizing: border-box;
    /* background-color: red; */
  }
  
  .nav-item-wrapper {
    display: flex; /* 修改为block以适应li的布局 */
    flex-direction: column; /* 垂直排列子元素 */
    width: 100%; /* 确保填充整个li的宽度 */
    height: 100%;
    /* margin-top: 5%; */
    box-sizing: border-box;
    align-items: center; /* 垂直居中 */
    text-align: center; 
    cursor: pointer;
    transition: transform 0.2s ease, font-size 0.2s ease;
  }
  
  .nav-item-wrapper.active,
  .nav-item-wrapper:hover {
    transform: scale(1.2);
    font-size: 1em; /* 这里可以设置为1em或者稍大的值 */
    /* background-color: #59aa7a;  */
    border-radius: 8px;
  }
  
  .nav-icon {
      width: 55%; /* 根据图标大小调整 */
      height: 55%; /* 根据图标大小调整 */
  }
  
  .nav-link {
    font-family: 'Songti SC';
    color: black;
    font-weight: bold;
    text-decoration: none;
    padding: 5px 10px;
    display: block;
    width: 100%;
    box-sizing: border-box;
  }
  
  .rimg{
    width: 30%;
    padding-top: 10%;
    padding-left: 5%;
    overflow: hidden;
  }

  .i{
    width: 70%;
    bottom: 0; /* 从容器底部开始 */
    right: 0; /* 从容器右侧开始 */
  }
  .i1{
    width: 55%;
    bottom: 0; /* 从容器底部开始 */
    right: 0; /* 从容器右侧开始 */
  }
  </style>