<template>
    <div class="view">
      <!-- 左侧导航栏 -->
        <div class="divnav">
            <div class="biaoti">
                <img src="http://cdn.muying.online/photo/create/1_1.png" width="100%"/>
                <br>
                <p>AI助力，创意无限</p>
            </div>

            <!-- <div class="jilu">
                <div>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;历史记录</div>
                <div v-for="(last,index) in lastmessages.slice().reverse()" class="jilucard">{{ last }}</div>
            </div> -->
            <div class="navimg">
                <img src="http://cdn.muying.online/photo/create/2_2.png" width="60%"/>
            </div>
        </div>
  
      <!-- 内容区 -->
      
        <div class="content">
            <el-scrollbar height="100%" class="sc">
                <div class="sr">
                    <div class="chat-box" v-if="isshow">
                        <p>欢迎使用AI小助手</p>
                        <img src="http://cdn.muying.online/photo/create/text_1.png" width="70%"/>
                    </div>
                    <template v-for="(message, index) in messages" :key="index">
                        <template v-if="index !== messages.length - 1">
                            <div v-if="message.sender !== 'ai'" :class="['message', message.sender]">
                                <p v-html="parseMarkdown(message.text)"></p>
                            </div>
                            <div v-else class="aiq">
                                <div class="aio">
                                    <img src="http://cdn.muying.online/photo/icon3.jpg" class="aioi"/>
                                </div>
                                <div :class="['aip']">
                                    <p v-html="parseMarkdown(message.text)"></p>
                                    <img v-if = "message.sender == 'ai'"  :src="message.data" alt="" style="padding-top: 3px;width:300px;">
                                    <p v-if = "message.sender == 'ai'">经过处理：</p>
                                    <img v-if = "message.sender == 'ai'" :src="message.data2" alt="处理后的皮影图像" style="padding-top: 3px;width:250px;">
                                </div>
                            </div>
                        </template>
 
                        <template v-if="(index === messages.length - 1)" >
                            <div class="aiq" v-if="(message.sender ==='ai')">
                                <div class="aio">
                                    <img src="http://cdn.muying.online/photo/icon3.jpg" class="aioi"/>
                                </div>
                                <div :class="['da','aip']">
                                    <p v-html="parseMarkdown(message.text)"></p>
                                    
                                    <img v-if = "message.sender == 'ai'" :src="message.data" alt="" style="padding-top: 3px;width:300px;">
                                    <p v-if = "message.sender == 'ai'">对皮影进行抠图：</p>
                                    <img v-if = "message.sender == 'ai'" :src="message.data2" alt="处理后的皮影图像" style="padding-top: 3px;width:250px;">
                                </div>
                            </div>
                            
                            <div v-if="message.sender !== 'ai'" :class="['message', message.sender]">
                            <p v-html="parseMarkdown(message.text)"></p>
                            </div>
                            
                        </template>
                        
                
                    </template>

                    <!-- 对话框 -->
                    <div class="input-box">
                        <el-input
                            v-model="userInput"
                            :rows="4"
                            type="textarea"
                            placeholder="请输入..."
                            @keyup.enter="sendMessage"
                        />
                        <!-- <input v-model="userInput" @keyup.enter="sendMessage" placeholder="Type your message here..." /> -->
                        <!-- <button @click="sendMessage">Send</button> -->
                        <el-button type="primary" circle @click="sendMessage"><el-icon><Promotion /></el-icon></el-button>
                    </div>
                </div>
            </el-scrollbar>
        </div>
    </div>

    <login-form ref="loginForm"></login-form>
</template>
  
<script>
import LoginForm from '../../../src/components/LoginRegister/LoginForm.vue';
import { marked } from 'marked';
export default {
    components: {
      LoginForm,
    },
    data() {
      return {
        messages: [],
        userInput: '',
        lastmessages:['1'],
        isshow:true,
        isenter:false,
        url : '/api/create/getAnswer',
        imageUrl:'http://cdn.muying.online/photo/try.png',
      };
    },
    
    methods: {
        parseMarkdown(text){
            return marked(text);
        },
        base64ToImage(base64){
            return `data:image/png;base64,${base64}`
        },
        sendMessage() {
            if(this.$global.isLogined === false){
                // console.log("ewfjweifhewijf09eqjf9ewojfewfjewf")
                ElMessage({
                    message: '请您先登录，再开始创作。',
                    type: 'warning',
                })
                this.$refs.loginForm.init();
                this.userInput = '';
                return;
            }
            this.isshow = false;
            if (this.userInput.trim() !== '' && !this.isenter) {
                this.isenter =true;
                this.messages.push({ data:'1' ,text: this.userInput, sender: 'user' });
                // let userInput = this.userInput;
                //发请求
                // let formData = new FormData();
                // formData.append("userInput", userInput);
                // console.log(formData)
                this.$http.post(this.url,this.userInput,{
                            headers: {
                                'Content-Type': 'application/json'
                            }}
                ).then((res)=>{
                    this.isenter =false;
                    if(res.data.status === 200){
                        let a = this.base64ToImage(res.data.data2)
                        
                        this.messages.push({data:res.data.data ,text:res.data.message, sender: 'ai' ,data2:a.trim(),});
                        // this.messages.push({data:res.data.data ,text: res.data.message, sender: 'ai' });
                    }
                })
                this.userInput = '';
            }
      },
    //   sendMessage() {
    //         this.isshow = false;
    //         if (this.userInput.trim() !== '' && !this.isenter) {
    //             this.isenter =true;
    //             this.messages.push({ text: this.userInput, sender: 'user' });
                
    //             //发请求
    //                      // Simulate AI response
    //             setTimeout(() => {
    //                 this.isenter =false;
    //                 this.messages.push({ text: 'This is an AI response.', sender: 'ai' });
    //             }, 100);
    //             this.userInput = '';
    //         }
    //   },

         
      sendLast(){
        this.$http.get(this.url).then((res) => {
            if (res.data.status === 200) {
                this.lastmessages = JSON.parse(JSON.stringify(res.data))
            }
        })
      }
    },
    // mounted(){
    //     if (this.$global.isLogined ==true){
    //         this.sendLast()
    //     }
    // }
};
</script>
  
