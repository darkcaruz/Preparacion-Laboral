import test from 'node:test';
import assert from 'node:assert/strict';
import {inhBank,inhTopics,technicalPoints,estimateSelection,inhInterview,sourceLinks} from '../src/inh-data.js';
const questions=inhBank(3);
test('98 preguntas válidas con claves estables, únicas y 4 opciones distintas',()=>{
 assert.equal(questions.length,98);
 assert.equal(new Set(questions.map(q=>q.id)).size,98);
 for(const q of questions){
  assert.equal(q.m,3);assert.match(q.id,/^inh-/);assert.equal(q.options.length,4);assert.equal(new Set(q.options).size,4);
  assert.ok(q.options[q.answer]);assert.ok(q.explanation);
 }
});
test('10 temas técnicos con 9 preguntas por tema y 8 competencias',()=>{
 assert.equal(inhTopics.length,11);
 assert.equal(inhTopics.filter(t=>t.id!=='competencias').length,10);
 for(const t of inhTopics){
  assert.equal(questions.filter(q=>q.topic===t.id).length,t.id==='competencias'?8:9);
  assert.ok(t.lesson.length>=3);assert.equal(t.case.length,2);
  for(const link of t.source)assert.ok(sourceLinks[link][1].startsWith('https://'));
 }
 assert.equal(inhInterview.length,13);
});
test('escala técnica exacta de 50 preguntas',()=>{
 for(const [correct,points] of [[0,0],[34,0],[35,10],[42,10],[43,15],[50,15]])assert.equal(technicalPoints(correct,50),points);
 assert.equal(technicalPoints(0,0),0);
});
test('estimador respeta filtros, no solo total',()=>{
 const perfect={tech:15,title:20,courses:10,training:10,experience:10,psych:15,global:20};
 assert.deepEqual(estimateSelection(perfect),{total:100,admissible:true});
 assert.deepEqual(estimateSelection({...perfect,tech:0}),{total:85,admissible:false});
 assert.equal(estimateSelection({...perfect,title:0}).admissible,false);
 assert.equal(estimateSelection({...perfect,experience:0}).admissible,false);
 assert.equal(estimateSelection({...perfect,psych:0}).admissible,false);
 assert.equal(estimateSelection({...perfect,global:0}).admissible,false);
 assert.deepEqual(estimateSelection({tech:10,title:20,courses:0,training:0,experience:5,psych:5,global:10}),{total:50,admissible:true});
});

test('pantallas del módulo muestran todos los temas, caso, entrevista y estimador',async()=>{
 const ui=await import('../src/inh-ui.js');
 const home=ui.inhPage([],questions,false);
 assert.match(home,/50 preguntas/);assert.match(home,/60 min/);
 for(const t of inhTopics){assert.ok(home.includes(t.title));assert.match(ui.inhStudyPage(t.id),/Ver solución razonada/)}
 assert.match(ui.inhInterviewPage(),/data-inh-star="3"/);
 assert.match(ui.inhDocsPage(),/data-inh-stage="global"/);
});
