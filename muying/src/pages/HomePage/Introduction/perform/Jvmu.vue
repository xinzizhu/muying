<template>
    <div class="container">
        <div class="cimg">
          <img src="http://cdn.muying.online/photo/perform/剧目/1.jpg" alt="1"/>
          <img src="http://cdn.muying.online/photo/perform/剧目/2.jpg" alt="2"/>
        </div>
        <div class="text">
            <p>
                皮影戏随时代的变迁而不断地增加新的内容，有历史演义戏、民间传说戏、武侠公案戏、爱情故事戏、神话寓言戏、时装现代戏等等。常见的传统剧目，
                以文戏唱曲较多，如《高良德》、《孟日红》、《师马都》、《 三国演义》、《西游记》、《封神榜》等等；武戏唱曲较少，场面则较为热闹，
                有《西游记》、《狄青平南》、《孙膑下山》、《薛仁贵征西》、《薛仁贵征东》、《济公传》与
                《郑三保下西洋》等剧。抗战时期，皮影戏加入了抗日的内容；革命战争年代，皮影创作了《送郎参军》、《兄妹开荒》、《白毛女》、《刘胡兰》等剧目；
                解放后，又新发展出的时装戏、现代戏和童话寓言剧，常见的剧目有《小二黑结婚》、《小女婿》、《林海雪原》、《红灯记》、《龟与鹤》、《两朋友》、
                《东郭先生》等等。皮影戏的形式上分单本戏、连本戏和折子戏。
            </p>
        </div>
    </div>
</template>

<script>
export default{
    name:'Xingshi',
}
</script>

<style scoped>
.container{
    width: 100%;
    height: 100%;
    display: flex;
    flex-direction: column; /* 垂直排列子元素 */
  }
  .cimg{
    width: 100%;
    height: 30%;
    display: flex; /* 使用Flexbox布局 */
    /* justify-content: space-between;  */
    align-items: center; /* 垂直居中图片 */
  }
  
  .cimg img{
    width: auto; /* 设置图片宽度为容器宽度的30% */
    height: 90%; /* 高度自动调整以保持图片比例 */
    margin: 0 10px; /* 设置图片之间的间距，可以根据需要调整 */
  }
  .text{
    width: 70%;
    height: 70%;
    font-family: 'Songti SC';
    font-size: 16px;
    font-weight: bold;
    color: black;
  }
</style>
