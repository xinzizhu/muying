<template>
    <div class="view">
      <div class="rcontainer">
        <img src="http://cdn.muying.online/photo/make/制作.png" width="110%"/>
      </div>
  
      <div class="lcontainer">
        <el-steps :active="activeStep" finish-status="success" align-center>
          <el-step
            v-for="(item, index) in steps"
            :key="index"
            :title="item"
            @click.native="handleStepClick(index)"
          ></el-step>
        </el-steps>
  
        <div class="content">
          <section v-if="activeStep === 0">
            <div class="mcontainer">
              <div class="mimg">
                <img src="http://cdn.muying.online/photo/make/1/1.jpg" alt="1"/>
                <img src="http://cdn.muying.online/photo/make/1/2.jpg" alt="2"/>
                <img src="http://cdn.muying.online/photo/make/1/3.jpg" alt="3"/>
              </div>
              <div class="text">
                <h2>制皮</h2>
                <p>制皮的方式有很多，通常有两种方法炮制它的原材料：“净皮”和“灰皮”。<br/>
  “净皮”的制作工艺是将选好的牛皮先在洁净的凉水中浸泡两到三天，然后取出进行刮制。刮制过程中需要刮四次，每刮一次后都要用清水浸泡，直至第四次精工细作，将皮刮薄至透明光亮。刮制完成后，将皮撑在木架上阴干，直至皮净亮透明，便可用于制作皮影。<br/>
  “灰皮”（也称为软刮）：的制作工艺是在浸泡牛皮时，将氧化钙（石灰）、硫化钠（臭火碱）、硫酸、硫酸铵等药剂按配方化入水中，使牛皮在这种特制的溶液中反复浸泡和刮制。这种方法处理后的皮料近似玻璃，更适合雕刻。<br/>
  这两种制皮方法都能使牛皮达到制作皮影所需的特性，即薄而透明，便于雕刻和表演时的光影投射。</p>
              </div>
            </div>
          </section>
          
          <section v-if="activeStep === 1">
            <div class="mcontainer">
              <div class="mimg">
                <img src="http://cdn.muying.online/photo/make/2/1.png" alt="1"/>
                <img src="http://cdn.muying.online/photo/make/2/2.png" alt="2"/>
                <!-- <img src="/photo/make/2/3.jpg" alt="3"/> -->
              </div>
              <div class="text">
                <h2>画稿</h2>
                <p>制作皮影时有专门的画稿，称为“样谱”，这些设计图稿世代相传。画稿是按照人物的不同身份和个性设计出不同的形象，
                  这种设计遵循一定的程式，例如武生饰武生巾，将军为扎巾、元帅戴冲天盔；丞相穿相貂，文官着板吉；男子按年龄分无须、短须和三髯等。</p>
              </div>
            </div>
          </section>
          
          <section v-if="activeStep === 2">
            <div class="mcontainer">
              <div class="mimg">
                <img src="http://cdn.muying.online/photo/make/3/1.jpg" alt="1"/>
                <img src="http://cdn.muying.online/photo/make/3/2.jpg" alt="2"/>
                <!-- <img src="/photo/make/2/3.jpg" alt="3"/> -->
              </div>
              <div class="text">
                <h2>过稿</h2>
                <p>将刮好的皮分解成块，用湿布潮软后，再用特制的推板，稍加油汁逐次推摩，使牛皮更加平展光滑，并能解除皮质的收缩性，然后才能描图样。画稿前对成品皮的合理使用。薄而透亮的成品皮，要用于头、胸、腹这些显要部位；较厚而色暗的成品皮，可用于腿部和其他一般道具上。
                  接下来是描图样，用钢针把各部件的轮廓和设计图案纹样分别拷贝、描绘在皮面上，这叫＂过稿＂，再把皮子放在枣木或梨木板上进行刻制。</p>
              </div>
            </div>
          </section>
          
          <section v-if="activeStep === 3">
            <div class="mcontainer">
              <div class="mimg">
                <img src="http://cdn.muying.online/photo/make/4/1.jpg" alt="1"/>
                <img src="http://cdn.muying.online/photo/make/4/2.jpg" alt="2"/>
                <img src="http://cdn.muying.online/photo/make/4/3.jpg" alt="3"/>
                <img src="http://cdn.muying.online/photo/make/4/4.jpg" alt="4"/>
              </div>
              <div class="text">
                <h2>雕刻</h2>
                <p>雕刻刀具一般都有十一、二把，甚至三十把以上。刀具有宽窄不同的斜口刀（尖刀）、平刀、圆刀、三角刀、花口刀等，分工很讲究。根据传统经验，在刻制线状的纹样时要用平刀去扎；
                  在刻制直线条的纹样时用平刀去推；对于传统服饰的袖头袄边的圆型花纹则需要用凿刀去凿；一些曲折多变的花纹图样，则须用斜口刀刻制。<br/>
  
  雕刻的口诀如下：樱花平刀扎，万字平刀推，袖头袄边凿刀上，花朵尖刀刻。雕刻线有虚实之分，还有暗线、绘线之分。虚线为阴刻，即镂空形体线而成，皮影多为这种线法。
  实线保留形体轮廓挖去余部，为阳刻，多用于生旦、须丑的白脸，凡白色的物体都用阳刻法。</p>
              </div>
            </div>
          </section>
          
          <section v-if="activeStep === 4">
            <div class="mcontainer">
              <div class="mimg">
                <img src="http://cdn.muying.online/photo/make/5/1.jpg" alt="1"/>
                <img src="http://cdn.muying.online/photo/make/5/2.jpg" alt="2"/>
              </div>
              <div class="text">
                <h2>敷彩</h2>
                <p>皮影雕完之后是敷彩。传统皮影用色十分讲究。大都用紫铜、银朱、普兰等矿植物炮制出大红、大绿、杏黄等颜色着色。着色的方法也各有不同。以陕西皮影为例，敷彩的方法是先把制好的纯色化入稍大的酒盅内，
                  放进几块用精皮熬制的透明皮胶，然后把盅子放在特制的灯架上，下边点燃酒精灯火，使胶色交融成为粥状，趁热敷在影人上。虽是色彩种类不多，但如果善于配色，再加上点染的浓淡变化，任然能使色彩效果异常绚烂。</p>
              </div>
            </div>
          </section>
  
          <section v-if="activeStep === 5">
            <div class="mcontainer">
              <div class="mimg">
                <img src="http://cdn.muying.online/photo/make/6/1.jpg" alt="1"/>
                <img src="http://cdn.muying.online/photo/make/6/2.jpg" alt="2"/>
              </div>
              <div class="text">
                <h2>发汗</h2>
                <p>敷色后还要给皮影脱水发汗，这是一项关键性工艺。它的目的是为了使敷彩经过适当高温吃入牛皮内，并使皮内保留的水分得以挥发。脱水发汗的方法很多，有的用薄木板夹住皮影部件，压在热炕的席下；也有的用平布包裹皮影部件，以烙铁或电熨斗烫；
                  此外还有一种土办法是用土坯或砖块搭成人字形，下面用麦秸烧热，压平皮影使之脱水发汗。<br/>
  
  脱水发汗的成败关键在于掌握温度火候。温度恰当，皮子脱水发汗顺利，皮内水分挥发了，颜色也吃入皮内了，皮影色泽鲜美，且久不褪色，而胶质也可溶化封闭住皮子的毛孔，
  使皮影永久不翘扭变形。如果温度过高则会使皮子缩为一团，工艺全部报废；温度不足，胶色就不能溶入肉皮，皮内的水分难以排尽，造成皮影人物的色泽不亮，时间长了还会变形。</p>
              </div>
            </div>
          </section>
  
          <section v-if="activeStep === 6">
            <div class="mcontainer">
              <div class="mimg">
                <img src="http://cdn.muying.online/photo/make/7/1.jpg" alt="1"/>
                <img src="http://cdn.muying.online/photo/make/7/2.jpg" alt="2"/>
              </div>
              <div class="text">
                <h2>缀结</h2>
                <p>为了让皮影动作灵活，一个完整皮影人物的形体，从头到脚通常有头颅、胸、腹、双腿、双臂、双肘、双手，
                  共计十一个部件。头部——头包括颜面、帽、须和颈部，下端为楔子，演出时插入胸上部的卡口内，不用时则卸下保管。胸部——上部装置卡口，
                  皮影人头就插在那里。<br/>
  
  与胸上侧同点相钉结的有两臂，各分为上下臂两节，小臂下有手相连。腹部——腹部上方与胸相连，下方与双腿相连，腿部与足为一个整体（包括靴鞋在内）。皮影人物各个关节部分都要刻出轮盘式的枢纽（老艺人称之为“骨缝”），以避免肢体叠合处出现过多重影。连接骨缝的点叫“骨眼”。
  骨眼的选定关系到影人的造型美感，选择恰当会有精神抖擞之相，反之则显得佝偻垂死，萎靡不振。选好骨眼后，用牛皮刻成的枢钉或细牛皮条搓成的线缀结合成，十一个主要部件就这样装成了一个完整的影人。</p>
              </div>
            </div>
          </section>
        </div>
      </div>
      
    </div>
  </template>
  
  <script>
  export default {
    name: 'PuppetShowIntro',
    data() {
      return {
        activeStep: 0,
        steps: ['制皮', '画稿', '过稿', '镂刻','敷彩','发汗','缀结']
      };
    },
    methods: {
      handleStepClick(index) {
        this.activeStep = index;
      }
    }
  };
  </script>
  
  <style scoped>
  .view {
    display: flex;
    width: 100%;
    height: 92vh;
    border-top: 0;
    background-image: url('http://cdn.muying.online/photo/make/back.png');
  }
  
  .rcontainer{
    width: 20%;
    height: 100%;
  }
  
  .lcontainer{
    width: 80%;
    height: 100%;
    display: flex;
    flex-direction: column; /* 垂直排列子元素 */
  }
  .el-steps {
    height: 25%;
    width: 100%;
    align-items: center; /* 垂直居中 */
  }
  
  .content {
    width: 100%;
    height: 75%;
    bottom: 0;
  }
  .content section{
    width: 100%;
    height: 100%;
  }
  
  .mcontainer{
    width: 100%;
    height: 100%;
    display: flex;
    flex-direction: column; /* 垂直排列子元素 */
  }
  .mimg{
    width: 100%;
    height: 30%;
    display: flex; /* 使用Flexbox布局 */
    /* justify-content: space-between;  */
    align-items: center; /* 垂直居中图片 */
  }
  
  .mimg img{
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