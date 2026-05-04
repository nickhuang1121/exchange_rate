<template>
    <article class="userInput" ref="input">
        <select name="" id="" v-model="type">
            <option value="">請選擇</option>
            <option v-for="(data,idx) in $store.getters['nationsSort_sell_bestOne']" :key="idx" :value="data.id">
            {{ data.name }}
            </option>
        </select>
        <input type="text" inputmode="decimal" aria-label="外幣金額" v-model="cangeMoney">
    </article>
    <article class="output">
        <p class="output_text">
            大約需要
            <span class="output_content">
                {{ exportNtdMoney }} 
            </span>
            新台幣
        </p>
        
       
        <p class="output_text"></p>
    </article>
</template>

<script>
export default {
    name:'ForeginToNtd',
    data:function(){
        return {
            money:10000,
            type:this.defaultValue,
        }
    },
    props:{
        defaultValue:[String]
    },
    computed:{
        cangeMoney:{
                get(){
                    return this.money
                },
                set(newValue){
                    if(isNaN(Number(newValue))){
                        this.$refs.input.classList.add('wrong');
                    }else{
                        this.money = Number(newValue);
                        this.$refs.input.classList.remove('wrong');

                        
                    }
                }
        },
        exportNtdMoney(){
            let dates = this.$store.getters['nationsSort_sell_bestOne'];
            let money = 0;
            dates.forEach(date => {
                if(date.id == this.type){
                    money=Math.round(date.rate * this.money)
                }
            });

            return money 
        }
        
    }
}
</script>

<style scoped>
.userInput {position: relative; display: grid; grid-template-columns: minmax(108px, 36%) minmax(0, 1fr); margin-bottom: 20px; padding: 0 var(--detail-gutter, 24px);}
.userInput select { padding: 10px ;font:bold 20px/1 "微軟正黑體" ; letter-spacing: 2px; color: white; border-radius: 99em 0 0 99em; background: #009dae;}
.userInput input { padding: 10px ;font:20px/1 "微軟正黑體" ; letter-spacing: 2px; color: black; background: #efefef; border-radius:0 99em 99em 0;}
.userInput.wrong input { position: relative; border:3px red solid}
.userInput.wrong::after  {content: "請輸入數字"; display: block; position: absolute; top: 10px; right: 30px; font:14px/1 "微軟正黑體"; color: red; z-index: 10;}

.output {
    padding: 8px var(--detail-gutter, 24px) 18px var(--detail-gutter, 24px);
}

.output_content {
    display: inline-block;
    font: bold 44px/1 "微軟正黑體";
    letter-spacing: 1px;
    text-align: center;
    color: #009dae;
    transform: translateY(2px);
    overflow-wrap: anywhere;
}
.output_text {font: bold 20px/1 "微軟正黑體";
    display: flex;
    flex-wrap: wrap;
    align-items: baseline;
    gap: 8px 12px;
    letter-spacing: 2px;
    line-height: 1.25;
    text-align: left;
    color: #000;}

@media (min-width: 1024px) {
    .userInput,
    .output {
        width: calc(100% - (var(--detail-gutter, 56px) * 2));
        max-width: 1068px;
        margin-left: auto;
        margin-right: auto;
    }

    .userInput {
        grid-template-columns: 150px minmax(0, 1fr);
        padding: 0;
    }

    .output {
        padding: 8px 0 18px 0;
    }

    .userInput select,
    .userInput input {
        min-height: 48px;
        font-size: 18px;
    }

    .userInput select {
        border-radius: 8px 0 0 8px;
    }

    .userInput input {
        border-radius: 0 8px 8px 0;
    }

    .userInput.wrong::after {
        right: 14px;
    }

    .output_text {
        text-align: left;
    }

    .output_content {
        font-size: 46px;
    }
}
</style>
