<template>
    
    <div class="singleNationView" @click.self="closeNation">
        <section
            ref="panel"
            class="singleNationPanel"
            role="dialog"
            aria-modal="true"
            tabindex="-1"
            :aria-label="`${currencyData.name}匯率詳情`"
            @keydown.esc="closeNation"
        >
        <button class="exit" type="button" aria-label="關閉匯率詳情" @click="closeNation">
            <div>
                <span></span>
                <span></span>
            </div>
        
        </button>
    
        <div class="nationView" :class="$store.state['cusRateId']" >
            <span class="nationName"><NationName :rate="bestBank.id"></NationName></span>
         
        </div>
   
        <article class="bestBank">
            <h3>{{bestBank.name}}<span v-if="bestBank.bank">{{bestBank.bank}}最划算</span> </h3>
            <p class="price">{{bestBank.rate}}</p>
            <div class="history">
                <div v-if="bankRateChartRows.length" class="bankDiffChart">
                    <div class="chartGrid">
                        <div
                            v-for="guide in chartGuides"
                            :key="guide.value"
                            class="chartGuide"
                            :style="{ bottom: `${guide.percent}%` }"
                        >
                            <span>{{ formatRate(guide.value) }}</span>
                        </div>
                    </div>
                    <div class="chartBars">
                        <div
                            v-for="row in bankRateChartRows"
                            :key="row.id"
                            class="chartBarItem"
                        >
                            <span class="chartDiff" :class="{ best: row.isBest }">{{ formatDiff(row.diff) }}</span>
                            <div class="chartBarTrack">
                                <div
                                    class="chartBarFill"
                                    :class="{ best: row.isBest }"
                                    :style="{ height: `${row.heightPercent}%` }"
                                ></div>
                            </div>
                            <span class="chartBank">{{ row.bank }}</span>
                        </div>
                    </div>
                </div>
            </div>

        </article>
        <LineType1></LineType1>
        <h2>{{ currencyData.name }}試算</h2>
        <ForeginToNtd :defaultValue="$store.state['cusRateId']"></ForeginToNtd>
        <LineType1></LineType1>

        <article class="bankList">
            <h2>銀行{{ currencyData.name }}匯率</h2>
            <ul>
                <li v-for="(data,idx) in currencyData.rates" :key="idx" :data-bankid="data.id">
                    <div class="bankLogo" :class="data.id">

                    </div>
                    <div class="bankText">
                        <h4>{{ data.bank }}</h4>
                        <p> {{ data.rate }}</p>

                    </div>
                    
                   
                </li>
            </ul>
        </article>

        </section>
        
    </div>

</template>
<script>
import ForeginToNtd from './ForeginToNtd.vue';
import LineType1 from './LineType-1.vue';
import NationName from './NationName.vue';

