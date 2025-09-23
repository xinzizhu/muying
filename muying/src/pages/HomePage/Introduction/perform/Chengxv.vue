<template>
    <div class="container">
        <div class="cimg">
          <img src="http://cdn.muying.online/photo/perform/演出程序/1.jpg" alt="1"/>
          <img src="http://cdn.muying.online/photo/perform/演出程序/2.jpg" alt="2"/>
        </div>
        <div class="text">
            <p>
                夜幕低垂，影戏的帷幕缓缓拉开，演出悄然启程。首要之举乃“打通”，意在预告观众，好戏即将上演。与此同时，“摆台”亦同步进行，依据剧情之需，精心挑选并安置影人，于亮子之上，或陈列形态各异的影偶，或置放敬神之香炉，或布置喜庆祥和的布景，又或展现驱邪避凶的神灵影人，一切布置皆恰到好处。

万事俱备，班主或领衔主演虔诚焚香，恭请神灵降临。随后，“扮仙戏”（亦称“贺戏”）精彩亮相，为正戏预热。正戏上演，高潮迭起，引人入胜。待正戏圆满落幕，又行送神之礼，以示敬意。

送神仪式结束后，若观众意犹未尽，热情相邀，班子便会加演一段“送戏”（亦称“加戏”或“杂戏”），为这场光影盛宴画上完美的句号。
            </p>
        </div>
    </div>
</template>

<script>
export default{
    name:'Chengxv',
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
