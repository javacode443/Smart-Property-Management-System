// pages/edit/edit.js
const {
detail,
option,
update,
add,
list,
follow,
faceMatch,
session,
rubbish,
baiduIdentify
} = require("../../api/index.js")

const des = require('../../utils/des.js')
const utils = require("../../utils/index.js")

Page({

/**
* 页面的初始数据
*/
data: {
    imgIcon: "../../static/upload.png",
editStatus: false,
baseURL:'',
sessionReadArr:[],

detailList: null,
id: "",
cross:"",
ruleForm:{},
userid:getApp().globalData.userInfo.id,
userInfo:getApp().globalData.userInfo,
ro:{
},

fangwumingcheng:"",
fangwumianji:"",
fangwuchaoxiang:"",
loudong:"",
danyuan:"",
    zhanghaoIndex: null,
    zhanghaoList: [],
xingming:"",
shouji:"",
},


/**
* 生命周期函数--监听页面加载
*/
async onLoad(options) {
let userid
if (options.id) {
this.setData({
editStatus: true
})


}
if(!this.data.userid){
let nowTable = wx.getStorageSync("nowTable");
const res = await session(nowTable)
getApp().globalData.userInfo=res?.data
userid = res?.data.id
}
let baseURL =wx.getStorageSync('baseURL') + '/'
const id = getApp().globalData.detailId
this.setData({
userid,
refid:id,
baseURL
})
//人脸识别
const zhanghaores = await option('yonghu/zhanghao')
    zhanghaores.data.unshift('请选择账号')
this.setData({
    zhanghaoList: zhanghaores.data
})


let  ro=this.data.ro
if(options?.cross){
var obj = wx.getStorageSync('crossObj');

for (var o in obj){

if(o=='fangwumingcheng'){
            this.setData({
                            fangwumingcheng: obj[o],
        })
        ro.fangwumingcheng = true;
    continue;
}else{
    }


if(o=='fangwumianji'){
            this.setData({
                            fangwumianji: obj[o],
        })
        ro.fangwumianji = true;
    continue;
}else{
    }


if(o=='fangwuchaoxiang'){
            this.setData({
                            fangwuchaoxiang: obj[o],
        })
        ro.fangwuchaoxiang = true;
    continue;
}else{
    }


if(o=='loudong'){
            this.setData({
                            loudong: obj[o],
        })
        ro.loudong = true;
    continue;
}else{
    }


if(o=='danyuan'){
            this.setData({
                            danyuan: obj[o],
        })
        ro.danyuan = true;
    continue;
}else{
    }


if(o=='zhanghao'){
            this.setData({
                            zhanghao: obj[o],
        })
        ro.zhanghao = true;
    continue;
}else{
    }


if(o=='xingming'){
            this.setData({
                            xingming: obj[o],
        })
        ro.xingming = true;
    continue;
}else{
    }


if(o=='shouji'){
            this.setData({
                            shouji: obj[o],
        })
        ro.shouji = true;
    continue;
}else{
    }

}
let  statusColumnName=wx.getStorageSync('statusColumnName');
statusColumnName=statusColumnName.replace('[',"").replace(']',"");
this.setData({
ro,
cross:options?.cross,
statusColumnName
})
}

if(id){
// 如果上一级页面传递了id，获取改id数据信息
const   data=getApp().globalData.detailList
    zhanghaores.data.map((item, index) => {
    if (item == data.zhanghao) {
        this.setData({
                zhanghaoIndex: index,
                zhanghao: item
        })
                                                                                                                                                            this.getfollow("yonghu","zhanghao",item,"xingming")
                                                this.getfollow("yonghu","zhanghao",item,"shouji")
                        }else if (this.data.zhanghaoList.length == 1) {
        this.setData({
                zhanghaoIndex: 0,
                zhanghao: v
        })
    }
})




const url = wx.getStorageSync("baseURL") + "/"
const detailList = data
let  objtemp= {
detailList,
        fangwumingcheng: data.fangwumingcheng,
        fangwumianji: data.fangwumianji,
        fangwuchaoxiang: data.fangwuchaoxiang,
        loudong: data.loudong,
        danyuan: data.danyuan,
        zhanghao: data.zhanghao,
}
this.setData(objtemp);

//ss读取
        let h = this.data
        let c = this.data
this.setData({
});

}else {
this.setData({
})
}



// ss读取
let sessionReadArr=[]

this.setData({
cross:options?.cross,
ro,
id,
sessionReadArr

})



},

getUUID () {
return new Date().getTime();
},
onUnload: function () {
console.log('页面被卸载，执行销毁操作');
},
onShow() {








},





















































async getfollow(refTable, refColumn, refColumnValue, suiColumnName) {
const {
    data
} = await follow(`${refTable}/${refColumn}`, refColumnValue)
let tempObj = {};
tempObj[suiColumnName] = data[suiColumnName];
this.setData(tempObj);
},

async zhanghaoChange(e) {
const selectedIndex = e.detail.value;
let  zhanghao=this.data.zhanghaoList[selectedIndex]
this.setData({
    zhanghaoIndex: selectedIndex,
    zhanghao
});
const {
data
} = await follow('yonghu/zhanghao', zhanghao)
    if(data.xingming){
        this.setData({
                xingming:data.xingming
        })
    }
    if(data.shouji){
        this.setData({
                shouji:data.shouji
        })
    }

},






















async submit() {
let that = this
var query = wx.createSelectorQuery();















const baseURL = wx.getStorageSync('baseURL') + "/"
const regex = new RegExp(baseURL, "g");
const obj={
fangwumingcheng: this.data. fangwumingcheng,
fangwumianji: this.data. fangwumianji,
fangwuchaoxiang: this.data. fangwuchaoxiang,
loudong: this.data. loudong,
danyuan: this.data. danyuan,
zhanghao: this.data. zhanghao,
xingming: this.data. xingming,
shouji: this.data. shouji,
}
const detailId= getApp().globalData.detailId
const tableName= `fangwuxinxi`

//跨表计算判断
var obj2;
var  ruleForm=obj
obj2 = ruleForm
this.data.refid==""? ruleForm['refid']= getApp().globalData.detailId:""
ruleForm['userid']=getApp().globalData.userInfo.id
var userInfo=getApp().globalData.userInfo


const sessionReadArr=this.data.sessionReadArr
const phonePattern = /^\(?\d{3}\)?[-.\s]?\d{3}[-.\s]?\d{4}$/;
const mobilePattern = /^(?:\+?86)?1[3-9]\d{9}$/;
const emailPattern = /^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/;
const idPattern = /^[1-9]\d{5}(18|19|20)\d{2}(0[1-9]|1[0-2])(0[1-9]|[1-2]\d|3[0-1])\d{3}[\dxX]$/;
const urlPattern = /^(http|https):\/\/[\w\-]+(\.[\w\-]+)+[/#?]?.*$/;

if(!this.data.fangwumingcheng ){
wx.showToast({
    icon: "none",
    title: `房屋名称不能为空`,
})
return
}














































if(!this.data.zhanghao ){
wx.showToast({
    icon: "none",
    title: `账号不能为空`,
})
return
}






if(this.data.zhanghaoList[this.data.zhanghaoIndex]==undefined ){
wx.showToast({
icon: "none",
title: `账号不能为空`,
})
return
}















const valueshouji = this.data.shouji;

if (!mobilePattern.test(valueshouji)) {
wx.showToast({
icon: "none",
title: `手机应输入手机格式`,
})
return
}










//更新跨表属性
var crossuserid;
var crossrefid;
var crossoptnum;

if(this.data.cross) {
wx.setStorageSync('crossCleanType', true);
var statusColumnName = wx.getStorageSync('statusColumnName');
var statusColumnValue = wx.getStorageSync('statusColumnValue');
if (statusColumnName != '') {
obj2 = wx.getStorageSync('crossObj');
if (!statusColumnName.startsWith("[")) {
for (var o in obj2) {
if (statusColumnName.includes(o)){
    obj2[o] = statusColumnValue;
}

}
var table = wx.getStorageSync('crossTable');
await update(table, obj2)
} else {

crossuserid =getApp().globalData.userInfo.id
crossrefid =  this.data.id
crossoptnum = wx.getStorageSync('statusColumnName');
crossoptnum = crossoptnum.replace(/\[/, "").replace(/\]/, "");
}
}
}
this.data.cross ? (crossrefid = this.data.id, crossuserid =this.data.userid) : ""

if(crossrefid && crossuserid) {
ruleForm['crossuserid'] = this.data.userid
ruleForm['crossrefid'] =this.data.id

this.setData({
ruleForm
})
let params = {
page: 1,
limit: 10,
crossuserid: crossuserid,
crossrefid: crossrefid,
}
const tips = wx.getStorageSync('tips')
let corssRes = await list(`fangwuxinxi`, params)
crossoptnum = wx.getStorageSync('statusColumnName');
crossoptnum = crossoptnum.match(/\d+/g);
if (corssRes.data.total >= parseInt(crossoptnum)) {
wx.showToast({
icon: "none",
title: tips,
})
wx.removeStorageSync('crossCleanType');
return ;
}
else {


//跨表计算









if (ruleForm.id ) {
await update(`fangwuxinxi`, ruleForm)
}
else {
await add(`fangwuxinxi`, ruleForm)
}
}


}
else {


//跨表计算
if (ruleForm.id || this.data.editStatus) {
this.data.editStatus?ruleForm['id']= getApp().globalData.detailId:""
await update(`fangwuxinxi`, ruleForm)
}
else {
await add(`fangwuxinxi`, ruleForm)
}
}
getApp().globalData.editorContent=''
wx.showToast({
title: '提交成功',
icon: "none"
})
const preId = getApp().globalData.detailId

if(table){
let res = await detail(table, preId)
if(res.code==0){
getApp().globalData.detailList = res.data
}

}



wx.navigateBack({
delta: 1,
complete: () => {
// 触发事件通知，传递需要更新的数据
const pages = getCurrentPages();
if (pages.length >= 1) {
const prePage = pages[pages.length - 1];
prePage.onLoad(); //
}
}
})













},
onHide() {

},

/**
* 生命周期函数--监听页面卸载
*/
onUnload() {

},


/**
* 页面相关事件处理函数--监听用户下拉动作
*/
onPullDownRefresh() {

},

/**
* 页面上拉触底事件的处理函数
*/
onReachBottom() {

},

/**
* 用户点击右上角分享
*/
onShareAppMessage() {

}
})