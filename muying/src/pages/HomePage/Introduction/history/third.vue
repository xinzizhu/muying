<template>
    <div class="main">
        <div class="container">
            <div class="section">
                <div class="section-title">向<br/>东<br/>南<br/>亚</div>
                <div class="content">
                    南宋宁宗嘉定时期，由于海上商业的原因，皮影戏由海路向东南亚诸国流传，到了爪哇（印度尼西亚）、暹罗（泰国）和马来西亚。马来亚、缅甸、柬埔寨、越南等国
                    也都有过皮影戏，形式与爪哇、巴厘的影戏大同小异。印度尼西亚的皮影戏，俗称爪哇影戏，又叫“瓦扬皮卫”。
                    最初它大概是拜佛祭祖仪式的一部分，至今仍在演出前焚香祈祷。皮影戏的表演者被称为“铃吉特”。
                    演出的影幕长10尺，高8尺，表演者坐在灯下，操纵影人，同时用脚叩打金属板伴奏，左手敲打箱子，来指挥乐队，并随着影人的动作诉说台词。
                </div>
            </div>

            <div class="section">
                <div class="section-title">向<br/>西<br/>南<br/>亚</div>
                <div class="content">
                    十三世纪初，皮影随着蒙古军队传到中亚细亚一带，十四世纪中叶传入波斯。十四世纪初，
                    波斯有位历史学家雷士丹丁曾记载一段有趣的影戏交流史料：“当成吉思汗的儿子继承大统的时候，曾派遣演员去波斯讲演一种藏在幕后的戏曲 (即为影戏)。”并出现与中国皮影同质的“契丹戏”，应该算是中原皮影在西域的一个变种。<br/>
                    十五世纪明代成化年间皮影传入了埃及，十七世纪初明万历年间又传入土耳其等阿拉伯国家。
                    阿拉伯半岛受影响最大的是土耳其。土耳其人吸收了皮影的演出形式，发展为本国的影戏，同时还创造了本国很多不同性格的人物，最有名的是“卡拉格兹”和“哈吉瓦特”。
                </div>
            </div>

            <div class="section">
                <div class="section-title">向<br/>美<br/>国</div>
                <div class="content">
                    在美国，先后建立了“红门”、“悦龙皮影剧团”和“中国戏剧工作坊”。“红门”创始人是班顿女士。她由中国师父口传心授，再把经验带回美国创立“红门”，
                    并由中国带回皮影道具。1975年，美国艺术家乔·享弗莱女士在纽约“自然历史博物馆”的皮影木偶展工作四年后，开始自己雕刻，
                    揣摩操纵方法后创立了“悦龙皮影剧团”，还得到班顿女士所赠皮影道具。1999年，她把剧团交给华裔戏剧工作者冯光宇女士。
                    冯光宇女士建“中国戏剧工作坊”。“悦龙皮影剧团”在全国巡回演出。
                </div>
            </div>

            <div class="section">
                <div class="section-title">向<br/>欧<br/>洲</div>
                <div class="content">
                    1767年法国一位名叫居阿罗德的传教士，把皮影戏的整个操作方法和制作过程带回法国，成为法国一种时髦的外来艺术，1767年曾在
                    巴黎剧场作过表演，并且在此基础上创造了法国的影戏。影戏到1776年又间接传入英国，被称为“中国影灯”。
                    1927年在德国举行的万国展览会上，中国留学生演出了皮影戏《喜相逢》，轰动一时。国外对中国皮影评价甚高，法国的乔治·萨杜尔在
                    《电影通史》中，把中国的皮影戏称为“电影的前驱”，而浑司楼在《人们的剧场》一书中宣称：“有声电影的来源，不能不推崇中国影戏为开山之祖。”在收藏中国皮影方面，德国的皮革博物馆专有中国皮影的陈列。德国的“三梅班”是仍在演出的皮影剧团。
                </div>
            </div>
        </div>
    </div>
</template>

<script>
export default{
    name:'first',
}
</script>

<style scoped>
/* @import '@/assets/scroll.css'; */
.main{
    width: 100%;
    height: 100%;
    display: flex; /* 启用flexbox布局 */
    justify-content: center; /* 水平居中 */
    align-items: center; /* 垂直居中 */
    background-image: url('http://cdn.muying.online/photo/history/3.png');
    background-size: cover; /* 使图片覆盖整个盒子 */
    background-position: center; /* 图片居中显示 */
    background-repeat: no-repeat; /* 防止图片重复 */
}
.container {
    display: flex; /* 使用flexbox布局 */
    width: 80%;
    height: 80%;
    flex-wrap: nowrap; /* 禁止换行，保持所有列在一行 */
    overflow-x: auto; /* 允许水平滚动 */
    justify-content: flex-start; /* 从行的开始位置对齐 */
    gap: 60px; /* 列之间的间隔 */
    padding: 20px;
  }
  .section {
    display: flex;
    flex: 0 0 auto; /* 不允许列缩小或增长，保持固定宽度 */
    width: 40%; /* 设置每列的宽度 */
    /* background-color: #fff;
    border-radius: 8px;
    box-shadow: 0 0 10px rgba(0, 0, 0, 0.1);*/
    padding: 10px;
  }
  .section-title {
    /* font-family: "shufa"; */
    padding-top: 5%;
    width: 15%;
    font-size: 18px;
    color: black;
    text-align: center;
    /* margin-bottom: 10px; */
    background-image: url('http://cdn.muying.online/photo/history/3_2.png');
    background-size: 120% auto;
    background-position: top; /* 图片居中显示 */
    background-repeat: no-repeat; /* 防止图片重复 */
  }
  .content {
    font-family: "Songti SC";
    width: 80%;
    padding: 5px;
    margin-left: 25px;
    font-size: 17px;
    font-weight: bold;
    text-align: left;
    line-height: 1.5;
    color: black;
  }
</style>
