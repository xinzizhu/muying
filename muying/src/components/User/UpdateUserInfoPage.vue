<template>
  <div class="update_info_box">
    <div class="update_info_title">
      <h3>修改个人信息:</h3>
    </div>
    <div class="update_avatar">
      <el-form-item label="请选择头像:">
        <!-- <el-upload class="cover-uploader"
                   :http-request="uploadAvatar"
                   :show-file-list="false">
          <img v-if="user_avatar"
               :src="user_avatar"
               class="avatar" />
          <el-icon v-else
                   class="avatar-uploader-icon">
            <Plus />
          </el-icon>
        </el-upload> -->
        <el-dropdown @command="handleCommand" v-if="!this.isup">
          <span class="el-dropdown-link">
            全部头像
            <el-icon class="el-icon--right">
              <arrow-down />
            </el-icon>
          </span>
          <template #dropdown>
            <el-dropdown-menu class="mydrop">
              <el-dropdown-item v-for="(ua,index) in this.uas" :key="index" class="myitem" :command="index">
                <img :src="ua" alt="用户头像" class="mytx" />
              </el-dropdown-item>
            </el-dropdown-menu>
          </template>
        </el-dropdown>
        <img v-else :src="this.tempu" class="my" @click="upAgree"/>
      </el-form-item>
    </div>
    <div class="update_info">
      <el-form-item label="请修改个性签名:">
        <div>
          <el-input type="textarea"
                    class="jj"
                    :rows="3"
                    placeholder="请输入内容"
                    v-model="introduction">
          </el-input>
        </div>
      </el-form-item>
    </div>

    <el-button class="submitbutton"
               @click="updateUserInfo()">提交</el-button>

  </div>

</template>
  
<script>
export default {
  name: 'UpdateUserInfoPage',
  data() {
    return {
      user_avatar: '',
      introduction: '',
      uas:[
        'http://cdn.muying.online/photo/user/u1.jpg',
        'http://cdn.muying.online/photo/user/u2.jpg',
        'http://cdn.muying.online/photo/user/u3.jpg',
        'http://cdn.muying.online/photo/user/u4.jpg',
        'http://cdn.muying.online/photo/user/u5.jpg',
        'http://cdn.muying.online/photo/user/u6.jpg',
        'http://cdn.muying.online/photo/user/u7.jpg',
      ],
      isup:false,
      tempu:''
    }
  },
  methods: {
    handleCommand(command){
      console.log(this.uas[command])
      this.tempu = this.uas[command]
      console.log(this.tempu)
      this.isup=!this.isup
      // ElMessage(`click on item ${command}`)
      ElMessage({
        message: '选择成功！',
        type: 'success',
      })
    },
    upAgree(){
      this.isup=!this.isup
    },
    updateUserInfo() {
      this.user_avatar =this.tempu
      let params = new URLSearchParams()
      let url = '/api/user/updateUserInfo'
      params.append('avatar', this.user_avatar)
      console.log(this.user_avatar)
      params.append('id', this.$global.userId)
      console.log(this.$global.userId)
      params.append('introduction', this.introduction)
      console.log(this.introduction)
      this.$http.post(url, params).then((res) => {
        if (res.data.status === 200) {
          ElMessage({
            message: res.data.message,
            type: 'success',
          })
          this.$global.userAvatar = res.data.data.avatar
          this.$global.userIntroduction = res.data.data.introduction
          this.$router.go(0)
        } else {
          ElMessage({
            message: res.data.message,
            type: 'error',
          })
        }
      })
    },
    // 上传头像
    uploadAvatar(e) {
      this.$uploadImg(e.file).then((res) => {
        ElMessage({
          message: '上传成功',
          type: 'success',
        })
        this.user_avatar = res
        console.log(this.user_avatar)
      })
    }
  },
}
</script>
     
<style scoped>
.my{
  width: 80px;
  height: 80px;
  display: block;
}

.mydrop {
  width: 120px;
  height: 150px;
  overflow-y: auto;
  overflow-x: hidden;
  /* background-color: #409eff; */
}
:deep(.myitem){
  width: 100%;
  height: 60px;
  display: flex;
  justify-content: center; /* 水平居中 */
  align-items: center; /* 垂直居中 */
  padding: 5px 0;
  box-sizing: border-box;
  /* background-color: aquamarine; */
}
.mytx{
  width: 60px;
  height: 60px;
}
.update_info_box {
  margin: auto;
  margin-top: 100px;
  width: 40%;
  height: 400px;
  display: flex;
  flex-direction: column;
  justify-content: space-around;

  background-color: #fff;
  border-radius: 10px;
  padding: 30px;
  box-shadow: 0 0 10px #ccc;
}

.avatar-uploader .avatar {
  width: 178px;
  height: 178px;
  display: block;
}

:deep(.avatar-uploader .el-upload) {
  border: 1px dashed var(--el-border-color);
  border-radius: 6px;
  cursor: pointer;
  position: relative;
  overflow: hidden;
  transition: var(--el-transition-duration-fast);
}

:deep(.avatar-uploader .el-upload:hover) {
  border-color: var(--el-color-primary);
}

:deep(.el-icon.avatar-uploader-icon) {
  font-size: 28px;
  color: #8c939d;
  width: 178px;
  height: 178px;
  text-align: center;
}

.cover-uploader :deep(.el-upload) {
  border: 1px dashed var(--el-border-color);
  border-radius: 6px;
  cursor: pointer;
  position: relative;
  overflow: hidden;
  transition: var(--el-transition-duration-fast);
}
.submitbutton {
  margin-top: 20px;
  margin-left: 40%;
  width: 20%;
  height: 40px;
  background-color: #409eff;
  color: #fff;
  border-radius: 10px;
  border: none;
}
.update_info_title {
  margin: auto;
}
.update_avatar {
  margin-left: 35px;
  min-height: 150px;
}
.update_info {
  margin-left: 4px;
}
.jj{
  width: 240px;
}
</style>