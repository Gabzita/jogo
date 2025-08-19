gdjs.Fase_321Code = {};
gdjs.Fase_321Code.localVariables = [];
gdjs.Fase_321Code.GDNuvem_9595Objects1= [];
gdjs.Fase_321Code.GDNuvem_9595Objects2= [];
gdjs.Fase_321Code.GDpainel_9595Objects1= [];
gdjs.Fase_321Code.GDpainel_9595Objects2= [];
gdjs.Fase_321Code.GDtexto_9595Objects1= [];
gdjs.Fase_321Code.GDtexto_9595Objects2= [];
gdjs.Fase_321Code.GDNewBBTextObjects1= [];
gdjs.Fase_321Code.GDNewBBTextObjects2= [];
gdjs.Fase_321Code.GDtile_9595setObjects1= [];
gdjs.Fase_321Code.GDtile_9595setObjects2= [];
gdjs.Fase_321Code.GDguerreiroObjects1= [];
gdjs.Fase_321Code.GDguerreiroObjects2= [];
gdjs.Fase_321Code.GDMoedaObjects1= [];
gdjs.Fase_321Code.GDMoedaObjects2= [];
gdjs.Fase_321Code.GDescadaObjects1= [];
gdjs.Fase_321Code.GDescadaObjects2= [];
gdjs.Fase_321Code.GDobstaculo_9595Objects1= [];
gdjs.Fase_321Code.GDobstaculo_9595Objects2= [];
gdjs.Fase_321Code.GDtexto_9595scoreObjects1= [];
gdjs.Fase_321Code.GDtexto_9595scoreObjects2= [];
gdjs.Fase_321Code.GDNewSpriteObjects1= [];
gdjs.Fase_321Code.GDNewSpriteObjects2= [];
gdjs.Fase_321Code.GDPirata_9595Objects1= [];
gdjs.Fase_321Code.GDPirata_9595Objects2= [];


gdjs.Fase_321Code.mapOfGDgdjs_9546Fase_9595321Code_9546GDPirata_95959595Objects1Objects = Hashtable.newFrom({"Pirata_": gdjs.Fase_321Code.GDPirata_9595Objects1});
gdjs.Fase_321Code.mapOfGDgdjs_9546Fase_9595321Code_9546GDMoedaObjects1Objects = Hashtable.newFrom({"Moeda": gdjs.Fase_321Code.GDMoedaObjects1});
gdjs.Fase_321Code.mapOfGDgdjs_9546Fase_9595321Code_9546GDPirata_95959595Objects1Objects = Hashtable.newFrom({"Pirata_": gdjs.Fase_321Code.GDPirata_9595Objects1});
gdjs.Fase_321Code.mapOfGDgdjs_9546Fase_9595321Code_9546GDguerreiroObjects1Objects = Hashtable.newFrom({"guerreiro": gdjs.Fase_321Code.GDguerreiroObjects1});
gdjs.Fase_321Code.mapOfGDgdjs_9546Fase_9595321Code_9546GDPirata_95959595Objects1Objects = Hashtable.newFrom({"Pirata_": gdjs.Fase_321Code.GDPirata_9595Objects1});
gdjs.Fase_321Code.mapOfGDgdjs_9546Fase_9595321Code_9546GDNewSpriteObjects1Objects = Hashtable.newFrom({"NewSprite": gdjs.Fase_321Code.GDNewSpriteObjects1});
gdjs.Fase_321Code.eventsList0 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
{
gdjs.copyArray(runtimeScene.getObjects("Pirata_"), gdjs.Fase_321Code.GDPirata_9595Objects1);
gdjs.copyArray(runtimeScene.getObjects("texto_score"), gdjs.Fase_321Code.GDtexto_9595scoreObjects1);
{gdjs.evtTools.camera.centerCamera(runtimeScene, (gdjs.Fase_321Code.GDPirata_9595Objects1.length !== 0 ? gdjs.Fase_321Code.GDPirata_9595Objects1[0] : null), true, "", 0);
}{for(var i = 0, len = gdjs.Fase_321Code.GDtexto_9595scoreObjects1.length ;i < len;++i) {
    gdjs.Fase_321Code.GDtexto_9595scoreObjects1[i].putAroundObject((gdjs.Fase_321Code.GDPirata_9595Objects1.length !== 0 ? gdjs.Fase_321Code.GDPirata_9595Objects1[0] : null), 165, 220);
}
}}

}


