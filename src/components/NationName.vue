<template>
    {{ nationName }}
</template>
<script>
export default {
    name:'NationName',
    props:{
        rate:[String]
    },
    computed:{
       nationName(){
        console.log(this.rate )
        if(this.rate=='usd'){
            return '美國'
        }else if(this.rate=='jpy'){
            return '日本'
        }else if(this.rate=='cny'){
            return '中國'
        }else if(this.rate=='hkd'){
            return '香港'
        }else if(this.rate=='eur'){
            return '歐洲'
        }else if(this.rate=='aud'){
            return '澳洲'
        }else if(this.rate=='cad'){
            return '加拿大'
        }else if(this.rate=='gbp'){
            return '英國'
        }else if(this.rate=='nzd'){
            return '紐西蘭'
        }else if(this.rate=='sgd'){
            return '新加坡'
        }else if(this.rate=='chf'){
            return '瑞士'
        }else if(this.rate=='sek'){
            return '瑞典'
        }else if(this.rate=='thb'){
            return '泰國'
        }else if(this.rate=='php'){
            return '菲律賓'
        }else if(this.rate=='idr'){
            return '印尼'
        }else if(this.rate=='krw'){
            return '韓國'
        }else if(this.rate=='vnd'){
            return '越南'
        }else if(this.rate=='myr'){
            return '馬來西亞'
        }
        
        return 'none'

        
        
       },

    },
}
</script>