export default {
    name:'singleNationView',
    props:{
        cusRate:[Array]
    },
    components:{
        ForeginToNtd,LineType1,NationName
    },
    computed:{
        currentRateId(){
            return this.$store.state['cusRateId'];
        },
        currencyData(){
            return this.$store.getters['nationsSort_sell'][this.currentRateId] || {
                id: this.currentRateId,
                name: '',
                rates: []
            };
        },
        bestBank(){
            let bestOneArray = this.$store.getters['nationsSort_sell_bestOne'];

            return bestOneArray.find(data=>{
                return data.id == this.currentRateId;
            }) || {
                id: this.currentRateId,
                name: this.currencyData.name,
                bank: '',
                bankId: '',
                rate: ''
            };
        },
        bankRateRows(){
            let rates = this.currencyData.rates || [];
            let validRates = rates
                .filter(data=>{
                    return data.rate !== null && data.rate !== undefined && data.rate !== '';
                })
                .map(data=>{
                    return {
                        ...data,
                        rate: Number(data.rate)
                    };
                })
                .filter(data=>{
                    return Number.isFinite(data.rate);
                })
                .sort((a,b)=>{
                    return a.rate - b.rate;
                });

            let bestRate = validRates.length ? validRates[0].rate : 0;

            return validRates.map(data=>{
                return {
                    ...data,
                    diff: data.rate - bestRate,
                    isBest: data.rate == bestRate
                };
            });
        },
        chartAxisRange(){
            let rows = this.bankRateRows;

            if (!rows.length) {
                return {
                    min: 0,
                    max: 1,
                    range: 1
                };
            }

            let values = rows.map(data=>data.rate);
            let minRate = Math.min(...values);
            let maxRate = Math.max(...values);
            let spread = maxRate - minRate;
            let padding = Math.max(spread * 0.35, 0.01);
            let axisMin = minRate - padding;
            let axisMax = maxRate + padding;

            return {
                min: axisMin,
                max: axisMax,
                range: Math.max(axisMax - axisMin, 0.000001)
            };
        },
        chartGuides(){
            let guideCount = 5;
            let { min, max } = this.chartAxisRange;
            let step = guideCount > 1 ? (max - min) / (guideCount - 1) : 0;

            return Array.from({ length: guideCount }, (_, index)=>{
                return {
                    value: max - (step * index),
                    percent: guideCount === 1 ? 0 : (index / (guideCount - 1)) * 100
                };
            });
        },
        bankRateChartRows(){
            let { min, range } = this.chartAxisRange;

            return this.bankRateRows.map(data=>{
                return {
                    ...data,
                    heightPercent: Math.max(((data.rate - min) / range) * 100, 8)
                };
            });
        }
    },
    methods:{
        formatRate(value){
            let numberValue = Number(value);

            if (!Number.isFinite(numberValue)) {
                return '-';
            }

            return numberValue.toLocaleString('zh-TW', {
                maximumFractionDigits: 6
            });
        },
        formatDiff(value){
            if (Number(value) === 0) {
                return '最低';
            }

            return `+${this.formatRate(value)}`;
        },
        closeNation(){
            this.$store.state['nationView'] = 'previewNationView';
        }
    },
    mounted(){
        this.$nextTick(()=>{
            if (this.$refs.panel) {
                this.$refs.panel.focus({ preventScroll: true });
            }
        });
    },
}
</script>

