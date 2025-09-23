<template>
  <div class="view">

    <div class="banner">
      <!-- 第一页 -->
      <!-- <HomeBanner msg="home01" /> -->
       <!-- <Home/> -->
    </div>

    <div class="intro">
      <div class="itext">
        <h2>博物馆简介</h2>
        <!-- <p>欢迎来到幕影皮影戏数字博物馆。我们致力于探索并传承中国古老的艺术形式——皮影戏，
          通过数字化手段将其独特魅力呈现给全球观众。本馆不仅详细介绍了皮影戏的历史起源及民间流传的故事，还存放着经典的皮影模型和高清演绎影像，
          让您能够身临其境地感受这一非物质文化遗产的魅力。我们还创新性地引入了数媒游戏设计，通过互动式的游戏形式深化用户对皮影艺术的理解与体验。
          游戏中融入了丰富的历史和文化知识，旨在吸引更多年轻用户，特别是那些对传统文化不太熟悉的群体，让他们在轻松愉悦的氛围中自然而然地吸收和
          学习相关知识。同时，结合AI技术赋能皮影艺术创作，降低制作门槛，实现人人都是皮影戏创作者的目标。此外，我们还搭建了一个开放式的皮影艺术
          交流社区，汇聚爱好者、制作师、研究者等各方力量，共同推动皮影艺术的传播与发展。在这里，您可以交流经验、分享技巧、展示作品，并探讨皮影
          戏的未来创新方向。幕影是一个集学习、交流、创作于一体的多元化平台，一起探索皮影艺术的无限可能
          ，共同守护和传承这份珍贵的文化遗产。</p> -->
        <p>
          <!-- 皮影戏，作为中国民间古老的传统艺术，素有“一口道尽千古事，双手舞动百万兵”的美誉，其起源可追溯至西汉时期，于唐宋兴盛，以兽皮或纸板制成人物剪影，借灯光在幕布后演绎传奇故事，是往昔街头巷尾的大众娱乐，在历史长河中熠熠生辉。 -->
皮影戏，作为中国民间一项古老而独特的传统艺术，素来享有“一口道尽千古事，双手舞动百万兵”的美誉。这种艺术形式以其深邃的历史底蕴和精湛的表演技巧，赢得了世人的广泛赞誉。其起源可追溯至遥远的西汉时期，历经岁月的洗礼与沉淀，于唐宋年间达到了空前的兴盛。艺人们巧妙地运用兽皮或纸板精心雕刻出栩栩如生的人物剪影，再借助柔和的灯光，在幕布后方灵动地演绎出一幕幕传奇故事，每当夜幕降临，人们便纷纷聚集，沉浸在那一幅幅光影交错的奇幻世界中。它不仅为人们带来了无尽的欢乐与遐想，更在历史的长河中熠熠生辉，成为了中华文化宝库中的一颗璀璨明珠。
<br/><br/>
<!-- 沧海桑田，星移斗转，在现代社会的快速发展的冲击下，传统文化面临着前所未有的挑战。皮影戏，作为中国独特的民间艺术形式，其复杂的制作工艺和表演技艺正在逐渐消失。为传承这一瑰宝，幕影皮影数字博物馆应运而生。 -->
沧海桑田，星移斗转，在现代社会日新月异的快速发展冲击下，传统文化面临着前所未有的严峻挑战。皮影戏，这一中国独特的民间艺术形式，其复杂的制作工艺和精湛的表演技艺，正逐渐淡出人们的视野，濒临消失。为了保护并传承这一文化瑰宝，幕影皮影数字博物馆应运而生，致力于通过数字化手段记录和保存皮影戏的精髓。
<br/><br/>
本馆借助图文展示、社区互动及AI创作等多种媒介，深度展现皮影这一璀璨的物质文化遗产及其紧密相连的皮影戏非物质文化遗产。并运用现代信息技术手段，对皮影领域的各类资料进行数字化采集、系统管理与长期保存。旨在将学术研究与科普教育、知识传授与趣味体验巧妙融合，精心打造一个内容全面、资料精确、界面用户友好且检索便捷的专题科普网站。为皮影戏的复兴与发展铺设一条宽广的道路，并通过对民间传统的重新审视，发掘传统文化的活力及其对当代整体文化发展的贡献与影响，从而丰富蕴含民族历史与乡土情感的民间传统文化，加深公众对我国民族民间艺术的认同感和自豪感。
<br/>
        </p>
      </div>

      <div class="iimg">
        <img src="http://cdn.muying.online/photo/homeView/pattern/ling.png" alt="皮影"/>
      </div>
    </div>

    <div class="sectionhome">
      <Introduction msg="home02" />
    </div>

  </div>

</template>



<script>
/* 
将home的主页面展示
*/
import Introduction from '@/components/HomePage/HomeIntroduction.vue'
import HomeBanner from '@/components/HomePage/HomeBanner.vue'

export default {
  name: 'HomePage',
  data() {
    return {
      msg: '',
    }
  },
  components: {
    HomeBanner,
    Introduction,
  },
}
</script>

<style scoped>
#app {
  font-family: 'Songti SC';
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  text-align: center;
  /* color: #2c3e50; */
  margin-top: 0px;
}

.view {
  overflow-x: hidden; /* 隐藏水平滚动条 */
  width: 100vw;
}
.banner{
  width: 100%;
  /* height: 100vh-75px; */
  background-image: url('http://cdn.muying.online/photo/homeView/frame/1_18.png');
  background-repeat: no-repeat;
    background-size: cover;
  display: flex;
  position: relative;
  height: 92vh;
}
.intro{
  width: 100%;
  height: 100vh;
  display: flex;
  background-image: url('http://cdn.muying.online/photo/homeView/frame/back4.jpg');
  /* background-size: cover;  */
  background-size: 100% auto;
}
.itext{
  width:70%;
  /* padding: 200px; */
  padding: 120px 200px 200px 200px;
}
.itext h2{
  text-align: center; /* 设置h2标签内的文本居中 */
  display: block; /* 确保h2标签占据整行，以便居中 */
}
.itext p{
  text-align: left; /* 设置p标签内的文本左对齐 */
  font-family: 'Songti SC';
  font-weight: bold;
  font-size: 16px;
}
.iimg{
  width: 30%;
  padding-top: 28%;
  /* padding-left: 20%; */
  box-sizing: border-box;
  /* background-color: rgb(83, 69, 52); */
}
.iimg img{
  width: 100%;
  /* padding-top: 40%;
  box-sizing: border-box; */
  /* bottom: 0; */
}


.sectionhome {
  width: 100%;
  height: 93vh;
  background-image: url('http://cdn.muying.online/photo/homeView/frame/background.png');
  /* background-color:cornsilk; */
  width: auto;
}
</style>
