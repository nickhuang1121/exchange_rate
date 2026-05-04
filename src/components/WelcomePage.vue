<template>
   
   <transition>
    <singleNationPage v-if="$store.state['nationView'] == 'singleNationView'"  ></singleNationPage>
    </transition>
    <div class="previewNationView">
        <header></header>
        <div class="dashboardGrid">
            <section class="exchangeArea">
                <h2>外幣現金匯率</h2>
                <SlideNationCard></SlideNationCard>
            </section>
            <LineType1 class="mobileOnly"></LineType1>
            <section class="converterArea">
                <h2>台幣換外幣試算</h2>
                <NtdChangeForegin></NtdChangeForegin>
            </section>
        </div>
    </div>
    <LineType1></LineType1>
    <section class="travelArea">
        <h2><span>出國必備</span></h2>
        <SellItem></SellItem>
    </section>
    <LineType1></LineType1>
    <p class="updateTime">匯率更新時間：{{ $store.state['lastRateUpdateTime'] }}</p>
</template>
<script>
import SlideNationCard from './SlideNationCard.vue';
import LineType1 from './LineType-1.vue';
import NtdChangeForegin from './NtdChangeForegin.vue';
import singleNationPage from './singleNationPage.vue';
import SellItem from './SellItem.vue';

export default {
    name: 'WelcomePage',
    data: function () {
        return {
show:false
        }
    },
    components:{
        SlideNationCard,
        LineType1,
        NtdChangeForegin,
        singleNationPage,
        SellItem
        
    },
    props: {
        rates: Object,
    },
    methods: {

    },
    mounted() {

    }

}
</script>

<style scoped>
.v-enter-active,.v-leave-active { transition: opacity 1s;}
.v-enter-from,.v-leave-to { opacity: 0;}
.v-enter-to,.v-leave-from{ opacity:1 ;}



header { height: 50px;}
h1 {
    margin: 50px 0 20px 0;
    font: bold 50px/1 "微軟正黑體";
    letter-spacing: 5px;
}
h2{
    margin-bottom: 20px;
    padding: 0 25px;
    font: bold 35px/1 "微軟正黑體";
    letter-spacing: 5px;
    text-align: center;
    color: #009dae;
}
h2 span { display: inline-block; position: relative;}



.updateTime {
    padding:20px 0 30px 0;
    font: 14px/1 "微軟正黑體";
    letter-spacing: 2px;
    color: #757575;
text-align: center;
}
.normalText {
    margin-bottom: 30px;
    font: 18px/1 "微軟正黑體";
    letter-spacing: 2px;
    color: #757575;
}

.selectMoneyType {
    display: block;
    margin-bottom: 30px;
    padding: 5px 10px;
    width: 100%;
    font: 18px/1 "微軟正黑體";
    letter-spacing: 2px;
    border-radius: 99em;
    background: #eee;
}

@media (min-width: 1024px) {
    .previewNationView {
        padding: 0 40px;
    }

    header {
        height: 34px;
    }

    .dashboardGrid {
        display: grid;
        grid-template-columns: minmax(0, 1fr) 380px;
        gap: 36px;
        align-items: start;
    }

    .exchangeArea,
    .converterArea {
        min-width: 0;
    }

    .converterArea {
        position: sticky;
        top: 24px;
        padding: 18px;
        border: 1px solid #e6f2f3;
        border-radius: 8px;
        background: #fbfefe;
    }

    h2 {
        margin-bottom: 18px;
        padding: 0;
        font-size: 30px;
        line-height: 1.1;
        letter-spacing: 3px;
        text-align: left;
    }

    .mobileOnly {
        display: none;
    }

    .travelArea {
        padding: 0 40px;
    }

    .updateTime {
        padding-bottom: 48px;
    }
}

</style>