<style scoped>
.singleNationView { position: fixed; inset: 0; z-index: 210; display: flex; justify-content: center; overflow: hidden; background: white;}
.singleNationPanel { --detail-gutter: 28px; position: relative; width: 100%; height: 100%; overflow-y: auto; background: white; overscroll-behavior: contain; scrollbar-color: #009dae #ededed; scrollbar-width: thin;}
.singleNationPanel:focus { outline: none;}
.singleNationPanel::-webkit-scrollbar { width: 8px;}
.singleNationPanel::-webkit-scrollbar-track { background: #ededed;}
.singleNationPanel::-webkit-scrollbar-thumb { border-radius: 99em; background: #009dae;}


.exit { position: fixed; bottom: 20px; right: 20px; width: 50px; height: 50px; z-index: 20; border-radius: 99em; background: #009dae; box-shadow: 0 10px 20px rgba(0,157,174,0.5); cursor: pointer; transition: transform .18s, box-shadow .18s, background .18s;}
.exit > div { position: relative;  width: 100%; height: 100%;}
.exit > div > span { position:absolute; top: calc(50% - 3px); left: 3px; width: calc(100% - 6px); height: 6px; border-radius: 99em; background: white;}
.exit > div > span:first-child { transform: rotate(45deg) scale(0.8);}
.exit > div > span:last-child { transform: rotate(-45deg) scale(0.8);}
.exit:hover,
.exit:focus-visible { transform: translateY(-2px); box-shadow: 0 14px 28px rgba(0,157,174,0.44);}
.exit:focus-visible { outline: 4px solid rgba(0,157,174,0.22); outline-offset: 4px;}

.nation { padding: 0 20px;}
.bestBank {position: relative; margin: -20px var(--detail-gutter) 0 var(--detail-gutter); padding: 20px; border-radius: 20px; background: white; z-index: 10; box-shadow: 0 12px 28px rgba(0,157,174,0.12);}
.bestBank h3 { display: flex; flex-wrap: wrap; align-items: center; gap: 8px; margin-bottom: 10px; font:bold 24px/1.1 "微軟正黑體";color: rgba(0,157,174,1); letter-spacing: 2px;}
.bestBank h3 span { display: inline-block; padding: 2px 5px; font-size: 0.5em; color:white ; border-radius: 99em; background: rgba(0,157,174,1);}
.bestBank .price {font:bold 50px/1 "微軟正黑體";color: rgba(0,157,174,1); letter-spacing: 2px;}
.history { width: 100%; min-height: 320px; margin-top: 18px; border-radius: 14px; background: #f7fbfc; }
.bankDiffChart { position: relative; min-height: 360px; padding: 76px 18px 18px 76px; }
.chartGrid { position: absolute; inset: 76px 18px 42px 76px; }
.chartGuide { position: absolute; left: 0; right: 0; border-top: 1px solid #d7e7e9; }
.chartGuide span { position: absolute; left: -64px; top: -11px; width: 56px; font: 14px/1 "微軟正黑體"; color: #666; text-align: right; }
.chartBars { position: relative; display: grid; grid-template-columns: repeat(auto-fit, minmax(68px, 1fr)); gap: 16px; align-items: end; min-height: 266px; }
.chartBarItem { position: relative; display: flex; flex-direction: column; align-items: center; justify-content: flex-end; min-width: 0; min-height: 266px; }
.chartDiff { margin-bottom: 10px; font: bold 16px/1 "微軟正黑體"; color: #006f78; white-space: nowrap; }
.chartDiff.best { color: #009dae; }
.chartBarTrack { position: relative; display: flex; align-items: flex-end; justify-content: center; width: 100%; height: 210px; }
.chartBarFill { width: min(48px, 100%); border-radius: 16px 16px 0 0; background: #8fd1d6; box-shadow: 0 10px 22px rgba(79,153,164,0.18); transition: height .2s ease; }
.chartBarFill.best { background: #009dae; box-shadow: 0 12px 24px rgba(0,157,174,0.22); }
.chartBank { margin-top: 12px; width: 100%; font: bold 15px/1.3 "微軟正黑體"; color: #555; text-align: center; word-break: break-word; }


h2{
    margin-bottom: 20px;
    padding: 0 var(--detail-gutter);
    font: bold 35px/1 "微軟正黑體";
    letter-spacing: 5px;
    text-align: left;
    color: #009dae;
}



.v-enter-active,.v-leave-active { transition: opacity 1s;}
.v-enter-from,.v-leave-to { opacity: 0;}
.v-enter-to,.v-leave-from{ opacity:1 ;}


.nationView.usd {background: url(../assets/nation_usd.jpg) top center/cover no-repeat ;}
.nationView.jpy {background: url(../assets/nation_jpy.jpg) top center/cover no-repeat;}
.nationView.cny {background: url(../assets/nation_cny.jpg) top center/cover no-repeat;}
.nationView.hkd {background: url(../assets/nation_hkd.jpg) top center/cover no-repeat;}
.nationView.gbp {background: url(../assets/nation_gbp.jpg) top center/cover no-repeat;}
.nationView.aud {background: url(../assets/nation_aud.jpg) top center/cover no-repeat;}
.nationView.cad {background: url(../assets/nation_cad.jpg) top center/cover no-repeat;}
.nationView.sgd {background: url(../assets/nation_sgd.jpg) top center/cover no-repeat;}
.nationView.chf {background: url(../assets/nation_chf.jpg) top center/cover no-repeat;}
.nationView.zar {background: url(../assets/nation_zar.jpg) top center/cover no-repeat;}
.nationView.sek {background: url(../assets/nation_sek.jpg) top center/cover no-repeat;}
.nationView.nzd {background: url(../assets/nation_nzd.jpg) top center/cover no-repeat;}
.nationView.thb {background: url(../assets/nation_thb.jpg) top center/cover no-repeat;}
.nationView.php {background: url(../assets/nation_php.jpg) top center/cover no-repeat;}
.nationView.idr {background: url(../assets/nation_idr.jpg) top center/cover no-repeat;}
.nationView.eur {background: url(../assets/nation_eur.jpg) top center/cover no-repeat;}
.nationView.krw {background: url(../assets/nation_krw.jpg) top center/cover no-repeat;}
.nationView.vnd {background: url(../assets/nation_vnd.jpg) top center/cover no-repeat;}
.nationView.myr {background: url(../assets/nation_myr.jpg) top center/cover no-repeat;}

.nationView{ position: relative; margin: 0 auto; padding: 200px 20px 0 20px ; width: 100%; height: 40vh; overflow: hidden;  }
.nationView::after { content: ""; position: absolute; inset: 0; pointer-events: none; background: linear-gradient(180deg, rgba(0,157,174,0.06), rgba(0,157,174,0.45));}
.nationName { position: absolute; top: 20px; right: 20px; z-index: 1; width: 80px; font:80px/1.1em "微軟正黑體"; color: rgba(255,255,255,0.75);}


.bankList { padding: 40px var(--detail-gutter); background: #fafafa;}
.bankList li { display: grid; grid-template-columns: 70px 1fr; gap: 14px; align-items: center; margin: 0 auto 16px auto; padding: 16px; border: 1px solid #e8f1f2; border-radius: 16px; box-shadow: 0 8px 18px rgba(0,70,78,0.08); background: white;}
.bankList li h4 {font: 14px/1 "微軟正黑體";color: black; letter-spacing: 2px;}
.bankList li p {margin-top: 8px; font: bold 30px/1 "微軟正黑體";color: #009dae; letter-spacing: 2px;}
.chartTable { position: absolute; bottom: 10px; left: 10px; padding: 5px; width: calc(100% - 20px); border-radius: 20px; background: rgba(255,255,255,0.75);}

.bankLogo { width: 70px; min-height: 62px; border-radius: 10px; background: #edf5f6; box-shadow: inset 0 0 0 1px rgba(0,157,174,0.12);}
.bankLogo.taishin {background: url(../assets/bank_logo_taishin.jpg) center center / cover no-repeat;}
.bankLogo.fubon {background: url(../assets/bank_logo_fubon.jpg) center center / cover no-repeat;}
.bankLogo.esun {background: url(../assets/bank_logo_esun.jpg) center center / cover no-repeat;}
.bankLogo.bot {background: url(../assets/bank_logo_bot.jpg) center center / cover no-repeat;}

@media (min-width: 1024px) {
    .singleNationView {
        align-items: flex-start;
        padding: 32px;
        background: rgba(5, 41, 47, 0.42);
        backdrop-filter: blur(4px);
    }

    .singleNationPanel {
        --detail-gutter: 56px;
        max-width: 1180px;
        height: calc(100vh - 64px);
        border-radius: 18px;
        box-shadow: 0 28px 80px rgba(0, 38, 43, 0.28);
    }

    .exit {
        top: 48px;
        right: max(48px, calc((100vw - 1180px) / 2 + 20px));
        bottom: auto;
        width: 44px;
        height: 44px;
        background: rgba(255,255,255,0.96);
        box-shadow: 0 12px 28px rgba(0,70,78,0.2);
    }

    .exit > div > span {
        background: #009dae;
    }

    .nationView {
        height: 280px;
        border-radius: 18px 18px 0 0;
    }

    .nationName {
        top: 34px;
        right: 34px;
    }

    .bestBank {
        display: grid;
        grid-template-columns: 260px minmax(0, 1fr);
        gap: 28px;
        align-items: start;
        margin: -58px var(--detail-gutter) 0 var(--detail-gutter);
        padding: 28px;
        border: 1px solid #e6f2f3;
        border-radius: 12px;
        box-shadow: 0 14px 28px rgba(0,157,174,0.12);
    }

    .bestBank h3 {
        margin-bottom: 16px;
    }

    .bestBank .price {
        justify-self: end;
        font-size: 56px;
    }

    .history {
        grid-column: 1 / -1;
        min-height: 460px;
        margin-top: 8px;
        padding: 10px 12px;
    }

    .bankChart {
        height: 460px;
    }

    h2 {
        width: calc(100% - (var(--detail-gutter) * 2));
        max-width: 1068px;
        margin: 34px auto 18px auto;
        padding: 0;
        font-size: 30px;
        line-height: 1.1;
        text-align: left;
    }

    .bankList {
        width: calc(100% - (var(--detail-gutter) * 2));
        max-width: 1068px;
        margin: 0 auto;
        padding: 36px 0;
        background: transparent;
    }

    .bankList ul {
        display: grid;
        grid-template-columns: repeat(2, minmax(0, 1fr));
        gap: 16px;
    }

    .bankList li {
        margin: 0;
        border-radius: 10px;
        transition: transform .18s, box-shadow .18s, border-color .18s;
    }

    .bankList li:hover {
        transform: translateY(-2px);
        border-color: rgba(0,157,174,0.32);
        box-shadow: 0 14px 28px rgba(0,70,78,0.12);
    }

    .bankLogo {
        min-height: 68px;
    }
}

</style>