{

gdjs.copyArray(runtimeScene.getObjects("Moeda"), gdjs.Fase_321Code.GDMoedaObjects1);
gdjs.copyArray(runtimeScene.getObjects("Pirata_"), gdjs.Fase_321Code.GDPirata_9595Objects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.Fase_321Code.mapOfGDgdjs_9546Fase_9595321Code_9546GDPirata_95959595Objects1Objects, gdjs.Fase_321Code.mapOfGDgdjs_9546Fase_9595321Code_9546GDMoedaObjects1Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
/* Reuse gdjs.Fase_321Code.GDMoedaObjects1 */
{for(var i = 0, len = gdjs.Fase_321Code.GDMoedaObjects1.length ;i < len;++i) {
    gdjs.Fase_321Code.GDMoedaObjects1[i].deleteFromScene(runtimeScene);
}
}{for(var i = 0, len = gdjs.Fase_321Code.GDMoedaObjects1.length ;i < len;++i) {
    gdjs.Fase_321Code.GDMoedaObjects1[i].returnVariable(gdjs.Fase_321Code.GDMoedaObjects1[i].getVariables().getFromIndex(0)).add(1);
}
}{runtimeScene.getGame().getVariables().getFromIndex(0).add(1);
}}

}


{


let isConditionTrue_0 = false;
{
gdjs.copyArray(runtimeScene.getObjects("texto_score"), gdjs.Fase_321Code.GDtexto_9595scoreObjects1);
{for(var i = 0, len = gdjs.Fase_321Code.GDtexto_9595scoreObjects1.length ;i < len;++i) {
    gdjs.Fase_321Code.GDtexto_9595scoreObjects1[i].getBehavior("Text").setText("Score:" + gdjs.evtTools.common.toString(runtimeScene.getGame().getVariables().getFromIndex(0).getAsNumber()));
}
}}

}


{

gdjs.copyArray(runtimeScene.getObjects("Pirata_"), gdjs.Fase_321Code.GDPirata_9595Objects1);
gdjs.copyArray(runtimeScene.getObjects("guerreiro"), gdjs.Fase_321Code.GDguerreiroObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.Fase_321Code.mapOfGDgdjs_9546Fase_9595321Code_9546GDPirata_95959595Objects1Objects, gdjs.Fase_321Code.mapOfGDgdjs_9546Fase_9595321Code_9546GDguerreiroObjects1Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
/* Reuse gdjs.Fase_321Code.GDPirata_9595Objects1 */
{for(var i = 0, len = gdjs.Fase_321Code.GDPirata_9595Objects1.length ;i < len;++i) {
    gdjs.Fase_321Code.GDPirata_9595Objects1[i].deleteFromScene(runtimeScene);
}
}{gdjs.evtTools.runtimeScene.pushScene(runtimeScene, "Fase 1");
}}

}


{


let isConditionTrue_0 = false;
{
gdjs.copyArray(runtimeScene.getObjects("Pirata_"), gdjs.Fase_321Code.GDPirata_9595Objects1);
gdjs.copyArray(runtimeScene.getObjects("guerreiro"), gdjs.Fase_321Code.GDguerreiroObjects1);
{for(var i = 0, len = gdjs.Fase_321Code.GDguerreiroObjects1.length ;i < len;++i) {
    gdjs.Fase_321Code.GDguerreiroObjects1[i].addForceTowardObject((gdjs.Fase_321Code.GDPirata_9595Objects1.length !== 0 ? gdjs.Fase_321Code.GDPirata_9595Objects1[0] : null), 50, 0);
}
}}

}


{

gdjs.copyArray(runtimeScene.getObjects("NewSprite"), gdjs.Fase_321Code.GDNewSpriteObjects1);
gdjs.copyArray(runtimeScene.getObjects("Pirata_"), gdjs.Fase_321Code.GDPirata_9595Objects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.Fase_321Code.mapOfGDgdjs_9546Fase_9595321Code_9546GDPirata_95959595Objects1Objects, gdjs.Fase_321Code.mapOfGDgdjs_9546Fase_9595321Code_9546GDNewSpriteObjects1Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getGame().getVariables().getFromIndex(0).getAsNumber() > 3);
}
}
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.pushScene(runtimeScene, "Final");
}}

}


};

