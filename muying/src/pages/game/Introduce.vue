<template>
    <div class="view">
      <div class="leftdiv">
        <div class="textdiv">
            <!-- <p>数字媒体游戏《光影幻境》是一个以中国传统皮影艺术为基础，结合现代科技打造的全新互动体验。游戏不仅保留了皮影戏的经典元素，
                    如精美的皮影人偶、场景和音乐，更通过数字化手段赋予它们新的生命与活力。<br/><br/>

                    在《光影幻境》中，玩家可以自由选择心仪的皮影人物与精美场景。通过上传视频或开启实时视频功能，
                    场景内的皮影人物将精准地模仿视频中人物的动作，实现生动逼真的动态效果。完成创作后，还可轻松导出专属的皮影视频。
                    这种创新方式极大地降低了皮影戏创作的门槛，让人们能够随时随地轻松创作属于自己的皮影戏。
                    <br/><br/>

通过《光影幻境》，我们希望让更多人了解和热爱这一古老的艺术形式。在传承传统文化的同时，我们也在不断探索和创新，
力求将皮影艺术带入更多人的生活中。游戏不仅是娱乐，更是一种文化的传递和情感的交流，让古老的皮影艺术在数字时代焕发出新的光彩。
            </p> -->
            <p>
                《手触影动》是一款基于 TouchDesigner 开发的创新互动体验项目。最多支持两只手交互，让你通过手部动作操控皮影人偶，体验皮影戏的独特魅力。<br/><br/>
你的手势将赋予角色生动力，每一个手势都像是在指挥一场古老的皮影戏，让你感受传统艺术在数字时代的新活力。
项目巧妙融合了中国传统皮影艺术与现代科技。你可以用简单手部动作让固定皮影角色在虚拟舞台 “活” 起来。体验结束后，还能导出专属皮影视频，留存文化记忆。<br/><br/>
无论你是皮影艺术爱好者，还是对传统文化和数字艺术感兴趣的各年龄段人群，《手触影动》都是一个寓教于乐的绝佳选择。快来开启这场文化之旅，让传统皮影在你手中绽放新生！<br/><br/>
            </p>
        </div>
        <div class="buttondiv">
            <el-button v-if="buttonshow" type="primary" round class="b" @click="downexe()">
                <el-icon class="el-icon--left"><Download /></el-icon>Download
            </el-button>
            <el-button v-if="!buttonshow" type="primary" :loading-icon="Eleme" loading round class="b">Loading</el-button>
        </div>
      </div>
  
      <div class="rightdiv">
        <img src="http://cdn.muying.online/photo/game/1.png" alt="game" style="width:70%"/>
      </div>
    </div>
</template>
  
<script>
import { ElNotification ,ElMessage,ElMessageBox} from 'element-plus'
export default{
    name:'GameIntroduce',
    data(){
        return{
            buttonshow:true,
            
            // url: '/api/game/getGame',
            // url: 'https://vscode.download.prss.microsoft.com/dbazure/download/stable/91fbdddc47bc9c09064bf7acf133d22631cbf083/VSCodeUserSetup-x64-1.96.3.exe',
        }
    },
    methods:{
        async downexe(){
            // window.location.href = "http://game.muying.online/手触影动.zip";
            window.location.href = "http://game.muying.online/%E6%89%8B%E8%A7%A6%E5%BD%B1%E5%8A%A8.zip";
         
            // 发送请求，获取文件数据
        // const response = await fetch("https://game-lixz.oss-cn-beijing.aliyuncs.com/%E6%89%8B%E8%A7%A6%E5%BD%B1%E5%8A%A8.zip?Expires=1745463169&OSSAccessKeyId=TMP.3KpDHZ2zmazqfEPfpg11TLjaARpPK1ykghDAfdsqvZyitHHdFAwzqwEJcc96zeQhkk6etn8DJuXwaLqqcdMpy3DL5BLfND&Signature=zBMZXlmOUWYatVg8lr3gPpFVw0U%3D&response-content-disposition=attachment");
        // const blob = await response.blob();
        //     // 创建Blob对象并生成下载链接
        //     const link = document.createElement('a');
        //     link.href = URL.createObjectURL(blob);
        //     link.download = "手触影动.zip";
        //     // 模拟点击下载链接
        //     document.body.appendChild(link);
        //     link.click();
        //     document.body.removeChild(link);
        },
        async download(){
            this.buttonshow = false;
            await this.$http(
            {
                method: 'get', 
                // url:this.url,  
                url: 'https://vscode.download.prss.microsoft.com/dbazure/download/stable/91fbdddc47bc9c09064bf7acf133d22631cbf083/VSCodeUserSetup-x64-1.96.3.exe',
           
                responseType: 'blob', //告诉服务器想到的响应格式
                headers: { 'Content-Type': 'application/json; application/octet-stream' },
            })
            .then(
                (res) => {
                this.buttonshow = true;//设置按钮
                let blob = new Blob([res.data], { type: 'application/zip' }); //设置下载的内容以及格式
                const url = window.URL.createObjectURL(blob); //设置路径
                const link = window.document.createElement('a'); // 创建a标签
                link.href = url;
                link.download = '文件'; //设置文件名
                link.style.display = 'none';
                link.click();
                URL.revokeObjectURL(url); // 释放内存
            },
                (err) => {
                    ElMessage.error('下载失败，请检查您的网络是否正常连接。')
                    console.log(err);
                    this.buttonshow = true;//设置按钮
                }
        )
    }



        // download() {
        //     let params = new URLSearchParams()
        //     let url = this.url
        //     axios({
        //         method: 'get', 
        //         url,           //路径
        //         params,
        //         responseType: 'blob', //告诉服务器想到的响应格式
        //     }).then(
        //     //成功
        //     (res) => {
        //         console.log('dkjcnqwiofnqwonf')

        //     },
        //     //失败
        //     (err) => {
        //    console.log('error')
        //    console.log(err)
        // })
        // }
    }
}
</script>
  
<style scoped>
.view {
display: flex;
width: 100vw;
height: 92vh;
background-color: antiquewhite;
}
  
.leftdiv {
  width: 70%;
  height: 100%;
  box-sizing: border-box;
  /* background-color: #575757; */
  display: flex; /* 使用flex布局 */
  flex-direction: column; /* 子盒子垂直排列 */
}
.textdiv{
    width: 100%;
    height: 60%;
    box-sizing: border-box;
    /* background-color: antiquewhite; */
    padding: 70px;
}
.textdiv p{
    font-family: 'Songti SC';
    font-weight: bold;
    font-size: 16px;
}
.buttondiv{
    width: 100%;
    height: 40%;
    box-sizing: border-box;
    /* background-color: aquamarine; */
    display: flex; /* 使用flex布局 */
    justify-content: center; /* 水平方向居中 */
     /* 垂直方向居中 */
    /* align-items: center; */
}
.b{
    width: 150px;
    height: 45px;
    background-color: rgb(206, 160, 99);
    border-color: rgb(207, 152, 80);
}
.b1{
    width: 150px;
    height: 45px;
    background-color: rgb(227, 197, 156);
    border-color: rgb(242, 220, 192);
}
.el-button:focus {
    outline: none;
}

.rightdiv {
width: 30%;
height: 100%;
 /* padding: 20px; */
/* background-color: aqua; */
display:flex;
justify-content: center; /* 垂直方向居中 */
align-items: center; /* 水平方向居中 */
box-sizing: border-box;
}
</style>
