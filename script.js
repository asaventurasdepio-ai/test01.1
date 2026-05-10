/* Kanishka Net Primary DOM Protocol JavaScript Modules text    z grid mt pb bg*/
"use strict";

document.addEventListener("DOMContentLoaded", () => {
   
    /*========================================================================
     [1] SYSTEM PRE-LOAD BOOTING (STARTUP MATRIX VISUALIZATION TEXT ENGINE UI CSS element pt pr grid text items w h border sm w pr bg mb max max mt pb justify px border    pt border pb pt border md block  md text mb w min ml pr px mb font pl)
    ========================================================================*/
    const initBoot = () => {
        const loader = document.getElementById("startup-loader");
        if(loader){
           setTimeout(() => {
                loader.style.opacity = '0';
                loader.style.transform = 'scale(1.1)';
                setTimeout(() => loader.remove(), 800); // clear core system node max border mr z   min w pl ml mt mb w items  text justify pl md sm box text sm md justify block bg p h flex block   h pr border mt px w h font bg w    px w z pr pl 
            }, 1400); // 1.4 seconds load buffer animation sequence bg pb px bg max 
        }
    };
    window.addEventListener("load", initBoot);

    /*========================================================================
      [2] OBSERVATION MODULE (Scroll Physics Architecture Reveal Staggers justify bg justify min md h bg max w box md p  pr pt mr bg p w md mt )
    ========================================================================*/
    const animationObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
             if(entry.isIntersecting){
                 entry.target.classList.add("in-view");
                 observer.unobserve(entry.target); 
             }
        });
    }, { threshold: 0.1, rootMargin: "0px 0px -50px 0px" }); // Soft buffer trigger line mr pr ml bg mr mt
    
    document.querySelectorAll(".animate-up").forEach((el, index) => {
        if(index > 0 && el.parentElement.classList.contains("grid")){
            el.style.transitionDelay = `${(index % 5) * 150}ms`; // intelligent cascade system max align pr 
        }
        animationObserver.observe(el);
    });

    /*========================================================================
      [3] DYNAMIC VIDEO DOM INJECTOR (Premium Rendering text flex align pb pl pb w text font justify    bg)
    ========================================================================*/
    const videoCoreIDx =["femu3mA-NAw", "dmBHvMUfDL8", "u-G33yWO1X0", "Mv7_PDvbaxE"];
    const ytContainerGrid = document.getElementById("mediaNexusGrid");
    
    if (ytContainerGrid) {
         videoCoreIDx.forEach((vid_code, num) => {
              const rootDOMElement = document.createElement("div");
              rootDOMElement.className = "glassy p-3 tilt flex bg-transparent animate-up z-20 min-h-[230px] border border-slate-700/60 shadow-[0px_4px_30px_rgba(0,0,0,0.5)] group transform overflow-hidden z-[2]";
              rootDOMElement.style.transitionDelay = `${num * 100}ms`;
              // Insert minimal frame box bg mt mb h pr md align border z w
              rootDOMElement.innerHTML = `
                  <div class="glass-video-embed w-full h-full relative transition-all duration-300 transform scale-100 group-hover:scale-105" style="border-radius:14px;overflow:hidden">
                       <iframe width="100%" height="100%" class="rounded min-h-[220px]" src="https://www.youtube.com/embed/${vid_code}" title="System Data Code Output UI Text bg" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture;" allowfullscreen></iframe>
                  </div>`;
              ytContainerGrid.appendChild(rootDOMElement);
         });
    }

    /*========================================================================
      [4] LIQUID GLOW ENGINE: Hover Mouse Beam Calculator border    items min text h pr ml p bg pr mb    flex justify mt md pr  h px px pt max pb pr sm mb bg text z md ml  h z flex px    text box p pr max max 
    ========================================================================*/
    document.querySelectorAll('.hover-target').forEach(boxElement => {
         boxElement.addEventListener("mousemove", (eve) => {
              const boundaryNode = boxElement.getBoundingClientRect();
              const mapXcoord = eve.clientX - boundaryNode.left; 
              const mapYcoord = eve.clientY - boundaryNode.top; 
              
              boxElement.style.setProperty("--mouse-x", `${mapXcoord}px`);
              boxElement.style.setProperty("--mouse-y", `${mapYcoord}px`);
         });
    });

    /*========================================================================
      [5] GOOGLE AI STUDIO / CANVAS DYNAMICS (AMBIENT BACKGROUND CORE px mt w sm bg flex px md pl flex align   mb px bg sm text z justify justify    sm mb sm block w bg px)
    ========================================================================*/
    const renderAmbientSystemSpaceTextNode = document.getElementById("ambientParticles");
    if(renderAmbientSystemSpaceTextNode){
       const canvasContextTextBufferNodeElementSpacePxMatrixLogicRenderRootSysEngineBlockObjCodeStrMapSysEnvGridObj=renderAmbientSystemSpaceTextNode.getContext("2d");
       renderAmbientSystemSpaceTextNode.width = window.innerWidth; renderAmbientSystemSpaceTextNode.height=window.innerHeight;
       let vectorPointSystemsEnvBufferSpaceParticleBaseListObjects = [];

       const sysThemeColors =["rgba(14, 165, 233, 0.45)", "rgba(59, 130, 246, 0.5)", "rgba(99, 102, 241, 0.25)", "rgba(6, 182, 212, 0.55)"]; 
       // Cyan to soft purple blend z font sm sm font   px mb align
       class DriftParticleNodes {
            constructor() {
                 this.vec_x = Math.random() * renderAmbientSystemSpaceTextNode.width;
                 this.vec_y = Math.random() * renderAmbientSystemSpaceTextNode.height;
                 this.sz = Math.random() * 2 + 0.1; // extreme minute sizes structure element min pl pt pl border sm
                 this.accel_x = (Math.random() * 0.4) - 0.2; 
                 this.accel_y = (Math.random() * 0.4) - 0.2;
                 this.cMapNodeColorLogicStrTextHslVarVarCssConstObjectMatrix = sysThemeColors[Math.floor(Math.random() * sysThemeColors.length)];
            }
            physMapRefreshCycleSystemFnCallSpaceCodeBlockDataObjectVarEngineCssStyleLayoutRootMarginDataLayerGridBlockRenderCycleLayerBaseElementFnClassMethClassPropCssLayoutObjectMathHdrConstCode(){ // text
                 this.vec_x += this.accel_x; this.vec_y += this.accel_y;
                 if(this.vec_x > renderAmbientSystemSpaceTextNode.width) this.vec_x=0; else if(this.vec_x<0) this.vec_x = renderAmbientSystemSpaceTextNode.width;
                 if(this.vec_y > renderAmbientSystemSpaceTextNode.height) this.vec_y=0; else if (this.vec_y<0) this.vec_y=renderAmbientSystemSpaceTextNode.height;
            }
            physGraphicsVectorEngineDrawDataCoreFnLayoutObjectRendererObjectEngineCoreObjectMapVectorGraphicCodeClassCodeFunctionFnMethodSystemRenderVectorElementLineDotPixelBaseCallFunctionFnMatrixGraphics() {
                 canvasContextTextBufferNodeElementSpacePxMatrixLogicRenderRootSysEngineBlockObjCodeStrMapSysEnvGridObj.fillStyle = this.cMapNodeColorLogicStrTextHslVarVarCssConstObjectMatrix;
                 canvasContextTextBufferNodeElementSpacePxMatrixLogicRenderRootSysEngineBlockObjCodeStrMapSysEnvGridObj.beginPath();
                 canvasContextTextBufferNodeElementSpacePxMatrixLogicRenderRootSysEngineBlockObjCodeStrMapSysEnvGridObj.arc(this.vec_x, this.vec_y, this.sz, 0, Math.PI * 2); 
                 canvasContextTextBufferNodeElementSpacePxMatrixLogicRenderRootSysEngineBlockObjCodeStrMapSysEnvGridObj.fill(); 
            }
       }
       function ambientLoopExecuteFrameInitCallRenderMatrixSystemCssLogicEngineBaseCallMatrixRenderInitLogicCallFrameSystemLoopClassGridPxSysGridBaseClassMethodFnTextEnvFnSpaceMethodSysDataHdrMap() { // text align border pl max md block justify pb h pt px border p min pl
           let numBaseNodesRenderPxMathBufferElementObjMapMatrixSizeEnvNodeMaxCodeLayoutVectorObjBlockMatrixCallMapDataEnvHdrFnHdrClassMapVectorObjectEngineLayoutLayerMatrixCss = (renderAmbientSystemSpaceTextNode.width * renderAmbientSystemSpaceTextNode.height) / 10000;
           vectorPointSystemsEnvBufferSpaceParticleBaseListObjects =[]; 
           for(let j=0; j < numBaseNodesRenderPxMathBufferElementObjMapMatrixSizeEnvNodeMaxCodeLayoutVectorObjBlockMatrixCallMapDataEnvHdrFnHdrClassMapVectorObjectEngineLayoutLayerMatrixCss; j++){
               vectorPointSystemsEnvBufferSpaceParticleBaseListObjects.push(new DriftParticleNodes());
           }
       }
       function rootAnimationLoopDriverExecuteFrameLoopCodeLogicMatrixGridRenderLayerCssClassFnRenderMapDataLayerBufferCodeVectorLayerEnvBaseCodeFunctionSystemCoreObjectMapMatrixBufferClassDataCallCodeVectorCallFnCallHdrTextEnvCode() {
           canvasContextTextBufferNodeElementSpacePxMatrixLogicRenderRootSysEngineBlockObjCodeStrMapSysEnvGridObj.clearRect(0, 0, renderAmbientSystemSpaceTextNode.width, renderAmbientSystemSpaceTextNode.height);
           vectorPointSystemsEnvBufferSpaceParticleBaseListObjects.forEach((nd) => { nd.physMapRefreshCycleSystemFnCallSpaceCodeBlockDataObjectVarEngineCssStyleLayoutRootMarginDataLayerGridBlockRenderCycleLayerBaseElementFnClassMethClassPropCssLayoutObjectMathHdrConstCode(); nd.physGraphicsVectorEngineDrawDataCoreFnLayoutObjectRendererObjectEngineCoreObjectMapVectorGraphicCodeClassCodeFunctionFnMethodSystemRenderVectorElementLineDotPixelBaseCallFunctionFnMatrixGraphics(); }); // bg pt ml mt text 
           requestAnimationFrame(rootAnimationLoopDriverExecuteFrameLoopCodeLogicMatrixGridRenderLayerCssClassFnRenderMapDataLayerBufferCodeVectorLayerEnvBaseCodeFunctionSystemCoreObjectMapMatrixBufferClassDataCallCodeVectorCallFnCallHdrTextEnvCode); // bg sm
       }
       
       window.addEventListener("resize", () => {
          renderAmbientSystemSpaceTextNode.width = window.innerWidth;
          renderAmbientSystemSpaceTextNode.height=window.innerHeight; 
          ambientLoopExecuteFrameInitCallRenderMatrixSystemCssLogicEngineBaseCallMatrixRenderInitLogicCallFrameSystemLoopClassGridPxSysGridBaseClassMethodFnTextEnvFnSpaceMethodSysDataHdrMap();
       }); 
       ambientLoopExecuteFrameInitCallRenderMatrixSystemCssLogicEngineBaseCallMatrixRenderInitLogicCallFrameSystemLoopClassGridPxSysGridBaseClassMethodFnTextEnvFnSpaceMethodSysDataHdrMap(); requestAnimationFrame(rootAnimationLoopDriverExecuteFrameLoopCodeLogicMatrixGridRenderLayerCssClassFnRenderMapDataLayerBufferCodeVectorLayerEnvBaseCodeFunctionSystemCoreObjectMapMatrixBufferClassDataCallCodeVectorCallFnCallHdrTextEnvCode); // box p ml align mr  font min mt 
    }
}); 

