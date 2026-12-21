const questions = [
  "相手との関係で、自然と自分がリードする立場になると心地よい。",
  "相手に予定や行き先を提案してもらうと、安心して楽しめる。",
  "自分から会話のきっかけを作り、相手の反応を見るのが好きだ。",
  "相手のペースに合わせて、ゆっくり距離を縮めたい。",
  "大事なことは自分から決めて、相手に提案することが多い。",
  "相手に選択を任せて、その決定を尊重する方が楽だ。",
  "相手が迷っているとき、選択肢を示して背中を押したい。",
  "自分の希望を聞いてもらいながら、一緒に決めたい。",
  "会話では自分が話題を広げ、相手を楽しませたい。",
  "相手が話を進めてくれると、自然体でいられる。",
  "関係の中で、頼られる存在になりたい。",
  "信頼できる相手には、弱音や迷いも見せたい。",
  "自分の考えや希望を、はっきり伝える方だ。",
  "相手の希望を先に聞いてから、自分の考えを伝えたい。",
  "二人で何かをするとき、段取りを考えるのが好きだ。",
  "相手が考えた計画に乗ってみるのも好きだ。",
  "意見が食い違ったら、話し合いをリードして解決したい。",
  "意見が違うときは、まず相手の話をじっくり聞きたい。",
  "相手に「任せて」と言われると、頼もしさを感じる。",
  "自分から「任せて」と言える関係が好きだ。",
  "相手の頑張りを認めて、言葉で励ますことが多い。",
  "相手から褒められたり励まされたりすると力が出る。",
  "二人の間のルールや約束を提案するのが得意だ。",
  "二人で相談して決めたルールに合わせるのが得意だ。",
  "相手が困っていたら、解決方法を考えて提案したい。",
  "困ったときは、相手に相談して一緒に考えたい。",
  "自分から連絡や会話を始めることが多い。",
  "相手から声をかけてもらうと、話しやすくなる。",
  "相手の目標を応援し、行動を後押ししたい。",
  "自分の目標を応援してくれる相手がいるとうれしい。",
  "関係が曖昧なときは、自分から気持ちや考えを確認したい。",
  "相手の気持ちがまとまるまで、急かさず待ちたい。",
  "一緒に過ごす時間や内容を、自分から提案したい。",
  "相手の提案に合わせて、新しいことを経験したい。",
  "相手が緊張していたら、自分から場を和ませたい。",
  "自分が緊張しているときは、相手に安心させてもらいたい。",
  "相手に頼られると、期待に応えたいと思う。",
  "相手に頼ることも、信頼の表れだと思う。",
  "話し合いでは、結論や次の行動を決める役になりやすい。",
  "話し合いでは、相手の気持ちを整理する役になりやすい。",
  "自分の希望を伝え、相手にも希望を聞くことができる。",
  "相手の希望を優先しすぎず、自分の希望も大切にしたい。",
  "相手が決めたことを、前向きにサポートするのが好きだ。",
  "自分の提案を相手が受け入れてくれるとうれしい。",
  "関係の中では、積極的に行動する方だ。",
  "関係の中では、相手の出方を見ながら行動する方だ。",
  "相手と問題が起きたら、自分から話し合いを始めたい。",
  "問題が起きたら、落ち着いて話せるタイミングを待ちたい。",
  "自分がリードする時も、相手の同意や気持ちを確認したい。",
  "相手にリードしてもらう時も、自分の意思をきちんと伝えたい."
];
const options = [
 {label:"とても当てはまる",value:2},
 {label:"少し当てはまる",value:1},
 {label:"どちらともいえない",value:0},
 {label:"あまり当てはまらない",value:-1},
 {label:"まったく当てはまらない",value:-2}
];
const $ = id => document.getElementById(id);
let order = [], answers = Array(50).fill(null), current = 0;
function shuffle(a){const b=[...a];for(let i=b.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[b[i],b[j]]=[b[j],b[i]];}return b;}
function start(){answers=Array(50).fill(null);current=0;$('intro').classList.add('hidden');$('result').classList.add('hidden');$('quiz').classList.remove('hidden');render();}
function render(){
 $('counter').textContent='QUESTION '+String(current+1).padStart(2,'0')+' / 50';
 $('percent').textContent=Math.round((current+1)/50*100)+'%';
 $('progressBar').style.width=(current+1)/50*100+'%';
 $('questionText').textContent=questions[current];
 $('backBtn').disabled=current===0;
 const host=$('choices');host.innerHTML='';
 if(!order[current]) order[current]=shuffle(options);
 order[current].forEach((o,i)=>{const b=document.createElement('button');b.className='choice'+(answers[current]===o.value?' selected':'');b.type='button';b.innerHTML='<span class="dot">'+(answers[current]===o.value?'✓':'')+'</span><span></span>';b.querySelector('span:last-child').textContent=o.label;b.addEventListener('click',()=>{answers[current]=o.value;if(current===49)showResult();else{current++;render();}});host.appendChild(b);});
}
function showResult(){
 $('quiz').classList.add('hidden');$('result').classList.remove('hidden');
 const total=answers.reduce((a,b)=>a+b,0), s=Math.round((total+100)/200*100), m=100-s;
 let label,desc,advice;
 if(s>=70){label='S傾向・主導タイプ';desc='自分から方向性を示し、周囲を動かすことに比較的なじみやすいタイプ。';advice='周囲の意見を聞く時間も意識すると、あなたの提案がさらに活きそうです。';}
 else if(s>=56){label='ややS傾向・提案タイプ';desc='必要な場面では前に出つつ、相手に合わせる柔軟さも持つ傾向です。';advice='自分が進める場面と、相手に任せる場面を使い分けるとよさそうです。';}
 else if(s>44){label='バランス型';desc='主導することと、周囲を支えることの両方を状況に応じて選びやすいタイプ。';advice='相手や状況によって立ち回りを変えられることが強みになりそうです。';}
 else if(s>30){label='ややM傾向・サポートタイプ';desc='周囲の考えを受け止め、協力しながら物事を進める傾向です。';advice='自分の希望や意見も遠慮せず伝えると、協力関係がよりスムーズになりそうです。';}
 else{label='M傾向・協調タイプ';desc='信頼できる人と協力し、決まった方向性を支えることになじみやすい傾向です。';advice='サポート力を活かしつつ、ときには小さな提案から試してみるのもよさそうです。';}
 $('resultLabel').textContent=label;$('resultDescription').textContent=desc;$('resultAdvice').textContent=advice;
 $('sScore').textContent=s+'%';$('mScore').textContent=m+'%';$('sMeter').style.width=s+'%';$('mMeter').style.width=m+'%';
 const lines=questions.map((q,i)=>(i+1)+'. '+q+'\n回答：'+options.find(o=>o.value===answers[i]).label);
 const summary='【SM傾向診断 50｜関係性・主導権の心理傾向】\n結果：'+label+'\n主導型（S傾向）：'+s+'%\nサポート型（M傾向）：'+m+'%\n'+desc+'\n\n【回答一覧】\n'+lines.join('\n');
 $('copyText').value=summary;
}
async function copy(text){try{await navigator.clipboard.writeText(text);$('copyStatus').textContent='コピーしました。';}catch(e){$('copyText').focus();$('copyText').select();document.execCommand('copy');$('copyStatus').textContent='コピー操作を実行しました。';}}
$('startBtn').addEventListener('click',start);
$('backBtn').addEventListener('click',()=>{if(current>0){current--;render();}});
$('copyBtn').addEventListener('click',()=>copy($('copyText').value));
$('aiBtn').addEventListener('click',()=>{const prompt='次の診断結果と回答一覧を、恋愛や親しい人間関係における主導性・受け身・信頼・距離感・コミュニケーションの傾向として分析してください。性的な内容には踏み込まず、本人の同意や境界線を尊重し、断定や医学的診断を避けて、強み・気をつけたい点・具体的な活かし方を説明してください。\n\n'+$('copyText').value;copy(prompt);});
$('restartBtn').addEventListener('click',()=>{$('result').classList.add('hidden');$('intro').classList.remove('hidden');order=[];});
