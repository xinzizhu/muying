<template>
    <div class="container">
        <div class="cimg">
          <img src="http://cdn.muying.online/photo/perform/演员安排/1.jpg" alt="1"/>
          <img src="http://cdn.muying.online/photo/perform/演员安排/2.jpg" alt="2"/>
        </div>
        <div class="text">
            <p>
皮影戏班的演职人员可大致归结为三大类别：首要者乃主唱者，他们不仅肩负唱念与口技的重任，还需亲自操持打击乐器，引领节奏；其次是被称为“掌签子”的艺人，他们全权负责皮影人物的动作调度与舞台布景设置，时而也会加入帮腔行列，增添演出韵味；再者便是乐器演奏者，他们精通二弦、铙钹、唢呐、大号等乐器，偶尔也参与和声，共同织就皮影戏的视听盛宴。唯有如此，皮影戏方能顺利开锣。

<br/>回溯清代，潮州皮影戏往往由单一艺人身兼编剧、导演、演员及配乐数职，展现了一人多能的非凡才华。而在山东枣庄、莱芜，以及湖南的郴州、衡阳，湖北的云梦等地，皮影戏则通常由两位艺人合作完成，一人灵活操控皮影角色，同时演绎剧中所有角色的唱词，另一人则负责台上乐器的伴奏，并适时为前台帮腔，配合默契。

至于湖北天门市、湖南平江县、望城县，以及辽宁岫岩等地，皮影戏班则多为三至四人组成，分工更为精细。陕西的皮影戏，素有“五人忙”之称，每位成员各司其职：“前声”主唱生旦净丑，声音多变；“签手儿”（亦称“灯底下”或“挑签儿”）在幕后操纵皮影，其重要性仅次于前声；“上档”负责月琴、号角和唢呐等吹奏乐器；“下档”则拉板胡并兼顾其他乐器，与签手儿紧密配合；“后曹”（或称“打后台”）则掌控打击乐器与特色乐器“碗碗儿”，节奏鲜明。

同样以“五人忙”著称的还有浙江海宁的皮影戏，亦是五位艺人同台献艺。对于规模更为庞大的皮影剧团，人数自然更多。川北皮影艺人中流传着一句俗语：“七紧八忙九合手。”形象地描绘了皮影戏班随人数增多而愈发繁忙的景象。
            </p>
        </div>
    </div>
</template>

<script>
export default{
    name:'Yanyuan',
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
