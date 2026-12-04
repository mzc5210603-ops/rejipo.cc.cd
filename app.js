/* CONVERTA */
(function(){
'use strict';
var $=function(s){return document.querySelector(s)};
var CATS={
  '长度':{'毫米':.001,'厘米':.01,'米':1,'千米':1000,'英寸':.0254,'英尺':.3048,'码':.9144,'英里':1609.344,'海里':1852,'光年':9.461e15},
  '重量':{'毫克':1e-6,'克':.001,'千克':1,'吨':1000,'盎司':.0283495,'磅':.453592,'克拉':.0002,'斤':.5},
  '温度':{'摄氏度':'c','华氏度':'f','开尔文':'k'},
  '面积':{'平方厘米':.0001,'平方米':1,'公顷':10000,'平方千米':1e6,'平方英尺':.092903,'平方英里':2.59e6,'亩':666.667},
  '体积':{'毫升':.001,'升':1,'立方米':1000,'加仑(美)':3.78541,'加仑(英)':4.54609,'杯':.236588,'汤匙':.0147868},
  '数据':{'字节':1,'KB':1024,'MB':1048576,'GB':1073741824,'TB':1099511627776,'PB':1125899906842624},
  '时间':{'毫秒':.001,'秒':1,'分钟':60,'小时':3600,'天':86400,'周':604800,'月':2629746,'年':31556952},
  '速度':{'米/秒':1,'千米/时':.277778,'英里/时':.44704,'节':.514444,'马赫':343}
};
var cur='长度';
function fill(){
  $('#cats').innerHTML=Object.keys(CATS).map(function(c){return '<span class="cat '+(c===cur?'on':'')+'">'+c+'</span>'}).join('');
  Array.prototype.forEach.call($('#cats').children,function(s){s.addEventListener('click',function(){cur=s.textContent;fill();conv()})});
  var list=CATS[cur],opts=Object.keys(list).map(function(u){return '<option>'+u+'</option>'}).join('');
  $('#fromUnit').innerHTML=opts;$('#toUnit').innerHTML=opts;
  var keys=Object.keys(list);
  $('#fromUnit').value=keys[0];$('#toUnit').value=keys[Math.min(1,keys.length-1)];
}
function toBase(v,u){var l=CATS[cur];if(cur==='温度'){if(u==='摄氏度')return v;if(u==='华氏度')return (v-32)*5/9;return v-273.15}return v*l[u]}
function fromBase(v,u){var l=CATS[cur];if(cur==='温度'){if(u==='摄氏度')return v;if(u==='华氏度')return v*9/5+32;return v+273.15}return v/l[u]}
function conv(){
  var v=parseFloat($('#fromVal').value);if(isNaN(v)){$('#toVal').value='';return}
  var r=fromBase(toBase(v,$('#fromUnit').value),$('#toUnit').value);
  $('#toVal').value=Math.round(r*1e10)/1e10;
  $('#formula').textContent='1 '+$('#fromUnit').value+' = '+(Math.round(fromBase(toBase(1,$('#fromUnit').value),$('#toUnit').value)*1e10)/1e10)+' '+$('#toUnit').value;
  renderCommon(v);
}
function renderCommon(v){
  var l=CATS[cur],base=toBase(v,$('#fromUnit').value),keys=Object.keys(l).slice(0,5);
  $('#common').innerHTML='<h3>常用换算 · '+v+' '+$('#fromUnit').value+'</h3>'+keys.map(function(u){
    return '<div class="crow"><span>'+u+'</span><b>'+(Math.round(fromBase(base,u)*1e8)/1e8)+'</b></div>';
  }).join('');
}
$('#fromVal').addEventListener('input',conv);
$('#fromUnit').addEventListener('change',conv);
$('#toUnit').addEventListener('change',conv);
$('#swap').addEventListener('click',function(){var f=$('#fromUnit').value,t=$('#toUnit').value;$('#fromUnit').value=t;$('#toUnit').value=f;$('#fromVal').value=$('#toVal').value;conv()});
fill();conv();
})();
