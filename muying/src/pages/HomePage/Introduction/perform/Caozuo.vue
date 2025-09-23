<template>
    <div class="container">
        <div class="cimg">
          <img src="http://cdn.muying.online/photo/perform/操作技巧/1.jpg" alt="1"/>
          <img src="http://cdn.muying.online/photo/perform/操作技巧/2.jpg" alt="2"/>
        </div>
        <div class="text">
            <p>
                不同的人物，体态语都有不同的要求和显著的区别。在长期的艺术实践中，皮影艺人总结出一套艺诀。手的拿捏、手势的轻重与动作的虚实中都有讲究。
<br/>远虚近实：即靠近屏幕形象清晰，远离屏幕形象模糊，艺人们靠这种视觉常识来营造戏剧的氛围。如表现恶龙盘旋时，将龙的位置离屏幕远一些，这样看起来，龙的形象模糊而膨大，仿佛遮盖整个屏幕，而近前的人物则显得渺小无助。
<br/>烟雾弥漫：往亮子上喷烟，造成阴云密布或狼烟四起的气氛；而用一细管在皮影嵌在皮影人的烟锅处对着烟管吹烟，宛若抽烟一样。
<br/>喷火：口含烧酒松香，猛喷向亮子需出现火焰处，即刻点火，便有逼真的烈火熊熊的效果。
<br/>张口合眼：把脸部分为两片，其中一片为下颌嘴唇并连接着上眼帘，两片重合缀结，活动时，可产生张口说话、睁眼闭眼的效果。
<br/>水波震荡：艺人提影轻扣屏幕，则马上有波光荡漾之感。
<br/>斩首变脸：因为头茬与身体中间可以分开。表现时急速把头茬拉下， 同时将固体色浆砸到幕上，鲜血喷涌而出。同样，头茬快速撤换可以造成“变脸”。
            </p>
        </div>
    </div>
</template>

<script>
export default{
    name:'Caozuo',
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
