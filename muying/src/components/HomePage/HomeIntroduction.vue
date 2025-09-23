<template>
  <div class="container">
    <div class="leftbox">
      <transition name="animate__animated animate__bounce animate__slow"
                  appear
                  enter-active-class="animate__fadeInLeftBig">
        <!-- <div class="leftbox"> -->
          <!--左侧标题-->
          <!-- <div class="title1">皮影的历史</div> -->
          <!-- <div class="title2">与艺术介绍</div> -->
          <!--左侧图案-->
          <div class="pattern">
            <img src="http://cdn.muying.online/photo/homeView/frame/homeright.jpg"
                width="400px"  margin-top="50px"/>
          </div>
        <!-- </div> -->
      </transition>
      <transition-group name="animate__animated animate__bounce animate__slow"
                        appear
                        enter-active-class="animate__fadeInLeftBig">
        <!--左侧下方拼音-->
        <div class="line1"
            key="1">PIYINGLISHI</div>
        <div class="line2"
            key="2">YUYISHU</div>
      </transition-group>
    </div>

    
    <div class="rightbox">
      <div calss="topcontent">
        <h1>皮影历史与艺术</h1>
        <p>History and art of shadow play</p>
      </div>
      <div class="content">
        <ul>
          <li>
            <router-link to="history"></router-link>
          </li>
          <li>
            <a href=""></a>
          </li>
          <li>
            <router-link to="art"></router-link>
          </li>
          <li>
            <router-link to="perform"></router-link>
          </li>
          <li>
            <a href=""></a>
          </li>
          <li>
            <router-link to="make"></router-link>
          </li>
          <!-- <li>
            <a href=""><img src="img/NO_2/铜镜背面.png" alt="" /></a>
          </li> -->
        </ul>
        <div class="tu">
          <img src="http://cdn.muying.online/photo/homeView/introduction/左.png" alt="" />
          <img src="http://cdn.muying.online/photo/homeView/introduction/右.png" alt="" />
        </div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'HomeIntroduction',
}
</script>

<style scoped>
.container{
  display: flex;
  width: 100%;
  height: 100%;
  text-align: center;
}
.leftbox {
  width: 30%;
  height: 100%;
  background-color: #921919;
}
.pattern{
  margin-top: 5%;
}
.line1 {
  position: absolute;
  left: 60px;
  bottom: 4vw;
  font-size: 30px;
  color: #c8b586;
  user-select: none;
}

.line2 {
  position: absolute;
  left: 60px;
  bottom: 1vw;
  font-size: 30px;
  color: #c8b586;
  user-select: none;
}

.rightbox {
  width: 70%;
  height: 90%;
  display: flex;
  position: absolute;
  left: 32%;
  margin-top: 2%;
  /* top: 10%; */
  justify-content: space-around;
  flex-direction: column;
  box-sizing: border-box;
  /* border: 15px solid red; */
  /* height: 620px; */
  /* background-color: cornsilk; */
}



/*介绍内容*/
.topcontent{
  display: flex;
  justify-content: center;
  align-items: center;
  /* text-align: center; */
  margin-top: 0;
  height: 17%;
  width: 60%;
  color: #2c3e50;
}
.topcontent h1 {
  position: absolute;
  /* color: #f8c852; */
}
.topcontent p {
  position: absolute;
  color: #f8c852;
  /* margin-top: 2.6%; */
}

.content {
  position: relative;
  /* margin-top: 17%; */
  margin-right: 12%;
  width: 90%;
  height: 83%;
  display: flex;
  justify-content: center;
}

.content ul {
  position: absolute;
  display: flex;
  justify-content: center;
  flex-wrap: wrap;
  width: 74%;
  margin-top: 10%;
}
.content ul li {
  display: flex;
  list-style: none;
  width: 28%;
  height: 28%;
  margin-bottom: 6%;
}
.content ul li a {
  display: flex;
  justify-content: center;
  width: 60%;
  height: 0;
  padding-bottom: 60%;
  margin: 0 auto;
  z-index: 99;
  transition: all 1s ease-in-out;
}
.content ul li:nth-child(1) a:hover {
  background-color: #fff;
  background: url('http://cdn.muying.online/photo/homeView/introduction/铜镜背面.png') no-repeat;
  background-size: 100%;
}
.content ul li:nth-child(1) a {
  background-color: #fff;
  background: url('http://cdn.muying.online/photo/homeView/introduction/发展历史1.png') no-repeat;
  background-size: 100%;
}
.content ul li:nth-child(2) a {
  background-color: #fff;
  background: url('http://cdn.muying.online/photo/homeView/introduction/铜镜正面.png') no-repeat;
  background-size: 100%;
}
.content ul li:nth-child(2) a:hover {
  background-color: #fff;
  background: url('http://cdn.muying.online/photo/homeView/introduction/铜镜背面.png') no-repeat;
  background-size: 100%;
}
.content ul li:nth-child(3) a:hover {
  background: url('http://cdn.muying.online/photo/homeView/introduction/铜镜背面.png') no-repeat;
  background-size: 100%;
}
.content ul li:nth-child(3) a {
  background-color: #fff;
  background: url('http://cdn.muying.online/photo/homeView/introduction/艺术特色1.png') no-repeat;
  background-size: 100%;
}
.content ul li:nth-child(4) a:hover {
  background: url('http://cdn.muying.online/photo/homeView/introduction/铜镜背面.png') no-repeat;
  background-size: 100%;
}
.content ul li:nth-child(4) a {
  background-color: #fff;
  background: url('http://cdn.muying.online/photo/homeView/introduction/皮影表演1.png') no-repeat;
  background-size: 100%;
}
.content ul li:nth-child(5) a {
  background-color: #fff;
  background: url('http://cdn.muying.online/photo/homeView/introduction/小铜镜.png') no-repeat;
  background-size: 100%;
}
.content ul li:nth-child(6) a:hover {
  background: url('http://cdn.muying.online/photo/homeView/introduction/铜镜背面.png') no-repeat;
  background-size: 100%;
}
.content ul li:nth-child(6) a {
  background-color: #fff;
  background: url('http://cdn.muying.online/photo/homeView/introduction/皮影制作1.png') no-repeat;
  background-size: 100%;
}
.content ul a:hover {
  transform: rotateY(-180deg);
  transition: all 0.4s ease-in-out;
}
.content .tu {
  position: absolute;
  display: flex;
  justify-content: space-between;
  width: 100%;
  margin-top: 24%;
}

.content .tu img {
  width: 18%;
}

</style>