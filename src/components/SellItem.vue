<template>
    <div class="sellItem">
        <div class="jpy">
            <h3>日本</h3>
            <ul class="items">
                
               

                <li class="item">
                    <div class="image">
                        <img src="../assets/item_jpy-1.jpg" alt="">
                    </div>
                    <div class="text">
                        <p class="title">日本4G高速上網吃到飽SIM卡（台灣郵寄到府</p>
                        <p class="price">
                            <span>NT$</span>
                            207
                            <span>起</span>
                        </p>
                    </div>
                </li>
                <li class="item">
                    <div class="image">
                        <img src="../assets/item_jpy-1.jpg" alt="">
                    </div>
                    <div class="text">
                        <p class="title">日本4G高速上網吃到飽SIM卡（台灣郵寄到府</p>
                        <p class="price">
                            <span>NT$</span>
                            207
                            <span>起</span>
                        </p>
                    </div>
                </li>
                <li class="item">
                    <div class="image">
                        <img src="../assets/item_jpy-1.jpg" alt="">
                    </div>
                    <div class="text">
                        <p class="title">日本4G高速上網吃到飽SIM卡（台灣郵寄到府</p>
                        <p class="price">
                            <span>NT$</span>
                            207
                            <span>起</span>
                        </p>
                    </div>
                </li>


               
            </ul>
        </div>
    </div>
</template>
<script>



export default {
    name:'SellItem.vue',
    data:function(){
        return {
            
        }
    }
}
</script>

<style scoped>
h3 {padding: 0 25px;font: bold 25px/1 "微軟正黑體";letter-spacing: 5px;text-align: center;color: #009dae;}
.items { display: flex;  gap: 10px 10px; padding: 10px 20px 40px 20px; overflow-x: scroll;}
.item { flex-shrink: 0; width: 300px; border-radius: 10px; overflow: hidden; box-shadow: 0 10px 20px rgba(0,157,174,0.3);}
.image img { width: 100%;}
.text { padding: 5px ;}
.title { margin-bottom: 5px; font:16px/1.3 "微軟正黑體"; color: black;}
.price {font:bold 16px/1 "微軟正黑體" ; color: #009dae; text-align: right; letter-spacing: 1px; }

@media (min-width: 1024px) {
    h3 {
        padding: 0;
        text-align: left;
    }

    .items {
        display: grid;
        grid-template-columns: repeat(3, minmax(0, 1fr));
        gap: 18px;
        overflow: visible;
        padding: 16px 0 20px 0;
    }

    .item {
        width: auto;
        border-radius: 8px;
        box-shadow: 0 10px 22px rgba(0,157,174,0.16);
    }

    .image {
        aspect-ratio: 16 / 7;
        overflow: hidden;
    }

    .image img {
        width: 100%;
        height: 100%;
        object-fit: cover;
    }

    .text {
        padding: 12px;
    }
}
</style>./items.js
