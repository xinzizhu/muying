<template>
  <div class="view">
    <!-- 左侧导航栏 -->
    <div class="divnav">
      <nav class="sidebar">
        <ul>
          <li>
            <div
              class="nav-item-wrapper"
              @click="navigateTo('起源')"
              :class="{ active: currentNavItem === '起源' || hoverItem === '起源' }"
              @mouseover="hoverItem = '起源'"
              @mouseleave="hoverItem = null"
            >
              <img src="http://cdn.muying.online/photo/homeView/icon/navicon.png" alt="发展" class="nav-icon">
              <router-link to="/history/qiyuan" class="nav-link">起源</router-link>
            </div>
          </li>
          <li>
            <div
              class="nav-item-wrapper"
              @click="navigateTo('发展')"
              :class="{ active: currentNavItem === '发展' || hoverItem === '发展' }"
              @mouseover="hoverItem = '发展'"
              @mouseleave="hoverItem = null"
            >
              <img src="http://cdn.muying.online/photo/homeView/icon/navicon.png" alt="发展" class="nav-icon">
              <router-link to="/history/fazhan" class="nav-link">发展</router-link>
            </div>
          </li>
          <li>
            <div
              class="nav-item-wrapper"
              @click="navigateTo('传播')"
              :class="{ active: currentNavItem === '传播' || hoverItem === '传播' }"
              @mouseover="hoverItem = '传播'"
              @mouseleave="hoverItem = null"
            >
              <img src="http://cdn.muying.online/photo/homeView/icon/navicon.png" alt="传播" class="nav-icon">
              <router-link to="/history/chuanbo" class="nav-link">传播</router-link>
            </div>
          </li>
        </ul>
      </nav>
    </div>

    <!-- 内容区 -->
    <div class="content">
      <router-view></router-view>
    </div>
  </div>
</template>

<script>
export default {
  data() {
    return {
      currentNavItem: '起源',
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
}

/* 左侧导航栏样式 */
.divnav {
  width: 15%;
  /* padding-top: 15%;
  padding-bottom: 15%;
  padding-left: 3%;
  padding-right: 2%; */
  padding: 15% 2% 15% 3%;
  box-sizing: border-box;
  display: flex;
  /* background-color: #575757; */
  background-image: url('http://cdn.muying.online/photo/history/nav6.jpg');
  background-size: 100% auto;
}

.sidebar {
  width: 100%;
  /* background-color: #333; */
  /* background-image: url(../assets/photo/nav.png); */
  color: black;
  padding: 20px;
  margin-right: -1px;
  /* box-sizing: border-box; */
  height: 100%;
}

.sidebar ul {
  list-style-type: none;
  padding: 0;
}

.sidebar li {
  margin-bottom: 0; /* 移除底部间距，因为我们在nav-item-wrapper中设置了间距 */
}

.nav-item-wrapper {
  display: flex; /* 修改为block以适应li的布局 */
  width: 100%; /* 确保填充整个li的宽度 */
  margin-top: 20px;
  margin-bottom: 10px;
  box-sizing: border-box;
  /* text-align: center;  */
  cursor: pointer;
  transition: transform 0.2s ease, font-size 0.2s ease;
}

.nav-item-wrapper.active,
.nav-item-wrapper:hover {
  transform: scale(1.05);
  font-size: 1em; /* 这里可以设置为1em或者稍大的值 */
  background-color: #59aa7a; /* 鼠标悬停时改变背景色 */
  border-radius: 8px;
}

.nav-icon {
    display:inline-block;
    width: 25px; /* 根据图标大小调整 */
    height: 25px; /* 根据图标大小调整 */
    margin-right: 5px; /* 图标和文字之间的间距 */
    margin-top: 5px;
    margin-left:10px;
}

.nav-link {
  font-family: 'Songti SC';
  font-weight: bold;
  color: black;
  text-decoration: none;
  padding: 5px 10px;
  display: block;
  width: 100%;
  box-sizing: border-box;
}

/* 内容区样式 */
.content {
  width: 85%;
  height: 100%;
  /* padding: 20px; */
  /* background-color: aqua; */
  box-sizing: border-box;
}
</style>