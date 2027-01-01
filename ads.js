(function(){
  const ADS=[
    {id:'w1z4rd',title:'W1z4rDV1510n',copy:'A brain that grows from lived evidence, recalls what it was taught, and stays honest when it does not know.',href:'https://github.com/C4rr13rX/W1z4rDV1510n'},
    {id:'neural',title:'Neural Atlas',copy:'Follow living evidence from one spike to a whole network, with every claim cited.',href:'https://c4rr13rx.github.io/neural-atlas/'},
    {id:'hyper',title:'Hyp3rF0cu$',copy:'Decide which experiment to run next from signed measurements, not a single pass/fail label.',href:'https://github.com/C4rr13rX/Hyp3rF0cuS'},
    {id:'v0xy',title:'V0xy',copy:'Turn text into local speech, timing, and a cue sheet. The recording stays on this computer.',href:'https://github.com/C4rr13rX/V0xy'},
    {id:'revenir',title:'R3V3N!R',copy:'A datascience trading system that refuses real money until ghost evidence earns the right.',href:'https://github.com/C4rr13rX/CoolCryptoUtilities'},
    {id:'stars',title:'star-event-mapping',copy:'Map star events against historical sources and ask what survives contact with mainstream science.',href:'https://github.com/C4rr13rX/star-event-mapping'},
    {id:'patents',title:'PythonPatentSearch',copy:'Search patent records through a local GUI and keep the science trail inspectable.',href:'https://github.com/C4rr13rX/PythonPatentSearch'}
  ];
  const skip=(document.body.dataset.work||'').toLowerCase();
  const list=ADS.filter(a=>a.id!==skip);
  const slot=document.getElementById('adSlot');
  if(!slot||!list.length)return;
  let i=0;
  const paint=()=>{
    const ad=list[i%list.length];
    slot.innerHTML=`<a href="${ad.href}" target="_blank" rel="noopener noreferrer"><span class="adKicker">Also from C4rr13rX</span><strong>${ad.title}</strong><span>${ad.copy}</span></a>`;
    i+=1;
  };
  paint();
  setInterval(paint,3000);
})();