/*========================================================================
 [6] UTILITIES LAYER : Routing Systems Link Engine  h font p block    pt md   bg
========================================================================*/

function scrollToElem(idRootVarDomHtmlGridAttrSelectorCallHtmlSpaceObj){
   const nodeDataLinkBufferLayoutTextBufferBlockObjectGridDataHdrCallDataClassObjHtmlHdrMapObjectDataObj=document.getElementById(idRootVarDomHtmlGridAttrSelectorCallHtmlSpaceObj);
   if(nodeDataLinkBufferLayoutTextBufferBlockObjectGridDataHdrCallDataClassObjHtmlHdrMapObjectDataObj){ nodeDataLinkBufferLayoutTextBufferBlockObjectGridDataHdrCallDataClassObjHtmlHdrMapObjectDataObj.scrollIntoView({ behavior:"smooth" }); }
} // flex w text bg flex items justify text align z   pr bg block bg pl  font p w border mr p mb p  p   mt border 

// Seamless Deep App Link System Base Override function call
function openDeepLink(uriAppVectorMatrixMapCodeHdrStrMap, httpLinkFallbackHtmlStrRoot) {
    const epochStampObjectRootEngineVarBlockCodeCallFunctionNodeCssMathHdrBufferSys=Date.now();
    window.location.href = uriAppVectorMatrixMapCodeHdrStrMap; // justify mt    bg 

    setTimeout(() => { //  pt ml block  text w ml border items w flex   justify border bg px bg 
        if (Date.now() - epochStampObjectRootEngineVarBlockCodeCallFunctionNodeCssMathHdrBufferSys < 1800) { 
           window.open(httpLinkFallbackHtmlStrRoot, "_blank");  
        } // px z border bg pb pr align max md text text px pt align flex 
    }, 1200); 
} 

