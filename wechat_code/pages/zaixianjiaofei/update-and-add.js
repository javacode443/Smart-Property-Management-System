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

jiaofeibianhao:"",
    zhanghaoIndex: null,
    zhanghaoList: [],
xingming:"",
    jiaofeileixingList:"物业费,车位管理费,维修费".split(','),
    jiaofeileixingIndex:null,
jiaofeijine:"",
beizhu:"",
fabushijian:"请选择时间",
showfabushijian:false,
yuangongzhanghao:"",
yuangongxingming:"",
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
this.setData({
    jiaofeileixingList:  "物业费,车位管理费,维修费".split(',')
})



let  ro=this.data.ro
if(options?.cross){
var obj = wx.getStorageSync('crossObj');

for (var o in obj){

if(o=='jiaofeibianhao'){
            this.setData({
                            jiaofeibianhao: obj[o],
        })
        ro.jiaofeibianhao = true;
    continue;
}else{
            this.setData({
                jiaofeibianhao: this.getUUID(),
        })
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


if(o=='jiaofeileixing'){
            this.setData({
                            jiaofeileixing: obj[o],
        })
        ro.jiaofeileixing = true;
    continue;
}else{
    }


if(o=='jiaofeijine'){
            this.setData({
                            jiaofeijine: obj[o],
        })
        ro.jiaofeijine = true;
    continue;
}else{
    }


if(o=='beizhu'){
            this.setData({
                            beizhu: obj[o],
        })
        ro.beizhu = true;
    continue;
}else{
    }


if(o=='fabushijian'){
            this.setData({
                            fabushijian: obj[o],
        })
        ro.fabushijian = true;
    continue;
}else{
    }


if(o=='yuangongzhanghao'){
            this.setData({
                            yuangongzhanghao: obj[o],
        })
        ro.yuangongzhanghao = true;
    continue;
}else{
    }


if(o=='yuangongxingming'){
            this.setData({
                            yuangongxingming: obj[o],
        })
        ro.yuangongxingming = true;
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
                                                                                                                                                                    }else if (this.data.zhanghaoList.length == 1) {
        this.setData({
                zhanghaoIndex: 0,
                zhanghao: v
        })
    }
})


const  def_4= null  ;
this.data.jiaofeileixingList.map((v, index) => {
    if (v == data.jiaofeileixing|| (v == def_4 && def_4 !=null)) {
        this.setData({
                jiaofeileixingIndex: index,
                jiaofeileixing: v
        })
    }else if (this.data.jiaofeileixingList.length == 1) {
        this.setData({
                jiaofeileixingIndex: 0,
                jiaofeileixing: v,
                jiaofeileixingList:[def_4]
        })
    }
})




const url = wx.getStorageSync("baseURL") + "/"
const detailList = data
let  objtemp= {
detailList,
    'ro.jiaofeibianhao':true,
        jiaofeibianhao: data.jiaofeibianhao ? data.jiaofeibianhao  : this.getUUID(),
        zhanghao: data.zhanghao,
        jiaofeijine: data.jiaofeijine,
        beizhu: data.beizhu,
        fabushijian:utils.getCurrentDate("yMDhms"),
        yuangongzhanghao: data.yuangongzhanghao,
        yuangongxingming: data.yuangongxingming,
        ispay: '未支付',

}
this.setData(objtemp);

//ss读取
        let h = this.data
        let c = this.data
this.setData({
});

}else {
this.setData({
    jiaofeibianhao: this.getUUID(),
})
}



// ss读取
let sessionReadArr=[]
let yuangongzhanghao= getApp().globalData.userInfo.yuangongzhanghao
ro.yuangongzhanghao=true
this.setData({
        yuangongzhanghao,
})
sessionReadArr.push('yuangongzhanghao')
let yuangongxingming= getApp().globalData.userInfo.yuangongxingming
ro.yuangongxingming=true
this.setData({
        yuangongxingming,
})
sessionReadArr.push('yuangongxingming')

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







this.setData({
    fabushijian:utils.getCurrentDate("yMDhms")
})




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

},
















async jiaofeileixingChange(e) {
const selectedIndex = e.detail.value;
let  jiaofeileixing=this.data.jiaofeileixingList[selectedIndex]
this.setData({
    jiaofeileixingIndex: selectedIndex,
    jiaofeileixing
});
},
























onfabushijianTap(){
this.setData({
showfabushijian: true,
})

},
fabushijianTap(e) {
 this.setData({
 fabushijian: e.detail.data
 })

        let c = this.data;
        let h = this.data;


},






























async submit() {
let that = this
var query = wx.createSelectorQuery();







if(this.data.fabushijian?.includes("请选择") || this.data.fabushijian==""){
wx.showToast({
icon: "none",
title: `发布时间不能为空`,
})
return
}










const baseURL = wx.getStorageSync('baseURL') + "/"
const regex = new RegExp(baseURL, "g");
const obj={
jiaofeibianhao: this.data. jiaofeibianhao,
zhanghao: this.data. zhanghao,
xingming: this.data. xingming,
jiaofeileixing: this.data. jiaofeileixing,
jiaofeijine: this.data. jiaofeijine,
beizhu: this.data. beizhu,
fabushijian: this.data. fabushijian,
yuangongzhanghao: this.data. yuangongzhanghao,
yuangongxingming: this.data. yuangongxingming,
ispay: this.data.ispay ? this.data.ispay : "未支付",
}
const detailId= getApp().globalData.detailId
const tableName= `zaixianjiaofei`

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













if(!this.data.jiaofeileixing ){
wx.showToast({
    icon: "none",
    title: `缴费类型不能为空`,
})
return
}






if(this.data.jiaofeileixingList[this.data.jiaofeileixingIndex]==undefined ){
wx.showToast({
icon: "none",
title: `缴费类型不能为空`,
})
return
}




if(!this.data.jiaofeijine ){
wx.showToast({
    icon: "none",
    title: `缴费金额不能为空`,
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
let corssRes = await list(`zaixianjiaofei`, params)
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
await update(`zaixianjiaofei`, ruleForm)
}
else {
await add(`zaixianjiaofei`, ruleForm)
}
}


}
else {


//跨表计算
if (ruleForm.id || this.data.editStatus) {
this.data.editStatus?ruleForm['id']= getApp().globalData.detailId:""
await update(`zaixianjiaofei`, ruleForm)
}
else {
await add(`zaixianjiaofei`, ruleForm)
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