<template>
    <article class="userInput" ref="input">
        <p>台幣：</p><input type="text" inputmode="decimal" aria-label="台幣金額" v-model="checkIsNumber">
    </article>
    
    <article class="rates">
        <section
            class="rate"
            v-for="(data,idx) in $store.getters['nationsSort_sell_bestOne']"
            :key="idx"
            v-show="data.rate"
            role="button"
            tabindex="0"
            :aria-label="`查看${data.name}匯率詳情`"
            @click="openNation(data.id)"
            @keydown.enter="openNation(data.id)"
            @keydown.space.prevent="openNation(data.id)"
        >
           <div class="photo" :class="data.id"></div>
           <div class="text">
                <h3>{{ Math.round(ntd/data.rate) }}{{ data.name }}  </h3>
               
                <p class="bastBank">{{ data.bank }}最優惠</p>
           </div>
           
            
        </section>
    </article>
</template>
<script>

export default {
    name:'NtdChangeForegin',
    data:function(){
        return{
            ntd:100
        }
    },
    components:{
        
    },
    computed:{
        checkIsNumber:{
            get(){
                return this.ntd
            },
            set(newValue){
                if(isNaN(Number(newValue))){
                    
                    this.$refs.input.classList.add('wrong');
                    
                }else{
                    this.ntd = Number(newValue);
                    this.$refs.input.classList.remove('wrong');
                }
            }
        }
    },
    methods:{
        openNation(id){
            this.$store.state['nationView'] = 'singleNationView';
            this.$store.state['cusRateId'] = id;
        }
    }
}
</script>
<style scoped>
.userInput { position: sticky; top: 0; display: grid; grid-template-columns: 80px 1fr; margin-bottom: 20px; padding: 0 20px; background: rgba(255,255,255,0.75);}
.userInput p { display: flex; justify-content: center; align-items: center; padding: 10px 0 ;font:bold 20px/1 "微軟正黑體" ; letter-spacing: 2px; color: #009dae;}
.userInput input { padding: 10px ;font:20px/1 "微軟正黑體" ; letter-spacing: 2px; color: black; background: #efefef; border-radius: 99em;}

.userInput.wrong input { position: relative; border:3px red solid}
.userInput.wrong::after  {content: "請輸入數字"; display: block; position: absolute; top: 10px; right: 30px; font:14px/1 "微軟正黑體"; color: red; z-index: 10;}

.rates { display: grid; grid-template-columns: 1fr 1fr; gap:20px 10px; padding: 0 20px;}
.rate {display: grid;grid-template-columns: 40% 1fr; gap: 5px; height: 80px;  }
.rate:focus-visible { outline: 4px solid rgba(0,157,174,0.22); outline-offset: 3px;}



.photo.usd {background: url(../assets/nation_usd.jpg) top center no-repeat ;}
.photo.jpy {background: url(../assets/nation_jpy.jpg) top center no-repeat;}
.photo.cny {background: url(../assets/nation_cny.jpg) top center no-repeat;}
.photo.hkd {background: url(../assets/nation_hkd.jpg) top center no-repeat;}
.photo.gbp {background: url(../assets/nation_gbp.jpg) top center no-repeat;}
.photo.aud {background: url(../assets/nation_aud.jpg) top center no-repeat;}
.photo.cad {background: url(../assets/nation_cad.jpg) top center no-repeat;}
.photo.sgd {background: url(../assets/nation_sgd.jpg) top center no-repeat;}
.photo.chf {background: url(../assets/nation_chf.jpg) top center no-repeat;}
.photo.zar {background: url(../assets/nation_zar.jpg) top center no-repeat;}
.photo.sek {background: url(../assets/nation_sek.jpg) top center no-repeat;}
.photo.nzd {background: url(../assets/nation_nzd.jpg) top center no-repeat;}
.photo.thb {background: url(../assets/nation_thb.jpg) top center no-repeat;}
.photo.php {background: url(../assets/nation_php.jpg) top center no-repeat;}
.photo.idr {background: url(../assets/nation_idr.jpg) top center no-repeat;}
.photo.eur {background: url(../assets/nation_eur.jpg) top center no-repeat;}
.photo.krw {background: url(../assets/nation_krw.jpg) top center no-repeat;}
.photo.vnd {background: url(../assets/nation_vnd.jpg) top center no-repeat;}
.photo.myr {background: url(../assets/nation_myr.jpg) top center no-repeat;}

.rate .photo { height: 100%; border-radius: 10px; overflow: hidden;  background-size: cover;}
.rate .text { display: flex; flex-wrap: wrap; align-content: center; height: 100%;}
.rate h3 { flex-shrink: 0; width: 100%; margin-bottom: 5px; font:bold 16px/1 "微軟正黑體" ; color: #009dae; letter-spacing: 1px;}
.rate .price {margin-bottom: 5px;font:16px/1 "微軟正黑體" ; letter-spacing: 2px;} 
.rate .bastBank {font:12px/1 "微軟正黑體" ;}

@media (min-width: 1024px) {
    .userInput {
        position: relative;
        top: auto;
        margin-bottom: 16px;
        padding: 0;
        grid-template-columns: 76px 1fr;
        background: transparent;
    }

    .userInput p {
        justify-content: flex-start;
        font-size: 18px;
    }

    .userInput input {
        border-radius: 8px;
    }

    .userInput.wrong::after {
        right: 12px;
    }

    .rates {
        grid-template-columns: 1fr;
        gap: 10px;
        max-height: 520px;
        overflow-y: auto;
        padding: 0 8px 0 0;
        scrollbar-color: #009dae #ededed;
        scrollbar-width: thin;
    }

    .rates::-webkit-scrollbar {
        width: 8px;
    }

    .rates::-webkit-scrollbar-track {
        border-radius: 99em;
        background: #ededed;
    }

    .rates::-webkit-scrollbar-thumb {
        border-radius: 99em;
        background: #009dae;
    }

    .rate {
        height: 72px;
        grid-template-columns: 88px 1fr;
        gap: 12px;
        padding: 6px;
        border: 1px solid #e6f2f3;
        border-radius: 8px;
        cursor: pointer;
        transition: transform .18s, box-shadow .18s, border-color .18s;
    }

    .rate:hover,
    .rate:focus-visible {
        transform: translateY(-2px);
        border-color: rgba(0,157,174,0.35);
        box-shadow: 0 10px 22px rgba(0,157,174,0.14);
    }

    .rate .photo {
        border-radius: 6px;
    }
}
</style>
