<template>
  <div class="searchBox">
    <div class="searchinput">
      <el-input v-model="this.inputcontent" placeholder="请输入关键词" />
       <!-- <input v-model="this.inputcontent" class="bordernone" placeholder="请输入关键词" /> -->
    </div>

    <el-button  @click="this.get_content()" size="large"  round>
      <el-icon>
        <Search />
      </el-icon>
      &nbsp;搜索
    </el-button>
  </div>
  
</template>

<script>

export default {
  name: 'SearchComponent',
  data() {
    return {
      inputcontent: '',
    }
  },
  methods: {
    get_content() {
      console.log(this.inputcontent)
      this.$emit('gettext', this.inputcontent)
    },
  },

  mounted() { },
}
</script>

<style scoped>
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
  font-family: consolas;
}

.searchBox {
  margin: auto;
  width: 98%;
  height: 50px;
  background-color: #ffffff;
  border-radius: 15px;
  display: flex;
  justify-content:space-around;
  align-items: center;
}

.searchinput {
  width: 80%;
  height: 40px;
  /* background-color: #fdfbf5; */
  border-radius: 20px;
  display: flex;
  /* justify-content: center; */
  align-items: center;
}
:deep(.el-input__wrapper) {
  height: 40px;
  box-shadow: none !important;
  /* border-bottom: 1px solid black;*/
  border-radius: 0;
  font-size:16px;
}
.icon {
  width: 35px;
  background-color: #fdfbf5;
  columns: #fff;
  cursor: pointer;
}
</style>