<template>
    <div class="main">
        <div class="container">
            <div class="section">
                <div class="section-title">宋</div>
                <div class="content">
                    直到现在，我们发现的资料还是没有明确表明隋唐确实已经出现了皮影。但资料至少表明，当时的技术，已经距皮影很近了。
                    而且据记载，皮影到了宋代之初已达到了成熟的阶段，那么其形成期在隋唐也是可能的。宋代皮影的繁荣令人目眩，影戏至此有了明朗的记载。靖康二年（1127年）四月，赵构等皇室成员仓皇南下，建立南宋王朝。当时的都城临安（杭州）就成为皮影的一个中心地带。
                    <br/>北宋的“瓦肆”，演出的“百戏”不可胜数，其中专有影戏演出。当时还出现了很多著名影艺人，历史上留下名的就有董十五、赵七、曹保义等。
                </div>
            </div>

            <div class="section">
                <div class="section-title">元</div>
                <div class="content">
                    元代创建伊始，就不断向西扩张。皮影艺人随着蒙古军队西征，皮影也一路向西传播。据载当时皮影已作为军队内部的娱乐活动。
                    山西省孝义县旧城东1955年发现的元大德二年（1298年）墓，在墓口两侧绘有纸窗人影的壁画，并写有“乐影传家，共守其职”的字样。
                    金元影戏承袭宋代，时见遗迹。例如1980年在山西省孝义县榆树坪村发现的金正隆元年（1156年）墓里，有皮影头像壁画。
                    山西省繁峙县岩山寺文殊殿金大定七年（1167年）壁画则绘有一幅儿童弄影戏图，这是金代影戏传到北方边远地区的写照。
                </div>
            </div>

            <div class="section">
                <div class="section-title">明</div>
                <div class="content">
                    明代是皮影的一个重要时期，这个时期内影戏完成了两个使命：一是皮影的流派相继成熟；二是皮影的对外传播加强。
                    随着政治中心的北移，皮影在河北一带发展迅速。
                    永乐、万历年间，由于江南、湖广、四川等地屯军边疆的原因，皮影流入云南等地，和当地的艺术形式结合，在唱腔、脸谱和美术制作上形成独特的风格。
                </div>
            </div>

            <div class="section">
                <div class="section-title">清</div>
                <div class="content">
                    清代和民国期间是中国影戏发展史上的第二次高峰，皮影戏到达了全国大部分的省份（新疆、西藏、贵州、广西、海南无确切资料）。
                    清军入关后，由于满人非常喜爱看影戏，八旗王府中有专设的影戏道具，艺人常常被王公贝勒邀请到王府中表演，叫做“宫影戏”。
                    这一时期出现另外两种班社：一是王府戏班，一是富豪家班，清代后期又产生了影戏茶馆。民国时期皮影呈衰颓之状，从事皮影表演的人减少。
                    抗日战争中，福建漳州以皮影戏的形式宣传抗日救国，演遍漳州市，深受欢迎。
                    1943年中共冀东特委组织苏旭、张茂兰等著名艺人，成立了新长城影社，创新剧目《玉田从军》、《光明之路》、《血泪仇》等，宣传了抗敌斗争。
                </div>
            </div>

            <div class="section">
                <div class="section-title">1949</div>
                <div class="content">
                    1949年后，皮影戏由于受到党和政府的重视、扶植，短期内迅速复兴。据1955 年文化部的不完全统计，当时各地有皮影戏班社900多个，
                    从艺人员5300多名。1966年“文革”爆发，皮影像其它许多民间艺术一样均被禁演。1976 年，“文革”结束，皮影戏又以惊人的速度恢复了演出，
                    这种状况持续的时间也是很短的，八十年代末期，因为演出市场的不景气，许多中青年影戏艺人退出舞台，
                    改作他行以谋生计，这当是造成今日演员青黄不接、断代的原因。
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
    background-image: url('http://cdn.muying.online/photo/history/2.png');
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
    font-family: "shufa";
    padding-top: 5%;
    width: 15%;
    font-size: 36px;
    text-align: center;
    color: rgb(82, 75, 35);
    /* margin-bottom: 10px; */
    background-image: url('http://cdn.muying.online/photo/history/2_2.png');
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