<style scoped>
.view {
    display: flex;
    width: 100%;
    /* min-height: 92vh; */
    height: 92vh;
    box-sizing: border-box;
    /* background-color: #d9f9f4; */
    /* background-image: url('/photo/create/back4.png'); */
}

/* 左侧导航栏样式 */
.divnav {
    width: 17%;
    height: 92vh;
    box-sizing: border-box;
    /* display:block; */
    background-color: #e7e4e4;
}

.biaoti{
    width: 100%;
    height: 30%;
    /* display: flex; */
    text-align: center;
    align-items: center; /* 垂直方向居中 */
    /* background-color: aqua; */
}
.biaoti img,
.biaoti p{
    display: block;
    margin-bottom: 10px;
    font-family: 'Songti SC';
    font-weight: bold;
}
.navimg{
    width: 100%;
    height: 70%;
    box-sizing: border-box;
    text-align: center;
    padding-top: 150px;
    /* background-color: red; */
}

/* 内容区样式 */
.content {
    width: 83%;
    height: 100%;
    /* background-color: aqua; */
    background-image: url('http://cdn.muying.online/photo/create/back5.jpg');
    /* padding: 20px 70px 0px 70px;
    overflow: auto;
    box-sizing: border-box;
    display: flex;
    flex-direction: column; */
}
.sc{
    width: 100%;
}
.sr{
    width: 100%;
    padding: 20px 35px 0px 35px;
    box-sizing: border-box;
    /* overflow: auto; */
    display: flex;
    flex-direction: column;
}

.chat-box {
    /* background-color: #007bff; */
    font-family: 'shufa';
    font-size: 60px;
    margin-left: 5%;
    width: 90%;
    height: 40vh;/*111111111111111111111111111111111111111111111*/
    display: flex;
    text-align: center;
    align-items: center; /* 垂直方向居中 */
    flex-direction: column;
    /* transition: 1s ease-out; */
}
  
.aiq{
    max-width: 70%;
    display: flex;
    justify-content: space-between; /* 使内部盒子水平排列并保持间距 */
}

.aio{
    margin-top: 20px;
    width: 50px;
    height: 50px;
    margin-right: 10px;
}
.aioi{
    width: 50px;
    height: 50px;
    border-radius: 50%;
}

.aip{
    padding: 10px 20px 10px 20px;
    border-radius: 10px;
    margin-bottom: 8px;
    width: 100%;
    word-wrap: break-word;
    box-sizing: border-box;
    margin-top: 10px;
    background-color:#ffffff;
    align-self: flex-start;
    text-align: left;
}



.message {
    padding: 5px 20px 5px 20px;
    border-radius: 10px;
    margin-bottom: 8px;
    max-width: 70%;
    word-wrap: break-word;
    box-sizing: border-box;
}
.messageimg{
    width: 60%;
}
.da{
    /* position: absolute;
    bottom: 200px; */
    margin-bottom: 15%;
}

  
.message.user {
    background-color: #7b2808;
    position: relative;
    align-self: flex-end;
    text-align: right;
    color: white;
}

.message.ai {
    margin-top: 10px;
    background-color:#ffffff;
    align-self: flex-start;
    text-align: left;
}
  
.input-box {
    display: flex;
    position: fixed;
    bottom: 0;
    margin-left: 16%;
    width: 40%; /* Make sure it fits within the container padding */
    height: 12%;
    background: white;
    padding: 16px;
    border-radius: 15px;
    box-shadow: 0 -1px 5px rgba(0, 0, 0, 0.1);
}
  
:deep(.el-textarea__inner){
    box-shadow: none !important;
    border: 0;
    resize: none;
}
.input-box input {
    flex: 1;
    padding: 8px;
    border: 1px solid #ccc;
    border-radius: 4px;
}
.input-box button {
    margin-left: 8px;
    margin-top: 60px;
    cursor: pointer;
}

.input-box button:hover {
    background-color: #0056b3;
}
</style>