gdjs.Fase_321Code.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs.Fase_321Code.GDNuvem_9595Objects1.length = 0;
gdjs.Fase_321Code.GDNuvem_9595Objects2.length = 0;
gdjs.Fase_321Code.GDpainel_9595Objects1.length = 0;
gdjs.Fase_321Code.GDpainel_9595Objects2.length = 0;
gdjs.Fase_321Code.GDtexto_9595Objects1.length = 0;
gdjs.Fase_321Code.GDtexto_9595Objects2.length = 0;
gdjs.Fase_321Code.GDNewBBTextObjects1.length = 0;
gdjs.Fase_321Code.GDNewBBTextObjects2.length = 0;
gdjs.Fase_321Code.GDtile_9595setObjects1.length = 0;
gdjs.Fase_321Code.GDtile_9595setObjects2.length = 0;
gdjs.Fase_321Code.GDguerreiroObjects1.length = 0;
gdjs.Fase_321Code.GDguerreiroObjects2.length = 0;
gdjs.Fase_321Code.GDMoedaObjects1.length = 0;
gdjs.Fase_321Code.GDMoedaObjects2.length = 0;
gdjs.Fase_321Code.GDescadaObjects1.length = 0;
gdjs.Fase_321Code.GDescadaObjects2.length = 0;
gdjs.Fase_321Code.GDobstaculo_9595Objects1.length = 0;
gdjs.Fase_321Code.GDobstaculo_9595Objects2.length = 0;
gdjs.Fase_321Code.GDtexto_9595scoreObjects1.length = 0;
gdjs.Fase_321Code.GDtexto_9595scoreObjects2.length = 0;
gdjs.Fase_321Code.GDNewSpriteObjects1.length = 0;
gdjs.Fase_321Code.GDNewSpriteObjects2.length = 0;
gdjs.Fase_321Code.GDPirata_9595Objects1.length = 0;
gdjs.Fase_321Code.GDPirata_9595Objects2.length = 0;

gdjs.Fase_321Code.eventsList0(runtimeScene);
gdjs.Fase_321Code.GDNuvem_9595Objects1.length = 0;
gdjs.Fase_321Code.GDNuvem_9595Objects2.length = 0;
gdjs.Fase_321Code.GDpainel_9595Objects1.length = 0;
gdjs.Fase_321Code.GDpainel_9595Objects2.length = 0;
gdjs.Fase_321Code.GDtexto_9595Objects1.length = 0;
gdjs.Fase_321Code.GDtexto_9595Objects2.length = 0;
gdjs.Fase_321Code.GDNewBBTextObjects1.length = 0;
gdjs.Fase_321Code.GDNewBBTextObjects2.length = 0;
gdjs.Fase_321Code.GDtile_9595setObjects1.length = 0;
gdjs.Fase_321Code.GDtile_9595setObjects2.length = 0;
gdjs.Fase_321Code.GDguerreiroObjects1.length = 0;
gdjs.Fase_321Code.GDguerreiroObjects2.length = 0;
gdjs.Fase_321Code.GDMoedaObjects1.length = 0;
gdjs.Fase_321Code.GDMoedaObjects2.length = 0;
gdjs.Fase_321Code.GDescadaObjects1.length = 0;
gdjs.Fase_321Code.GDescadaObjects2.length = 0;
gdjs.Fase_321Code.GDobstaculo_9595Objects1.length = 0;
gdjs.Fase_321Code.GDobstaculo_9595Objects2.length = 0;
gdjs.Fase_321Code.GDtexto_9595scoreObjects1.length = 0;
gdjs.Fase_321Code.GDtexto_9595scoreObjects2.length = 0;
gdjs.Fase_321Code.GDNewSpriteObjects1.length = 0;
gdjs.Fase_321Code.GDNewSpriteObjects2.length = 0;
gdjs.Fase_321Code.GDPirata_9595Objects1.length = 0;
gdjs.Fase_321Code.GDPirata_9595Objects2.length = 0;


return;

}

gdjs['Fase_321Code'] = gdjs.Fase_321Code;
