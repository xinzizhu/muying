<template>
    <div class="view">
      <!-- 左侧图片 -->
      <div class="leftimg">
        <img src="http://cdn.muying.online/photo/perform/表演1.png" alt="皮影表演" width="40%"/>
      </div>
  
      <!-- 内容区 -->
      <div class="content">
        <!-- 导航 -->
        <nav class="sidebar">
          <ul>
            <li>
                <router-link to="/perform/datai">
                    <div
                        class="nav-item-wrapper"
                        @click="navigateTo('搭台')"
                        :class="{ active: currentNavItem === '搭台' || hoverItem === '搭台' }"
                        @mouseover="hoverItem = '搭台'"
                        @mouseleave="hoverItem = null"
                    >
                    <p>搭台</p>
                    </div>
                </router-link>
            </li>
            <li>
                <router-link to="/perform/chengxv">
                    <div
                        class="nav-item-wrapper"
                        @click="navigateTo('演出程序')"
                        :class="{ active: currentNavItem === '演出程序' || hoverItem === '演出程序' }"
                        @mouseover="hoverItem = '演出程序'"
                        @mouseleave="hoverItem = null"
                    >
                    <p>演出程序</p>
                    </div>
                </router-link>
            </li>
            <li>
                <router-link to="/perform/yanyuan">
                    <div
                        class="nav-item-wrapper"
                        @click="navigateTo('演员安排')"
                        :class="{ active: currentNavItem === '演员安排' || hoverItem === '演员安排' }"
                        @mouseover="hoverItem = '演员安排'"
                        @mouseleave="hoverItem = null"
                    >
                    <p>演员安排</p>
                    </div>
                </router-link>
            </li>
            <li>
                <router-link to="/perform/caozuo">
                    <div
                        class="nav-item-wrapper"
                        @click="navigateTo('操作特技')"
                        :class="{ active: currentNavItem === '操作特技' || hoverItem === '操作特技' }"
                        @mouseover="hoverItem = '操作特技'"
                        @mouseleave="hoverItem = null"
                    >
                    <p>操作特技</p>
                    </div>
                </router-link>
            </li>
            <li>
                <router-link to="/perform/xingshi">
                    <div
                        class="nav-item-wrapper"
                        @click="navigateTo('演唱形式')"
                        :class="{ active: currentNavItem === '演唱形式' || hoverItem === '演唱形式' }"
                        @mouseover="hoverItem = '演唱形式'"
                        @mouseleave="hoverItem = null"
                    >
                    <p>演唱形式</p>
                    </div>
                </router-link>
            </li>
            <li>
                <router-link to="/perform/jvmu">
                    <div
                        class="nav-item-wrapper"
                        @click="navigateTo('剧目')"
                        :class="{ active: currentNavItem === '剧目' || hoverItem === '剧目' }"
                        @mouseover="hoverItem = '剧目'"
                        @mouseleave="hoverItem = null"
                    >
                    <p>剧目</p>
                    </div>
                </router-link>
            </li>
          </ul>
        </nav>

        <div class="c">
          <router-view></router-view>
        </div>
      </div>
    </div>
  </template>
  
  <script>
  export default {
    data() {
      return {
        currentNavItem: '搭台',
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
    background-image: url('http://cdn.muying.online/photo/perform/back.png');
    background-repeat: no-repeat;
    background-size: cover;
  }
  /*左侧image*/
  .leftimg{
    width: 20%;
    display: flex;
    justify-content: center; /* 水平居中 */
    align-items: center; /* 垂直居中 */
  }
  
  /* 内容区样式 */
  .content {
    display: flex;
    flex-direction: column; /* 垂直排列子元素 */
    width: 80%;
    height: 100%;
    padding-top: 50px;
    box-sizing: border-box;
  }
  
  .sidebar {
    width: 100%;
    height: 17%;
    box-sizing: border-box;
  }
  
  .sidebar ul {
    width: 90%;
    height: 80%;
    list-style-type: none;
    padding: 0;
    text-align: center; /* 使列表项居中显示 */
  }
  
  .sidebar li {
    display: inline-block; /* 使li项在同一行显示 */
    width: 15%; 
    height: 80%;
    margin: 0 auto; /* 如果需要在li项之间有间隔，可以设置外边距 */
    vertical-align: top; /* 使li项顶部对齐 */
    margin-bottom: 0; /* 移除底部间距，因为我们在nav-item-wrapper中设置了间距 */
    /* background-color: red; */
  }
  
  .nav-item-wrapper {
    display: flex; /* 修改为block以适应li的布局 */
    justify-content: center; /* 水平居中 */
    align-items: center; /* 垂直居中 */
    width: 75px; /* 确保填充整个li的宽度 */
    height: 75px;
    box-sizing: border-box;
    /*背景*/
    background-image: url('http://cdn.muying.online/photo/perform/1.png');
    background-repeat: no-repeat;
    background-position: center;
    background-size: cover;
    cursor: pointer;
    transition: transform 0.2s ease, font-size 0.2s ease;
  }
  
  .nav-item-wrapper.active,
  .nav-item-wrapper:hover {
    transform: scale(1.1);
    font-size: 1em; /* 这里可以设置为1em或者稍大的值 */
    /* background-color: #59aa7a;  */
    background-image: url('http://cdn.muying.online/photo/perform/2.png');
    border-radius: 8px;
  }
  .nav-item-wrapper p{
    color: bisque;
  }

  .c{
    width: 100%;
    height: 83%;
    box-sizing: border-box;
  }

  </style>