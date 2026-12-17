'use strict';
// Only the pedagogical excerpt, not the model, images, relationship graph, or identity.
function karacterEducationArtifact(character, language) {
  const excerpt = typeof karacterEkoleExcerpt==='function' ? karacterEkoleExcerpt(character,language) : require('./ekole-export.js').karacterEkoleExcerpt(character,language);
  const x=excerpt.character;
  return {format:'koa.education-artifact/1',tool:'karacter',status:'candidate',
    summary:[x.name,x.role,x.intention].filter(Boolean).join(' — ').slice(0,2000)};
}
if(typeof module==='object')module.exports={karacterEducationArtifact};
