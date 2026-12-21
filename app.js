const questions = [
"グループで意見がまとまらないとき、自分から方向性を提案することが多い。",
"予定を決めるとき、誰かに決めてもらう方が気楽だ。",
"みんなが迷っていたら、まず自分が動いてみる。",
"人の提案に乗って進める方が安心できる。",
"チームでは自然と進行役になることがある。",
"細かい方針は、信頼できる人に任せたい。",
"自分の考えをはっきり伝える方だ。",
"相手の希望を聞いてから自分の意見を決めることが多い。",
"トラブルが起きたら、自分が中心になって整理したい。",
"誰かがリードしてくれると集中しやすい。",
"遊びや外出の計画を立てるのが好きだ。",
"計画を立てるより、決まった予定に合わせる方が好きだ。",
"話し合いでは結論を出す役を担いやすい。",
"話し合いでは全員の意見を聞く役になりやすい。",
"新しいことを始めるとき、自分から提案する。",
"経験者のやり方を参考にして進めたい。",
"役割分担では責任の大きい役にも挑戦したい。",
"役割分担では補助やサポートの役が落ち着く。",
"意見が違う相手にも、自分の考えを説明できる。",
"意見が違うときは、相手の考えに合わせることが多い。",
"締め切りが近いと、自分から作業を割り振る。",
"締め切りが近いと、指示された作業に集中したい。",
"みんなの前で説明したり発表したりするのは苦ではない。",
"誰かの説明を聞き、必要なところを手伝う方が得意だ。",
"判断に迷ったら、自分で決めてから相談する。",
"判断に迷ったら、詳しい人に相談して決めたい。",
"場の空気を変えるために、自分から声をかける。",
"場の空気を見ながら、必要なときにそっと支える。",
"目標を決めて周りを引っ張ることにやりがいを感じる。",
"誰かの目標達成を支えることにやりがいを感じる。",
"ルールや進め方を提案することが多い。",
"決まったルールに沿って進める方がやりやすい。",
"初対面の人が多い場でも、自分から話題を出せる。",
"初対面の場では、相手から話しかけてもらうと話しやすい。",
"問題が起きたら、解決策をいくつか考えて提案する。",
"問題が起きたら、周りの案を聞いて協力する。",
"自分の判断で物事が進むと達成感がある。",
"信頼できる人の判断に合わせて動くと安心する。",
"イベントなどでは、準備や段取りを担当したくなる。",
"イベントなどでは、頼まれた仕事を丁寧にこなしたい。",
"必要なら、周囲に協力をお願いすることができる。",
"頼まれたことに応える形で協力するのが得意だ。",
"全体の進み具合を確認して声をかけることがある。",
"自分の担当に集中し、全体は担当者に任せたい。",
"新しい案を出して、まず試してみるのが好きだ。",
"良い案が出たら、それを実現するために動くのが好きだ。",
"意見を求められたら、結論を明確に伝える。",
"意見を求められたら、相手の考えも踏まえて答える。",
"自分が先頭に立つ場面でも、比較的落ち着いていられる。",
"誰かのサポート役として動くと、力を発揮しやすい。"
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
 const summary='【SM傾向診断 50｜非性的なコミュニケーション傾向】\n結果：'+label+'\n主導型（S傾向）：'+s+'%\nサポート型（M傾向）：'+m+'%\n'+desc+'\n\n【回答一覧】\n'+lines.join('\n');
 $('copyText').value=summary;
}
async function copy(text){try{await navigator.clipboard.writeText(text);$('copyStatus').textContent='コピーしました。';}catch(e){$('copyText').focus();$('copyText').select();document.execCommand('copy');$('copyStatus').textContent='コピー操作を実行しました。';}}
$('startBtn').addEventListener('click',start);
$('backBtn').addEventListener('click',()=>{if(current>0){current--;render();}});
$('copyBtn').addEventListener('click',()=>copy($('copyText').value));
$('aiBtn').addEventListener('click',()=>{const prompt='次の診断結果と回答一覧を、性的な意味づけをせず、日常のコミュニケーション・意思決定・チーム活動における傾向として分析してください。断定や医学的診断は避け、強み・気をつけたい点・具体的な活かし方をわかりやすく説明してください。\n\n'+$('copyText').value;copy(prompt);});
$('restartBtn').addEventListener('click',()=>{$('result').classList.add('hidden');$('intro').classList.remove('hidden');order=[];});
