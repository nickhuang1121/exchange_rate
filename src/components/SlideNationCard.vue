<template>
<article class="slideCard" :class="{ 'has-prev': canPrev, 'has-next': canNext }">
        <button
            class="slideButton slideButtonPrev"
            type="button"
            aria-label="上一個幣別"
            :disabled="!canPrev"
            @click="moveBy(-1)"
        >
            <span aria-hidden="true">‹</span>
        </button>
        <section
            class="slideCard_inner"
            ref="slideCard"
            :class="{ dragging: isDragging }"
            @scroll="scroll"
            @wheel="handleWheel"
            @pointerdown="startDrag"
            @pointermove="dragCard"
            @pointerup="stopDrag"
            @pointercancel="stopDrag"
            @click="handleSlideClick"
            @dragstart.prevent
        >
            <div
                v-for="(data, id, idx) in $store.getters['nationsSort_sell']"
                class="card"
                :class="id"
                :data-currency="id"
                :key="idx"
                role="button"
                tabindex="0"
                :aria-label="`查看${data.name}匯率詳情`"
                @keydown.enter="openNation(id)"
                @keydown.space.prevent="openNation(id)"
            >
                <span class="nationName">
                    <NationName :rate="id"></NationName>
                </span>
                
                <transition>
                <div class="text" v-show="isDesktop || idx == nowVisibleNumber">
                    <h3>{{ data.name }}</h3>
                <p class="bank" v-for="(rate, idx) in data.rates" :key="idx" :data-bankid="rate.id" v-show="rate.rate">
                    {{ rate.bank }}{{ rate.rate }}</p>
                </div>
                </transition>
            </div>
            <div class="card end">
                陸續增加中...
            </div>
            

        </section>
        <button
            class="slideButton slideButtonNext"
            type="button"
            aria-label="下一個幣別"
            :disabled="!canNext"
            @click="moveBy(1)"
        >
            <span aria-hidden="true">›</span>
        </button>
        <nav class="navSlide">
            <ul class="navSlideCard">
                <li
                    v-for="(data, id, idx) in $store.getters['nationsSort_buy']"
                    :data-currency="id"
                    :key="idx"
                    :class="{active:nowVisibleNumber == idx}"
                    role="button"
                    tabindex="0"
                    :aria-label="`切換到${data.name}`"
                    @click="goTo(idx)"
                    @keydown.enter="goTo(idx)"
                    @keydown.space.prevent="goTo(idx)"
                >
                <span>{{ data.name }}</span>
            </li>
            </ul>
        </nav>
    </article>
</template>
<script>
import NationName from './NationName.vue';

