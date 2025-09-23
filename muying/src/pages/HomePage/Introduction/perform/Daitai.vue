<template>
    <div class="container">
        <div class="cimg">
          <img src="http://cdn.muying.online/photo/perform/搭台/1.jpg" alt="1"/>
          <img src="http://cdn.muying.online/photo/perform/搭台/2.jpg" alt="2"/>
          <img src="http://cdn.muying.online/photo/perform/搭台/3.jpg" alt="3"/>
        </div>
        <div class="text">
            <p>
影像投射的屏幕，行内人亲切地唤作“亮子”，本质上不过是一块洁白无瑕的影布，多以白布精心裁剪而成，而在南方，亦不乏以质地细腻的桃花纸制作的佳品。其尺寸大致为一米高，两米多长，两侧巧妙地以木框支撑，顶端则借由绳子与顶棚相连，稳稳地悬于空中。时至今日，亮子的材质已多为细腻的绢帛所替代，更显高雅。

<br/>幕后，一张条桌静静地守候，那是道具的栖息地，各式道具错落有致地摆放其上。桌边，还备有若干常用的辅助之物，以备不时之需。追溯往昔，影灯采用的是古朴的清油灯，其形制略大于寻常家用灯具，五根灯芯齐燃，光芒四射。为使光线均匀柔和，灯外特意缠绕了一层洁白如雪的绢帛。而今，日光灯已成为主流，照亮了艺术的舞台。

在一旁，锣鼓家伙齐备，宛如一支微型的乐队，静候着演出的号角。它们，是演出中不可或缺的音符，为这场光影盛宴增添了几分生动的韵律。
            </p>
        </div>
    </div>
</template>

<script>
export default{
    name:'Daitai',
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
