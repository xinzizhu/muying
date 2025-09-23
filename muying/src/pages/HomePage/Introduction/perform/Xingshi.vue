<template>
    <div class="container">
        <div class="cimg">
          <img src="http://cdn.muying.online/photo/perform/演唱形式/1.jpg" alt="1"/>
          <img src="http://cdn.muying.online/photo/perform/演唱形式/2.jpg" alt="2"/>
        </div>
        <div class="text">
            <p>
                在说唱艺术方面，宋代采用了六言或七言的诗赞词形式来表达。到了明代，滦州影戏则采用了类似木鱼念经式的宣卷方式，后来融入了弋阳腔（也称高腔）。至清初雍正年间，伴奏乐器改为了笛子，并在腔调中融入了昆腔的元素。到了清中叶以后，影戏所使用的乐器种类更为丰富，包括锣、鼓、钹、横笛、手板、唢呐、月琴、四股弦子、南弦子、响盏等，其中南弦子成为了主要的演奏乐器。

<br/>此外，各地的影戏唱腔也各具特色。例如，山东影戏主要唱大鼓与坠子；陕西影戏则分为道情、汉调、秦腔等多个流派；山西和河南两地则普遍采用梆子；江西影戏主要使用汉调或花鼓；湖北地区以汉调为主；浙江影戏则主要使用高腔、乱弹、徽调；而台湾影戏则采用了潮调。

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
