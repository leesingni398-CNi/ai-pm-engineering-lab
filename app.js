const parts=[
{id:"ocr",group:"資料處理",name:"OCR 文字辨識",emoji:"📷",desc:"把掃描圖片或 PDF 裡的文字讀出來。",input:"掃描檔、圖片或 PDF",output:"可搜尋的文字",pm:"確認掃描品質、表格與手寫文字的辨識率。"},
{id:"clean",group:"資料處理",name:"Data Cleaning 資料清理",emoji:"🧹",desc:"整理錯字、重複內容與混亂格式。",input:"原始文字或資料",output:"較乾淨一致的資料",pm:"定義資料格式、缺漏處理方式與驗收規則。"},
{id:"chunk",group:"知識庫 / RAG",name:"Chunking 文字切塊",emoji:"✂️",desc:"把長文件切成適合搜尋的小段落。",input:"完整文件文字",output:"多個文字片段",pm:"確認切塊大小、段落邊界，避免條款被切斷。"},
{id:"embed",group:"知識庫 / RAG",name:"Embedding 向量化",emoji:"🔢",desc:"把文字轉成電腦能比較語意的數字座標。",input:"文字片段",output:"向量表示",pm:"確認語言支援、模型成本與搜尋品質。"},
{id:"vector",group:"知識庫 / RAG",name:"Vector Database 向量資料庫",emoji:"🗄️",desc:"保存文字向量，讓系統可以依意思找資料。",input:"向量與文件資訊",output:"可檢索的知識庫",pm:"確認權限、更新頻率、資料隔離與備份。"},
{id:"retrieve",group:"知識庫 / RAG",name:"Retrieval 檢索",emoji:"🔎",desc:"依照問題，從知識庫找出相關段落。",input:"使用者問題",output:"相關文件片段",pm:"測試能否找到正確條款，並檢查漏找與誤找。"},
{id:"rag",group:"知識庫 / RAG",name:"RAG 檢索增強生成",emoji:"🧩",desc:"先找文件證據，再把證據交給語言模型回答。",input:"問題＋檢索到的文件內容",output:"有文件依據的回答",pm:"確認回答能追溯來源，找不到資料時要能拒答。"},
{id:"llm",group:"AI 模型",name:"LLM 大型語言模型",emoji:"🧠",desc:"理解文字、整理資訊並產生自然語言回答。",input:"提示詞與上下文",output:"文字回答",pm:"確認模型能力、成本、速度與適用範圍。"},
{id:"prompt",group:"AI 模型",name:"Prompt 提示詞",emoji:"💬",desc:"告訴模型角色、任務、回答格式與限制。",input:"任務指令",output:"模型遵循的回答規則",pm:"定義回答格式、語氣、禁止事項與範例。"},
{id:"workflow",group:"流程與 Agent",name:"Workflow 工作流程",emoji:"🔀",desc:"把步驟和條件安排成固定流程。",input:"任務步驟與條件",output:"可重複執行的流程",pm:"畫清楚流程、例外情況、負責人與交接點。"},
{id:"agent",group:"流程與 Agent",name:"AI Agent 智能代理",emoji:"🤖",desc:"依目標判斷下一步，並在授權範圍內使用工具。",input:"目標、規則與可用工具",output:"多步驟任務結果",pm:"設定權限邊界、人工確認點與操作紀錄。"},
{id:"api",group:"系統整合",name:"API 系統介面",emoji:"🔌",desc:"讓不同軟體依約定格式交換資料。",input:"請求與參數",output:"其他系統回傳的資料",pm:"確認串接範圍、錯誤處理、安全性與責任窗口。"},
{id:"guard",group:"測試與治理",name:"Guardrails 安全護欄",emoji:"🛡️",desc:"限制不適當回答、敏感資料外洩或越權操作。",input:"使用者問題與模型回答",output:"通過規則的內容或攔截結果",pm:"定義敏感資料規則、拒答條件與升級處理方式。"},
{id:"eval",group:"測試與治理",name:"Evaluation 成效評估",emoji:"🧪",desc:"用測試題目衡量回答是否正確、有根據。",input:"測試問題、標準答案與系統輸出",output:"品質分數與問題清單",pm:"建立測試集、通過門檻與上線驗收條件。"},
{id:"monitor",group:"部署與維運",name:"Monitoring 系統監控",emoji:"📈",desc:"上線後追蹤錯誤、速度、使用量與成本。",input:"系統運作紀錄",output:"警示與營運指標",pm:"設定 SLA、告警門檻、回報窗口與改善節奏。"}
];
const levelInfo={
1:{title:"認識 AI 助理的基本零件",desc:"先從零件庫選一個技術，看看它在合約 AI 助理裡負責什麼工作。",icon:"🧩",groups:["AI 模型","知識庫 / RAG"]},
2:{title:"組裝一套能讀懂合約的 AI 系統",desc:"跨模組組合資料處理、知識庫與模型，讓系統能根據合約內容回答問題。",icon:"⚙️",groups:["資料處理","知識庫 / RAG","AI 模型","系統整合","測試與治理"]},
3:{title:"你是 AI PM：救援即將上線的合約助理",desc:"客戶下週要試用，但目前系統會答錯條款。你要安排技術、測試、風險與交付。",icon:"🚨",groups:["資料處理","知識庫 / RAG","AI 模型","流程與 Agent","系統整合","測試與治理","部署與維運"]}
};
let level=1,build=[],selected=null,hasRun=false;
const $=id=>document.getElementById(id);
function renderParts(){
 const groups=levelInfo[level].groups;
 $("parts-list").innerHTML=groups.map(g=>{const items=parts.filter(p=>p.group===g);return items.length?'<div class="part-group"><h4>'+g+'</h4>'+items.map(p=>'<button class="part" data-id="'+p.id+'"><span class="emoji">'+p.emoji+'</span><span><strong>'+p.name+'</strong><small>'+p.desc+'</small></span></button>').join("")+'</div>':""}).join("");
 document.querySelectorAll(".part").forEach(b=>b.addEventListener("click",()=>addPart(b.dataset.id)));
}
function renderBuild(){
 $("build-area").innerHTML=build.length?build.map((id,i)=>{const p=parts.find(x=>x.id===id);return '<div class="build-item" draggable="true" data-index="'+i+'"><span class="drag-handle" aria-hidden="true" title="上下拖曳排序">⠿</span><span class="num">'+String(i+1).padStart(2,"0")+'</span><span>'+p.emoji+'</span><span class="name">'+p.name+'</span><button class="remove" data-index="'+i+'" aria-label="移除">×</button></div>'}).join(""):'<div class="empty-state"><span>＋</span><b>從左邊選擇第一個零件</b><small>你可以逐步組裝，不用一次答對。</small></div>';
 document.querySelectorAll(".remove").forEach(b=>b.addEventListener("click",()=>{build.splice(Number(b.dataset.index),1);hasRun=false;renderBuild();resetResult()}));
 let draggedIndex=null;
 document.querySelectorAll(".build-item").forEach(item=>{
  item.addEventListener("dragstart",e=>{draggedIndex=Number(item.dataset.index);item.classList.add("dragging");e.dataTransfer.effectAllowed="move";e.dataTransfer.setData("text/plain",String(draggedIndex));});
  item.addEventListener("dragover",e=>{e.preventDefault();e.dataTransfer.dropEffect="move";item.classList.add("drag-over");});
  item.addEventListener("dragleave",()=>item.classList.remove("drag-over"));
  item.addEventListener("drop",e=>{e.preventDefault();item.classList.remove("drag-over");const from=draggedIndex;const to=Number(item.dataset.index);if(from===null||from===to)return;const [moved]=build.splice(from,1);build.splice(to,0,moved);hasRun=false;renderBuild();resetResult();showFeedback("流程順序已調整！記得重新執行實驗。","");});
  item.addEventListener("dragend",()=>{draggedIndex=null;document.querySelectorAll(".build-item").forEach(el=>el.classList.remove("dragging","drag-over"));});
 });
}
function addPart(id){if(build.includes(id)){showFeedback("這個零件已經在組裝台了。你可以再選其他零件。","");return}build.push(id);hasRun=false;renderBuild();const p=parts.find(x=>x.id===id);showNote(p);resetResult()}
function showNote(p){$("learning-note").innerHTML='<div class="note-grid"><div><b>它是什麼？</b><p>'+p.desc+'</p></div><div><b>輸入 → 輸出</b><p>'+p.input+' → '+p.output+'</p></div><div><b>PM 要確認什麼？</b><p>'+p.pm+'</p></div></div>'}
function showFeedback(t,type){$("feedback").textContent=t;$("feedback").className="feedback "+(type||"")}
function resetResult(){$("answer").className="answer";$("answer").innerHTML="<span>AI 助理回答</span><p>組裝內容已更新，請重新執行實驗。</p>";$("system-state").textContent="系統狀態：等待測試";showFeedback("零件已更新。按下「執行實驗」檢查系統是否具備回答能力。","")}
function run(){
 const s=new Set(build);let ok=false,why="",answer="";
 if(level===1){ok=build.length>0;why=ok?"你已經開始認識系統零件。注意：單一技術通常只負責整套系統中的一個工作，不能獨立完成合約問答。":"先選一個零件，再執行實驗。";answer=ok?"已辨識你選擇的技術。單一零件還不能完成整套合約問答。":"目前沒有組裝任何零件。"}
 else{
 const missing=[];
 if(!s.has("llm"))missing.push("LLM：負責理解問題並產生回答");
 if(!s.has("prompt"))missing.push("Prompt：定義回答任務與格式");
 if(!s.has("rag"))missing.push("RAG：把文件檢索結果交給模型作答");
 if(!s.has("retrieve"))missing.push("Retrieval：從知識庫找出相關條款");
 if(!s.has("vector"))missing.push("Vector Database：保存可搜尋的向量資料");
 if(!s.has("embed"))missing.push("Embedding：將文字轉成向量");
 if(level>=2&&!s.has("chunk"))missing.push("Chunking：將長文件切成可檢索片段");
 if(level>=2&&!s.has("ocr"))missing.push("OCR：若來源是掃描檔，先辨識文字");
 if(level===3&&!s.has("guard"))missing.push("Guardrails：保護敏感資料並限制不安全回答");
 if(level===3&&!s.has("eval"))missing.push("Evaluation：用測試題驗證正確率");
 ok=missing.length===0;
 why=ok?"核心流程完整！系統能從合約知識庫找到付款條款，再由模型整理答案。":"目前流程還不完整。缺少："+missing.join("；");
 answer=ok?"根據合約第六條，付款期限為貨品驗收完成且收到發票後 30 日內。":"目前無法可靠回答付款期限。請檢查流程是否缺少必要零件，避免模型只憑一般知識猜答案。";
 if(ok&&s.has("guard"))answer+="（回答已通過安全規則檢查。）";
 if(ok&&s.has("eval"))answer+="（已完成基本測試檢核。）";
 }
 $("answer").className="answer "+(ok&&level>1?"success":level>1?"fail":"");
 $("answer").innerHTML="<span>AI 助理回答</span><p>"+answer+"</p>";
 $("system-state").textContent="系統狀態："+(ok?"已完成模擬測試":"尚未通過測試");
 showFeedback(why,ok?"good":level===1?"":"bad");hasRun=true;
 if(ok&&level===1)showNote(parts.find(p=>p.id===build[build.length-1]));
}
function renderChallenge(){
 $("pm-challenge").hidden=level!==3;if(level!==3)return;
 $("challenge-content").innerHTML='<div class="challenge"><div class="challenge-card"><h4>📌 客戶需求</h4><p>客戶希望員工能查詢合約付款條件。下週要安排 20 位員工試用。合約含掃描 PDF，且不可讓不同客戶看到彼此資料。</p><h4>⚠️ 專案限制</h4><p>工程團隊本週只剩 3 個工作天；不能為了趕交期省略基本品質與權限測試。</p></div><div class="challenge-card"><h4>🧭 PM 決策</h4><p>請選擇你會優先安排的工作：</p><label class="choice"><input type="radio" name="decision" value="a">先做完整 Agent 自動化，功能越多越好。</label><label class="choice"><input type="radio" name="decision" value="b">先確認文件辨識、檢索正確性與客戶資料隔離，再縮小 MVP 試用範圍。</label><label class="choice"><input type="radio" name="decision" value="c">先上線，再請使用者回報 AI 哪裡答錯。</label><button class="primary-btn" id="decision-btn">提交 PM 決策</button><div id="decision-result" class="feedback">選擇後查看決策解析。</div></div></div>';
 $("decision-btn").addEventListener("click",()=>{const v=document.querySelector('input[name="decision"]:checked');const out=$("decision-result");if(!v){out.textContent="請先選擇一個決策。";return}if(v.value==="b"){out.textContent="判斷正確！PM 應先保護資料與確保核心答案品質，再控制 MVP 範圍，安排可驗收的小規模試用。";out.className="feedback good"}else{out.textContent="這個選擇風險偏高。AI 專案不能只追求功能或趕上線；資料權限與回答正確性是核心驗收條件。";out.className="feedback bad"}});
}
function setLevel(n){level=n;build=[];selected=null;hasRun=false;document.querySelectorAll(".level").forEach(b=>b.classList.toggle("active",Number(b.dataset.level)===level));$("level-label").textContent="LEVEL "+level+" / 3";$("progress-bar").style.width=(level/3*100)+"%";$("mission-title").textContent=levelInfo[level].title;$("mission-desc").textContent=levelInfo[level].desc;$("mission-icon").textContent=levelInfo[level].icon;renderParts();renderBuild();renderChallenge();resetResult();$("learning-note").innerHTML="<p>選擇一個零件，開始了解它在 AI 系統中的角色。</p>"}
document.querySelectorAll(".level").forEach(b=>b.addEventListener("click",()=>setLevel(Number(b.dataset.level))));
$("clear-btn").addEventListener("click",()=>{build=[];renderBuild();resetResult()});
$("run-btn").addEventListener("click",run);
setLevel(1);