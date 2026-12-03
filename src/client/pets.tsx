import { useEffect,useRef,useState,memo } from 'react';
import { useInterval } from '@siberiacancode/reactuse';
import { Animated,PixelRatio,Pressable,Text,View } from 'react-native';
import { Icon, SidebarRow } from '@getpaseo/plugin/client/ui';
import { IconButton } from './ui';
import type { PluginSidebarItemProps } from '@getpaseo/plugin/client';
import { catalog,byId } from './catalog';
import { backgrounds,useSceneMode } from './backgrounds';
import { useSurface } from './use-surface';
import { settingsStore } from '../stores/settings.store';
import { petsStore } from '../stores/pets.store';
import { themeStore } from '../stores/theme.store';
import { initialFrame,step,sprite,facing,type Frame } from '../engine/step';
import { advanceBall,type Ball } from '../engine/ball';
import { CatalogPopover, newPet } from './catalog-popover';
import { sceneLayout } from './scene-layout';
import { SceneLayer } from './scene-layer';
import { sceneHeight } from './scene-layout';
import { useAgentActivity } from './agent-activity';
type Visual={x:Animated.Value;y:Animated.Value;flip:Animated.Value;uri:string;notify?:(uri:string)=>void};
const Creature=memo(function Creature({visual,size,ground,onRemove}:{visual:Visual;size:number;ground:number;onRemove:()=>void}){
 const [uri,setUri]=useState(visual.uri);useEffect(()=>{visual.notify=setUri;setUri(visual.uri);return()=>{visual.notify=undefined;};},[visual]);
 return <Animated.View style={{position:'absolute',left:0,bottom:ground,width:size,height:size,transform:[{translateX:visual.x},{translateY:visual.y}]}}><Pressable accessibilityLabel="Remove creature" onLongPress={onRemove}><Animated.Image source={{uri}} resizeMode="contain" style={[{width:size,height:size,transform:[{scaleX:visual.flip}]},PIXELATED]}/></Pressable></Animated.View>;
});
/** Sprites are 32 px pixel art: scale them without smoothing, like VS Code Pokémon does. */
const PIXELATED={imageRendering:'pixelated'} as unknown as object;
/** Rounds a sprite size to whole screen pixels in steps of 8 (a quarter of the 32 px sprite grid), so pixel edges stay crisp. */
export function crispSize(wanted:number,ratio=PixelRatio.get()){const k=Math.max(0.5,Math.round(wanted*ratio/SPRITE_PX*4)/4);return k*SPRITE_PX/ratio;}
const SPRITE_PX=32;
/** A soft oval on the ground under a pet; it follows the pet sideways but stays down when it jumps. */
const Shadow=memo(function Shadow({visual,size,ground}:{visual:Visual;size:number;ground:number}){
 const w=Math.round(size*0.55);const h=Math.max(3,Math.round(size*0.12));
 return <Animated.View pointerEvents="none" style={{position:'absolute',left:(size-w)/2,bottom:ground-h/2,width:w,height:h,borderRadius:h/2,backgroundColor:'rgba(0,0,0,0.22)',transform:[{translateX:visual.x}]}}/>;
});
/** Scene heights in px; pets and the ball scale with the scene so proportions stay the same. */
export const SCENE_HEIGHTS={compact:80,normal:104,tall:136} as const;
export function Pets(props:PluginSidebarItemProps & {openSettings:()=>void;placement:'header'|'footer'}){
 const footer=props.placement==='footer';
 const {doc,update,ready}=useSurface(props.theme);const settings=settingsStore.use();const roster=petsStore.use(s=>s.pets); const theme=themeStore.use(s=>s.theme)??props.theme;
 const frames=useRef(new Map<string,Frame>());const visuals=useRef(new Map<string,Visual>());const [visible,setVisible]=useState<string[]>([]);const ball=useRef<Ball|null>(null);const drag=useRef<{pageX:number;pageY:number;x:number;y:number;lastX:number;lastY:number;vx:number;vy:number}|null>(null);const ballX=useRef(new Animated.Value(0)).current;const ballY=useRef(new Animated.Value(0)).current;const [ballVisible,setBallVisible]=useState(false);const activity=useAgentActivity(settings.reactToAgentActivity);const priorActivity=useRef(activity);const [width,setWidth]=useState(160);const height=sceneHeight(SCENE_HEIGHTS[settings.sceneHeight],width);const scale=height/SCENE_HEIGHTS.normal;const size=crispSize({nano:20,small:32,medium:44,large:64}[settings.petSize]*scale);
 const actualMode=useSceneMode(theme.colors.surface0);const mode=settings.sceneTheme==='auto'?actualMode:settings.sceneTheme;
 const scene=backgrounds.find(b=>b.id===settings.scene)??backgrounds[0];const layers=scene[mode];
 const geometry=layers?sceneLayout(layers,width,height):null;
 const floorGeometry=layers?.floor?sceneLayout(layers.floor,width,height):null;
 const ground=floorGeometry?.ground??geometry?.ground??0;
 // A floor strip is drawn over the pets' feet. Scenes without one cut their own floor from the panorama,
 // and pets sink a little into it.
 const ownFloor=Boolean(layers&&!layers.floor);const sink=ownFloor?Math.max(2,Math.round(3*scale)):0;
 const radius=Math.max(2,Math.round({nano:2,small:3,medium:4,large:8}[settings.petSize]*scale));
 useEffect(()=>{const ids=roster.filter(p=>byId.has(p.species)).map(p=>{if(!frames.current.has(p.id)){const f=initialFrame(p,byId.get(p.species)!,width,size);frames.current.set(p.id,f);visuals.current.set(p.id,{x:new Animated.Value(f.x),y:new Animated.Value(-f.y),flip:new Animated.Value(facing(f,byId.get(p.species)!)),uri:sprite(f,byId.get(p.species)!)});}return p.id;});for(const id of frames.current.keys()){if(!ids.includes(id)){frames.current.delete(id);visuals.current.delete(id);}}setVisible(ids);},[roster,width,size]);
 function hideBall(){drag.current=null;ball.current=null;setBallVisible(false);}
 function placeBall(x:number,y:number,vx:number,vy:number){if(!settings.throwBall)return;ball.current={x:Math.max(radius,Math.min(width-radius,x)),y:Math.max(radius,Math.min(height-ground-radius,height-ground-y)),vx,vy,age:0};ballX.setValue(ball.current.x-radius);ballY.setValue(-ball.current.y+radius);setBallVisible(true);}
 function throwBall(x:number,y:number){placeBall(x,y,x<width/2?4:-4,5);}
 useEffect(()=>{if(!settings.throwBall)hideBall();},[settings.throwBall]);
 useInterval(()=>{if(!ball.current||drag.current)return;const b=advanceBall(ball.current,width,height-ground,radius);if(b.age>24*20){hideBall();return;}ball.current=b;ballX.setValue(b.x-radius);ballY.setValue(-b.y+radius);},1000/24);
 useInterval(()=>{const changed=priorActivity.current!==activity;priorActivity.current=activity;for(const [id,old] of frames.current){const species=byId.get(old.species)!;let f=old;if(changed&&activity!=='idle'&&old.y===0&&old.state!=='chase'){const state=activity==='working'?(old.direction===1?'runRight':'runLeft'):activity==='error'?(species.frames.lie?'lie':'sitIdle'):activity==='permission'?(species.frames.stand?'standRight':'sitIdle'):(species.frames.swipe?'swipe':'sitIdle');f={...old,state,ticks:0};}const next=step(f,species,width,height-ground,size,{slow:.5,normal:1,fast:1.75}[settings.movementSpeed],drag.current?null:ball.current,activity);frames.current.set(id,next.frame);const v=visuals.current.get(id)!;v.x.setValue(next.frame.x);v.y.setValue(-next.frame.y);v.flip.setValue(facing(next.frame,species));const uri=sprite(next.frame,species);if(uri!==v.uri){v.uri=uri;v.notify?.(uri);}if(next.caught)hideBall();}},100);
 function random(){if(!ready||roster.length>=settings.maxPets)return;const pool=catalog.filter(s=>(settings.randomSpawnPool==='all'||s.pack===settings.randomSpawnPool)&&s.variant!=='shiny');const chosen=pool[Math.floor(Math.random()*pool.length)];if(!chosen)return;const shiny=chosen.pack==='pokemon'&&Math.random()<settings.shinyProbability?byId.get(chosen.id.replace(/:[^:]+$/,':shiny')):undefined;void update({pets:[...roster,newPet((shiny??chosen).id)]});}
 const openCatalog=()=>props.openPopover(CatalogPopover);
 const actions=[{name:'Plus',label:'Add pet',action:openCatalog},{name:'Shuffle',label:'Random pet',action:random},{name:'Trash2',label:'Remove all',action:()=>{void update({pets:[]});}},{name:'Settings',label:'Settings',action:props.openSettings}];
 return <View style={{paddingHorizontal:footer?0:12,paddingTop:settings.showToolbar?(footer?2:6):(footer?4:6),paddingBottom:footer?6:10,gap:4}}>
 {/* Paseo anchors an item's popover to its kit SidebarRow; without one it falls back to the whole
     sidebar group. This invisible row, laid over the toolbar, makes the toolbar the anchor:
     the catalog opens beside it (header) or above it (footer). It takes no input. */}
 {settings.showToolbar&&<View pointerEvents="none" aria-hidden importantForAccessibility="no-hide-descendants" accessibilityElementsHidden style={{position:'absolute',top:footer?2:6,left:footer?0:12,right:footer?0:12,height:28,opacity:0,overflow:'hidden'}}><SidebarRow id="pets-anchor" label=" " onPress={openCatalog}/></View>}
 {settings.showToolbar&&<View style={{minHeight:28,flexDirection:'row',alignItems:'center',justifyContent:'space-between',gap:8,zIndex:10}}>
   <Text style={{fontSize:12,fontWeight:'400',color:theme.colors.foregroundMuted}}>Pets</Text>
   <View style={{flexDirection:'row',alignItems:'center',gap:4}}>{actions.map((a,i)=><IconButton key={a.name} colors={theme.colors} icon={a.name} label={a.label} onPress={a.action} tooltipAlign={i===actions.length-1?'end':'center'} />)}</View>
 </View>}
 <View onLayout={e=>{const next=e.nativeEvent.layout.width;if(next>0)setWidth(next);}} style={{height,overflow:'hidden',borderRadius:6,backgroundColor:theme.colors.surface0}}>{layers&&geometry&&<SceneLayer uri={layers.background} geometry={geometry} mirror={layers.mirror}/>}{settings.throwBall&&<View accessible accessibilityLabel="Throw ball" accessibilityActions={[{name:'activate',label:'Throw ball'}]} onAccessibilityAction={()=>throwBall(width/2,height/3)} onStartShouldSetResponder={()=>true} onResponderGrant={e=>{const {pageX,pageY,locationX:x,locationY:y}=e.nativeEvent;drag.current={pageX,pageY,x,y,lastX:x,lastY:y,vx:0,vy:0};placeBall(x,y,0,0);}} onResponderMove={e=>{const d=drag.current;if(!d)return;const x=d.x+e.nativeEvent.pageX-d.pageX,y=d.y+e.nativeEvent.pageY-d.pageY;d.vx=x-d.lastX;d.vy=d.lastY-y;d.lastX=x;d.lastY=y;placeBall(x,y,0,0);}} onResponderRelease={()=>{const d=drag.current;if(!d)return;drag.current=null;if(Math.abs(d.vx)+Math.abs(d.vy)<1)throwBall(d.lastX,d.lastY);else placeBall(d.lastX,d.lastY,Math.max(-20,Math.min(20,d.vx)),Math.max(-20,Math.min(20,d.vy)));}} onResponderTerminate={hideBall} style={{position:'absolute',left:0,right:0,top:0,bottom:0}}/>}{doc.status==='ready'&&visible.map(id=>{const visual=visuals.current.get(id);return visual?<Creature key={id} visual={visual} size={size} ground={ground-sink} onRemove={()=>{void update({pets:roster.filter(p=>p.id!==id)});}}/>:null;})}{layers?.floor&&floorGeometry&&<SceneLayer uri={layers.floor.uri} geometry={floorGeometry} mirror/>}{ownFloor&&layers&&geometry&&<SceneLayer uri={layers.background} geometry={geometry} mirror={layers.mirror} clipTop={Math.round(height-ground)}/>}{doc.status==='ready'&&visible.map(id=>{const visual=visuals.current.get(id);return visual?<Shadow key={id} visual={visual} size={size} ground={ground}/>:null;})}{ballVisible&&<Animated.View pointerEvents="none" style={{position:'absolute',left:0,bottom:ground,width:radius*2,height:radius*2,borderRadius:radius,backgroundColor:theme.colors.statusSuccess,transform:[{translateX:ballX},{translateY:ballY}]}}/>}{activity!=="idle"&&<View pointerEvents="none" accessible accessibilityLabel={`Agent activity: ${activity}`} style={{position:"absolute",top:4,right:4,padding:3,borderRadius:4,backgroundColor:theme.colors.surface0}}><Icon name={activity==="working"?"Zap":activity==="permission"?"AlertCircle":activity==="completed"?"Check": "AlertTriangle"} size={12} color={activity==="error"?theme.colors.statusDanger:activity==="completed"?theme.colors.statusSuccess:activity==="permission"?theme.colors.statusWarning:theme.colors.foreground}/></View>}</View>{doc.status!=='ready' &&<Text style={{color:theme.colors.foreground,fontSize:11}}>{doc.status==='loading'?'Loading pets…':'Settings unavailable'}</Text>}</View>;
}
