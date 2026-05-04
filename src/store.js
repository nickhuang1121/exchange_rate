import { createStore } from "vuex";


import { initializeApp } from "firebase/app";
import { getFirestore, where } from "firebase/firestore";
import { collection, getDocs, query, orderBy, limit } from "firebase/firestore";


// TODO: Replace the following with your app's Firebase project configuration
// See: https://support.google.com/firebase/answer/7015592
const firebaseConfig = {
    apiKey: "AIzaSyBrCsnRqXFCgk2UStrxxwuJ95s0vv1YVTY",
    authDomain: "bank-rates-85116.firebaseapp.com",
    databaseURL: "https://bank-rates-85116-default-rtdb.firebaseio.com",
    projectId: "bank-rates-85116",
    storageBucket: "bank-rates-85116.appspot.com",
    messagingSenderId: "793492455119",
    appId: "1:793492455119:web:95e290fa618131dd5241ba",
    measurementId: "G-2NHJF24S4D"
};



const storeOptions = {
    state: {
        nationView: 'previewNationView',
        lastRateUpdateTime: '2024-02-23 05:34',
        rate: {
            bot: {
                id: 'bot',
                name: '台灣銀行',
                rate: {
                    buy: [
                        { name: "美金", id: "usd", rate: 31.21 },
                        { rate: 3.882, name: "港幣", id: "hkd" },
                        { id: "gbp", rate: 38.82, name: "英鎊" },
                        { name: "澳幣", rate: 20.25, id: "aud" },
                        { id: "cad", name: "加拿大幣", rate: 22.83 },
                        { rate: 22.94, name: "新加坡幣", id: "sgd" },
                        { id: "chf", name: "瑞士法郎", rate: 34.97 },
                        { name: "日圓", id: "jpy", rate: 0.2014 },
                        { id: "zar", name: "南非幣", rate: null },
                        { name: "瑞典幣", id: "sek", rate: 2.68 },
                        { name: "紐元", id: "nzd", rate: 18.84 },
                        { id: "thb", rate: 0.754, name: "泰幣" },
                        { name: "菲國比索", id: "php", rate: 0.4974 },
                        { name: "印尼幣", rate: 0.00168, id: "idr" },
                        { name: "歐元", rate: 33.45, id: "eur" },
                        { name: "韓元", id: "krw", rate: 0.022 },
                        { name: "越南盾", rate: 0.00104, id: "vnd" },
                        { id: "myr", rate: 5.62, name: "馬來幣" },
                        { id: "cny", name: "人民幣", rate: 4.289 },
                    ],
                    sell: [
                        { name: "美金", id: "usd", rate: 31.21 },
                        { rate: 3.882, name: "港幣", id: "hkd" },
                        { id: "gbp", rate: 38.82, name: "英鎊" },
                        { name: "澳幣", rate: 20.115, id: "aud" },
                        { id: "cad", name: "加拿大幣", rate: 22.83 },
                        { rate: 22.94, name: "新加坡幣", id: "sgd" },
                        { id: "chf", name: "瑞士法郎", rate: 34.97 },
                        { name: "日圓", id: "jpy", rate: 0.2014 },
                        { id: "zar", name: "南非幣", rate: null },
                        { name: "瑞典幣", id: "sek", rate: 2.68 },
                        { name: "紐元", id: "nzd", rate: 18.84 },
                        { id: "thb", rate: 0.754, name: "泰幣" },
                        { name: "菲國比索", id: "php", rate: 0.4974 },
                        { name: "印尼幣", rate: 0.00168, id: "idr" },
                        { name: "歐元", rate: 33.45, id: "eur" },
                        { name: "韓元", id: "krw", rate: 0.022 },
                        { name: "越南盾", rate: 0.00104, id: "vnd" },
                        { id: "myr", rate: 5.62, name: "馬來幣" },
                        { id: "cny", name: "人民幣", rate: 4.289 },
                    ]
                }
            },
            taishin: {
                id: 'taishin',
                name: '台新銀行',
                rate: {
                    buy: [
                        { name: "美金", id: "usd", rate: 31.21 },
                        { rate: 3.882, name: "港幣", id: "hkd" },
                        { id: "gbp", rate: 38.82, name: "英鎊" },
                        { name: "澳幣", rate: 20.25, id: "aud" },
                        { id: "cad", name: "加拿大幣", rate: 22.83 },
                        { rate: 22.94, name: "新加坡幣", id: "sgd" },
                        { id: "chf", name: "瑞士法郎", rate: 34.97 },
                        { name: "日圓", id: "jpy", rate: 0.2014 },
                        { id: "zar", name: "南非幣", rate: null },
                        { name: "瑞典幣", id: "sek", rate: 2.68 },
                        { name: "紐元", id: "nzd", rate: 18.84 },
                        { id: "thb", rate: 0.754, name: "泰幣" },
                        { name: "菲國比索", id: "php", rate: 0.4974 },
                        { name: "印尼幣", rate: 0.00168, id: "idr" },
                        { name: "歐元", rate: 33.45, id: "eur" },
                        { name: "韓元", id: "krw", rate: 0.022 },
                        { name: "越南盾", rate: 0.00104, id: "vnd" },
                        { id: "myr", rate: 5.62, name: "馬來幣" },
                        { id: "cny", name: "人民幣", rate: 4.289 },
                    ],
                    sell: [
                        { name: "美金", id: "usd", rate: 31.21 },
                        { rate: 3.882, name: "港幣", id: "hkd" },
                        { id: "gbp", rate: 38.82, name: "英鎊" },
                        { name: "澳幣", rate: 20.25, id: "aud" },
                        { id: "cad", name: "加拿大幣", rate: 22.83 },
                        { rate: 22.94, name: "新加坡幣", id: "sgd" },
                        { id: "chf", name: "瑞士法郎", rate: 34.97 },
                        { name: "日圓", id: "jpy", rate: 0.2014 },
                        { id: "zar", name: "南非幣", rate: null },
                        { name: "瑞典幣", id: "sek", rate: 2.68 },
                        { name: "紐元", id: "nzd", rate: 18.84 },
                        { id: "thb", rate: 0.754, name: "泰幣" },
                        { name: "菲國比索", id: "php", rate: 0.4974 },
                        { name: "印尼幣", rate: 0.00168, id: "idr" },
                        { name: "歐元", rate: 33.45, id: "eur" },
                        { name: "韓元", id: "krw", rate: 0.022 },
                        { name: "越南盾", rate: 0.00104, id: "vnd" },
                        { id: "myr", rate: 5.62, name: "馬來幣" },
                        { id: "cny", name: "人民幣", rate: 4.289 },
                    ]
                }
            },
        }
        ,
        allRate: [],
        cusRateId: 'usd',


    },
    getters: {
        nationsSort_sell_bestOne: function (state, getters) {
            let bestArray = [];
            let array = Object.values(getters.nationsSort_sell);


            let defaultRate = 99999;
            array.forEach(i => {
                let tempObj = {
                    id: '',
                    name: '',
                    bank: '',
                    bankId: '',
                    rate: defaultRate,
                };


                tempObj.id = i.id;
                tempObj.name = i.name;
                i.rates.forEach(data => {
                    // console.log(i.name, data.rate)
                    if (data.rate) {
                        if (data.rate < tempObj.rate) {
                            tempObj.bank = data.bank;
                            tempObj.bankId = data.id;
                            tempObj.rate = data.rate;
                        }

                    }
                });
                if (tempObj.rate != defaultRate) {
                    bestArray.push(tempObj);
                }


            })
            return bestArray;
        },
        nationsSort_buy_bestOne: function (state, getters) {
            let bestArray = [];
            let array = Object.values(getters.nationsSort_buy);
            let defaultRate = 0;
            array.forEach(i => {
                let tempObj = {
                    id: '',
                    name: '',
                    bankId: '',
                    bank: '',
                    rate: defaultRate,
                };


                tempObj.id = i.id;
                tempObj.name = i.name;
                i.rates.forEach(data => {
                    // console.log(i.name, data.rate)
                    if (data.rate) {
                        if (data.rate > tempObj.rate) {
                            tempObj.bank = data.bank;
                            tempObj.bankId = data.id;
                            tempObj.rate = data.rate;
                        }

                    }
                });
                if (tempObj.rate != defaultRate) {
                    bestArray.push(tempObj);
                }


            })
            return bestArray;
        },
        nationsSort_buy: function (state) {
            let buyArray = {}
            let array = Object.values(state.rate)
            array.forEach(i => {
                let bankId = i.id;
                let bankName = i.name;

                i.rate.buy.forEach(buy => {
                    if (buy.rate !== null) {
                        let buyId = buy.id;
                        let buyName = buy.name;
                        if (buyArray[buyId] == undefined) {
                            buyArray[buyId] = {
                                id: buyId,
                                name: buyName,
                                rates: [{ bank: bankName, id: bankId, rate: buy.rate }]
                            }
                        } else {
                            buyArray[buyId].rates.push({ bank: bankName, id: bankId, rate: buy.rate })
                        }
                    }

                });


            });
            return buyArray;

        },
        nationsSort_sell: function (state) {
            let sellArray = {}
            let array = Object.values(state.rate)
            array.forEach(i => {
                let bankId = i.id;
                let bankName = i.name;
                i.rate.sell.forEach(sell => {
                    if (sell.rate !== null) {
                        let sellId = sell.id;
                        let sellName = sell.name;
                        if (sellArray[sellId] == undefined) {
                            sellArray[sellId] = {
                                id: sellId,
                                name: sellName,
                                rates: [{ bank: bankName, id: bankId, rate: sell.rate }]
                            }
                        } else {
                            sellArray[sellId].rates.push({ bank: bankName, id: bankId, rate: sell.rate })
                        }
                    }


                });


            })
            return sellArray;
        },
        test: function (state) {
            return state.allRate
        },
        historyNationSort_sell: function (state) {

            return state.allRate

        },
        historySellPiece: function (state) {
            //console.log('toPiece');
            let pieceRate = [];
            let tempObject = {
                rateId: '',
                rateName: '',
                bankId: '',
                bankName: '',
                rate: '',
                time: '',
                type: ''
            };

            state.allRate.forEach(data => {
                Object.values(data).forEach(data => {

                    tempObject.bankId = data.id;
                    tempObject.bankName = data.name;
                    tempObject.time = data.time;
                    data.rate.sell.forEach(data => {
                        tempObject.type = 'sell';
                        tempObject.rate = data.rate;
                        tempObject.rateId = data.id;
                        tempObject.rateName = data.name;

                        pieceRate.push(JSON.parse(JSON.stringify(tempObject)));

                    })
                })



            })
            //console.log(tempObject)
            return pieceRate
        },
        historyBuyPiece: function (state) {
            //console.log('toPiece');
            let pieceRate = [];
            let tempObject = {
                rateId: '',
                rateName: '',
                bankId: '',
                bankName: '',
                rate: '',
                time: '',
                type: ''
            };

            state.allRate.forEach(data => {
                Object.values(data).forEach(data => {

                    tempObject.bankId = data.id;
                    tempObject.bankName = data.name;
                    tempObject.time = data.time;
                    data.rate.buy.forEach(data => {
                        tempObject.type = 'buy';
                        tempObject.rate = data.rate;
                        tempObject.rateId = data.id;
                        tempObject.rateName = data.name;

                        pieceRate.push(JSON.parse(JSON.stringify(tempObject)));

                    })
                })



            })
            //console.log(tempObject)
            return pieceRate
        },


    },
    mutations: {
        updataAllRate: function (state, payload) {
            state.allRate = payload;
            // console.log('state.allRate', state.allRate)
        },
        updataRate: function (state, payload) {
            state.rate = payload;

        },
        updateTime: function (state, payload) {
            state.lastRateUpdateTime = payload;
        },
        timestampToTime(state, timestamp) {

            var date = new Date(timestamp);
            let Y = date.getFullYear();
            var M = date.getMonth() + 1;
            var D = date.getDate();
            var h = date.getHours();
            var m = date.getMinutes()
            let s = date.getSeconds()
            state.lastRateUpdateTime = `${Y}年${M}月${D}日-${h}點${m}分${s}秒`;
        },

    },
    actions: {
        async loadFirebaseNewLastOne(store) {
            // Initialize Firebase
            const app = initializeApp(firebaseConfig);
            // Initialize Cloud Firestore and get a reference to the service
            const db = getFirestore(app);

            const citiesRef = collection(db, "bank");
            const q = query(citiesRef, orderBy("time", "desc"), limit(1)); //降序，新的先抓
            //console.log(q)
            const querySnapshot = await getDocs(q);

            querySnapshot.forEach((doc) => {

                store.commit('updataRate', doc.data().data);
                store.commit('timestampToTime', parseInt(doc.data().time))
            });



        },
        async loadFirebaseAllRate(store) {
            // Initialize Firebase
            const app = initializeApp(firebaseConfig);
            // Initialize Cloud Firestore and get a reference to the service
            const db = getFirestore(app);

            const citiesRef = collection(db, "bank");
            const fiveDatsAgo = 86400000 * 5; //一天的微秒 乘 5天


            const q = query(citiesRef, where('time', '>', Date.now() - fiveDatsAgo), orderBy("time", "desc"), limit(20)); //降序，新的先抓
            //抓取五天內資料
            const querySnapshot = await getDocs(q);
            let array = [];

            // console.log('現在timeMap', Date.now())

            querySnapshot.forEach((doc) => {
                let temp = doc.data().data;
                Object.values(temp).forEach(data => {
                    //console.log(data)
                    data.time = parseInt(doc.data().time);
                })
                //temp.time = parseInt(doc.data().time)
                array.push(temp)
                //store.commit('timestampToTime', parseInt(doc.data().time))
            });
            //console.log(array.length, '筆')
            store.commit('updataAllRate', array);


        },
    }
};

export default createStore(storeOptions);