export default  {
    name:'SlideNationCard',
    data:function(){
        return {
            blockW:270,
            nowVisibleNumber:0,
            isDragging: false,
            startX: 0,
            scrollStart: 0,
            wasDragged: false,
            canPrev: false,
            canNext: false,
            wheelTime: 0,
            isDesktop: false,
            ignoreClick: false,
            pointerCurrencyId: null,

        }
    },
    components:{NationName}
    ,
    methods:{
        scroll(){
            if (!this.$refs.slideCard) return;

            const slideCard = this.$refs.slideCard;
            const lastIndex = Math.max(this.nationLength() - 1, 0);

            this.nowVisibleNumber = Math.min(Math.round(slideCard.scrollLeft / this.blockW), lastIndex);
            this.updateButtonState();
        },
        handleWheel(event){
            if (!this.$refs.slideCard) return;

            const delta = Math.abs(event.deltaX) > Math.abs(event.deltaY) ? event.deltaX : event.deltaY;
            const direction = delta > 0 ? 1 : -1;
            const lastIndex = Math.max(this.nationLength() - 1, 0);
            const targetIndex = Math.max(0, Math.min(this.nowVisibleNumber + direction, lastIndex));
            const now = Date.now();

            if (Math.abs(delta) < 8) return;
            if (targetIndex === this.nowVisibleNumber) return;

            event.preventDefault();

            if (now - this.wheelTime < 220) return;

            this.wheelTime = now;
            this.goTo(targetIndex);
        },
        startDrag(event){
            const targetCard = event.target.closest ? event.target.closest('.card:not(.end)') : null;
            this.pointerCurrencyId = targetCard ? targetCard.dataset.currency : null;

            if (event.pointerType === 'touch') return;
            if ((event.pointerType === 'mouse' && event.button !== 0) || !this.$refs.slideCard) return;

            if (this.$refs.slideCard.setPointerCapture) {
                this.$refs.slideCard.setPointerCapture(event.pointerId);
            }

            this.isDragging = true;
            this.wasDragged = false;
            this.startX = event.pageX;
            this.scrollStart = this.$refs.slideCard.scrollLeft;
        },
        dragCard(event){
            if (!this.isDragging || !this.$refs.slideCard) return;

            event.preventDefault();

            const moveDistance = event.pageX - this.startX;

            if (Math.abs(moveDistance) > 5) {
                this.wasDragged = true;
            }

            this.$refs.slideCard.scrollLeft = this.scrollStart - moveDistance * 1.15;
        },
        stopDrag(event){
            if (!this.isDragging || !this.$refs.slideCard) return;

            if (event && this.$refs.slideCard.hasPointerCapture && this.$refs.slideCard.hasPointerCapture(event.pointerId)) {
                this.$refs.slideCard.releasePointerCapture(event.pointerId);
            }

            this.isDragging = false;

            if (this.wasDragged) {
                this.ignoreClick = true;
                window.setTimeout(() => {
                    this.wasDragged = false;
                    this.ignoreClick = false;
                    this.pointerCurrencyId = null;
                }, 160);
            }
        },
        handleSlideClick(event){
            const targetCard = event.target.closest ? event.target.closest('.card:not(.end)') : null;
            const currencyId = targetCard ? targetCard.dataset.currency : this.pointerCurrencyId;

            this.pointerCurrencyId = null;

            if (!currencyId) return;

            this.openNation(currencyId);
        },
        openNation(id){
            if (this.wasDragged || this.ignoreClick) {
                this.wasDragged = false;
                return;
            }

            this.$store.state['nationView'] = 'singleNationView';
            this.$store.state['cusRateId']= id;
        },
        moveBy(direction){
            const lastIndex = Math.max(this.nationLength() - 1, 0);
            const targetIndex = Math.max(0, Math.min(this.nowVisibleNumber + direction, lastIndex));

            this.goTo(targetIndex);
        },
        goTo(idx){
            if (!this.$refs.slideCard) return;

            this.$refs.slideCard.scrollTo({
                left: idx * this.blockW,
                behavior: 'smooth'
            });
        },
        updateBlockW(){
            if (!this.$refs.slideCard) return;

            this.updateDisplayMode();

            const card = this.$refs.slideCard.querySelector('.card:not(.end)');
            const gap = parseFloat(window.getComputedStyle(this.$refs.slideCard).columnGap) || 0;

            if (card) {
                this.blockW = card.offsetWidth + gap;
            }

            this.updateButtonState();
        },
        updateButtonState(){
            if (!this.$refs.slideCard) return;

            const slideCard = this.$refs.slideCard;
            const lastIndex = Math.max(this.nationLength() - 1, 0);
            const lastCurrencyLeft = lastIndex * this.blockW;

            this.canPrev = slideCard.scrollLeft > 2;
            this.canNext = slideCard.scrollLeft < lastCurrencyLeft - 2;
        },
        nationLength(){
            return Object.keys(this.$store.getters['nationsSort_sell']).length;
        },
        updateDisplayMode(){
            this.isDesktop = window.matchMedia('(min-width: 1024px)').matches;
        },
        cnangeNav(){}
    },
    computed:{
        
    },
    mounted(){
        this.$nextTick(this.updateBlockW);
        window.addEventListener('resize', this.updateBlockW);
    },
    beforeUnmount(){
        window.removeEventListener('resize', this.updateBlockW);
    }

}
</script>

<style scoped>


