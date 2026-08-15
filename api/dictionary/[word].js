const MW_URL='https://www.dictionaryapi.com/api/v3/references/learners/json';

export default async function handler(req,res){
  res.setHeader('Access-Control-Allow-Origin',process.env.VOCABHUB_ORIGIN||'*');
  res.setHeader('Access-Control-Allow-Methods','GET,OPTIONS');
  if(req.method==='OPTIONS')return res.status(204).end();
  if(req.method!=='GET')return res.status(405).json({error:'Method not allowed'});
  const word=String(req.query.word||'').trim();
  if(!word||word.length>80)return res.status(400).json({error:'Invalid word'});
  if(!process.env.MERRIAM_WEBSTER_KEY)return res.status(503).json({error:'Dictionary provider is not configured'});
  try{
    const response=await fetch(`${MW_URL}/${encodeURIComponent(word)}?key=${encodeURIComponent(process.env.MERRIAM_WEBSTER_KEY)}`);
    if(!response.ok)return res.status(502).json({error:'Dictionary provider unavailable'});
    const data=await response.json();
    if(!Array.isArray(data)||typeof data[0]==='string')return res.status(200).json({word,senses:[],suggestions:data||[],source:'Merriam-Webster Learner’s Dictionary'});
    const entries=data.filter(entry=>entry&&typeof entry==='object'&&!entry.meta?.offensive),senses=[];
    for(const entry of entries){
      for(const definition of entry.def||[])collectSenses(definition.sseq,senses,entry.fl||'');
    }
    const audioName=entries.flatMap(e=>e.hwi?.prs||[]).map(p=>p.sound?.audio).find(Boolean)||'';
    return res.status(200).json({
      word,
      senses:senses.slice(0,12),
      audio:audioName?audioUrl(audioName):'',
      source:'Merriam-Webster Learner’s Dictionary'
    });
  }catch(error){
    return res.status(502).json({error:'Dictionary request failed'});
  }
}

function collectSenses(value,out,partOfSpeech){
  if(!Array.isArray(value))return;
  for(const item of value){
    if(Array.isArray(item)&&item[0]==='sense'&&item[1]){
      const sense=parseSense(item[1],partOfSpeech);
      if(sense.definition)out.push(sense);
      if(item[1].sdsense){const divided=parseSense(item[1].sdsense,partOfSpeech);if(divided.definition)out.push(divided)}
    }else if(Array.isArray(item))collectSenses(item,out,partOfSpeech);
  }
}

function parseSense(sense,partOfSpeech){
  let definition='',example='';
  for(const datum of sense.dt||[]){
    if(datum?.[0]==='text'&&!definition)definition=cleanMarkup(datum[1]);
    if(datum?.[0]==='vis'&&!example)example=cleanMarkup(datum[1]?.[0]?.t||'');
  }
  return {definition,example,partOfSpeech,synonyms:[],antonyms:[]};
}

function cleanMarkup(text=''){
  return String(text)
    .replace(/\{bc\}/g,'')
    .replace(/\{it\}|\{\/it\}|\{b\}|\{\/b\}|\{phrase\}|\{\/phrase\}/g,'')
    .replace(/\{[^}]+\}/g,'')
    .replace(/\s+/g,' ')
    .replace(/^[:;,\s]+/,'')
    .trim();
}

function audioUrl(name){
  const folder=/^bix/.test(name)?'bix':/^gg/.test(name)?'gg':/^[^a-z]/i.test(name)?'number':name[0].toLowerCase();
  return `https://media.merriam-webster.com/audio/prons/en/us/mp3/${folder}/${name}.mp3`;
}