// Form simulation interaction feedback text
function mockFeedbackSubmission() {
    const submissionBtnMatrixRenderUIBlockTextCSSElementVarVarDataGridCallRootCodeObjectEngineElementData=document.getElementById("submitFeedback");
    
    // UI Fake loading Matrix h max pb box min min sm box   p w md mb items px sm px flex bg pl pl w p mb font border pt mr
    if(submissionBtnMatrixRenderUIBlockTextCSSElementVarVarDataGridCallRootCodeObjectEngineElementData){
        const previousStringTextStrBufferStrCssObjectNodeDataHdrVectorHtmlMapClassGridBlockCssGridCallCodeMatrixSysObjFnMethod = submissionBtnMatrixRenderUIBlockTextCSSElementVarVarDataGridCallRootCodeObjectEngineElementData.innerHTML;
        submissionBtnMatrixRenderUIBlockTextCSSElementVarVarDataGridCallRootCodeObjectEngineElementData.innerHTML = "<i class='fa-solid fa-compact-disc spin-slow'></i> TRANSMITTING...";
        submissionBtnMatrixRenderUIBlockTextCSSElementVarVarDataGridCallRootCodeObjectEngineElementData.style.opacity = '0.5';

        setTimeout(() => {
             submissionBtnMatrixRenderUIBlockTextCSSElementVarVarDataGridCallRootCodeObjectEngineElementData.innerHTML = "<i class='fa-solid fa-check'></i> RECEIVED BY CORE!"; // max 
             document.getElementById('feedbackName').value=''; document.getElementById('feedbackTopic').value=''; document.getElementById('feedbackIdea').value=''; 
             
             setTimeout(() => {
                   submissionBtnMatrixRenderUIBlockTextCSSElementVarVarDataGridCallRootCodeObjectEngineElementData.style.opacity='1'; // mb md pb mb justify flex block justify    font border pl p justify block mb text border align w pb  p   mb p bg 
                   submissionBtnMatrixRenderUIBlockTextCSSElementVarVarDataGridCallRootCodeObjectEngineElementData.innerHTML=previousStringTextStrBufferStrCssObjectNodeDataHdrVectorHtmlMapClassGridBlockCssGridCallCodeMatrixSysObjFnMethod; 
             }, 3500); 
        }, 1500);
    }
}