.slideCard {
    position: relative;
    display: block;
    padding: 10px 0;
    width: 100%;
}

.slideCard::before,
.slideCard::after {
    content: "";
    display: none;
    position: absolute;
    top: 10px;
    width: 54px;
    height: 450px;
    pointer-events: none;
    z-index: 12;
}

.slideCard::before {
    left: 0;
    background: linear-gradient(90deg, #fff, rgba(255,255,255,0));
}

.slideCard::after {
    right: 0;
    background: linear-gradient(270deg, #fff, rgba(255,255,255,0));
}

.slideCard.has-prev::before,
.slideCard.has-next::after {
    display: block;
}

.slideCard_inner {
    position: relative;
    display: flex;
    overflow-x: scroll;
    padding: 10px 30px 50px 30px;
    /* width: calc(100% + 30px); */
    gap: 20px;
    transform: translateX(0px);
    z-index: 10;
    cursor: grab;
    scroll-behavior: smooth;
    scroll-padding-left: 30px;
    scroll-snap-type: x mandatory;
    scrollbar-color: #009dae #ededed;
    scrollbar-width: thin;
    overscroll-behavior-inline: contain;
    touch-action: pan-x pan-y;
    user-select: none;
    -webkit-overflow-scrolling: touch;
}

.slideCard_inner.dragging {
    cursor: grabbing;
    scroll-snap-type: none;
}

.slideCard_inner::-webkit-scrollbar {
    height: 8px;
}

.slideCard_inner::-webkit-scrollbar-track {
    border-radius: 99em;
    background: #ededed;
}

.slideCard_inner::-webkit-scrollbar-thumb {
    border-radius: 99em;
    background: #009dae;
}
.navSlide {
    position: relative;
    z-index: 10;
}

.slideButton {
    position: absolute;
    top: 235px;
    z-index: 20;
    display: flex;
    align-items: center;
    justify-content: center;
    width: 44px;
    height: 44px;
    border-radius: 99em;
    font: bold 38px/1 Arial, sans-serif;
    color: #009dae;
    background: rgba(255,255,255,0.95);
    box-shadow: 0 10px 25px rgba(0,157,174,0.28);
    cursor: pointer;
    transition: opacity .2s, transform .2s, box-shadow .2s;
}

.slideButton:hover {
    transform: translateY(-2px);
    box-shadow: 0 14px 30px rgba(0,157,174,0.36);
}

.slideButton:disabled {
    opacity: 0;
    pointer-events: none;
}

.slideButtonPrev {
    left: 8px;
}

.slideButtonNext {
    right: 8px;
}

.card.usd {background: url(../assets/nation_usd.jpg) top center no-repeat ;}
.card.jpy {background: url(../assets/nation_jpy.jpg) top center no-repeat;}
.card.cny {background: url(../assets/nation_cny.jpg) top center no-repeat;}
.card.hkd {background: url(../assets/nation_hkd.jpg) top center no-repeat;}
.card.gbp {background: url(../assets/nation_gbp.jpg) top center no-repeat;}
.card.aud {background: url(../assets/nation_aud.jpg) top center no-repeat;}
.card.cad {background: url(../assets/nation_cad.jpg) top center no-repeat;}
.card.sgd {background: url(../assets/nation_sgd.jpg) top center no-repeat;}
.card.chf {background: url(../assets/nation_chf.jpg) top center no-repeat;}
.card.zar {background: url(../assets/nation_zar.jpg) top center no-repeat;}
.card.sek {background: url(../assets/nation_sek.jpg) top center no-repeat;}
.card.nzd {background: url(../assets/nation_nzd.jpg) top center no-repeat;}
.card.thb {background: url(../assets/nation_thb.jpg) top center no-repeat;}
.card.php {background: url(../assets/nation_php.jpg) top center no-repeat;}
.card.idr {background: url(../assets/nation_idr.jpg) top center no-repeat;}
.card.eur {background: url(../assets/nation_eur.jpg) top center no-repeat;}
.card.krw {background: url(../assets/nation_krw.jpg) top center no-repeat;}
.card.vnd {background: url(../assets/nation_vnd.jpg) top center no-repeat;}
.card.myr {background: url(../assets/nation_myr.jpg) top center no-repeat;}


.slideCard_inner .card {
    position: relative;
    flex-shrink: 0;
    flex-grow: 0;
    scroll-snap-align: start;
    width: 250px;
    height: 450px;
    border-radius: 50px;
    background-size: cover;
    overflow: hidden;
    box-shadow: 0 20px 30px rgba(0,157,174,0.5);
    cursor: pointer;
    transition: transform .18s, box-shadow .18s;
}
.slideCard_inner .card:not(.end):hover,
.slideCard_inner .card:not(.end):focus-visible {
    transform: translateY(-4px);
    box-shadow: 0 24px 34px rgba(0,157,174,0.42);
}
.slideCard_inner .card:focus-visible {
    outline: 4px solid rgba(0,157,174,0.28);
    outline-offset: 4px;
}
.slideCard_inner.dragging .card {
    cursor: grabbing;
}
.nationName { position: absolute; top: 20px; right: 20px; width: 60px; font:60px/1.1em "微軟正黑體"; color: rgba(255,255,255,0.25);}

.slideCard_inner .card.end {
    padding: 10px 100px;
    font:30px/1.6em "微軟正黑體";
    color: #eee;
    box-shadow: 0 10px 20px rgba(0,0,0,0.25),inset 0px 0px 10px rgba(0,0,0,0.1);
    cursor: default;
}
.text { display: flex; flex-wrap: wrap; align-content: flex-end; padding: 20px; width: 100%; height: 100%; text-shadow: 0 0 5px rgba(0,157,174,1); background: linear-gradient(180deg,rgba(0,157,174,0),rgba(0,157,174,0.75));}
.text h3 { margin-bottom: 20px; flex-shrink: 0; flex-grow: 0; width: 100%;  font:bold 30px/1em "微軟正黑體"; color: white; letter-spacing: 2px;}
.text .bank {  margin-bottom: 20px;  width: 100%;font:16px/1em "微軟正黑體"; color: white;letter-spacing: 2px;}

.navSlideCard { display: flex; justify-content: center;gap: 5px;}
.navSlideCard li { display: inline-block; width: 14px; height: 14px; border-radius: 99em; background: #dedede; cursor: pointer;}
.navSlideCard li span { display: none;}
.navSlideCard li.active { background: #009dae; width: auto;}
.navSlideCard li.active span { display: block; padding: 1px 5px; font:12px/12px "微軟正黑體"; color: white;}


.v-enter-active,.v-leave-active { transition: opacity 1s;}
.v-enter-from,.v-leave-to { opacity: 0;}
.v-enter-to,.v-leave-from{ opacity:1 ;}

@media (min-width: 1024px) {
    .slideCard {
        padding-top: 0;
    }

    .slideCard::before,
    .slideCard::after {
        top: 0;
        width: 70px;
        height: 360px;
    }

    .slideCard_inner {
        padding: 0 42px 22px 42px;
        gap: 18px;
        scroll-padding-left: 42px;
    }

    .slideButton {
        top: 154px;
        width: 48px;
        height: 48px;
    }

    .slideButtonPrev {
        left: 6px;
    }

    .slideButtonNext {
        right: 6px;
    }

    .slideCard_inner .card {
        width: 220px;
        height: 360px;
        border-radius: 28px;
        box-shadow: 0 14px 26px rgba(0,157,174,0.28);
    }

    .nationName {
        top: 16px;
        right: 16px;
        width: 54px;
        font-size: 54px;
    }

    .text {
        padding: 18px;
    }

    .text h3 {
        margin-bottom: 16px;
        font-size: 26px;
    }

    .text .bank {
        margin-bottom: 14px;
        font-size: 14px;
    }

    .navSlide {
        margin-top: 4px;
    }

    .navSlideCard {
        justify-content: flex-start;
        padding-left: 42px;
        padding-right: 42px;
        flex-wrap: wrap;
    }
}
</style>
