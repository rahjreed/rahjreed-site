import test from 'node:test';
import assert from 'node:assert/strict';
import {Game,speedProfile} from '../public/coconut-escape/engine.js';
import {SPAWN,worldForLevel} from '../public/coconut-escape/maze.js';

test('the first two mazes have distinct turf and four layouts share the golf course theme',()=>{
  const game=new Game();
  const layouts=new Set();
  for(let level=1;level<=4;level++){
    game.start(level);
    assert.equal(game.world.name,'Aruba Golf Course');
    assert.equal(game.world.style,'golf');
    layouts.add(game.layout);
  }
  assert.equal(layouts.size,4);
  assert.equal(worldForLevel(1).turf,'checkerboard');
  assert.equal(worldForLevel(2).turf,'putting green');
  assert.equal(worldForLevel(5).name,'Jamaica');
  assert.equal(worldForLevel(8).name,'Jamaica');
});

test('starting speeds and the drink boost match each difficulty',()=>{
  for(const [difficulty,player,boss] of [['easy',100,42],['normal',100,65],['expert',100,95],['god',125,120]]){
    const profile=speedProfile(1,difficulty);
    assert.equal(profile.player,player);
    assert.deepEqual(profile.bosses,Array(4).fill(boss));
    const game=new Game();
    game.start(1,undefined,difficulty);
    assert.ok(Math.abs(game.rates.powered/game.rates.player-1.125)<1e-10);
    game.level=500;
    game.loadLevel();
    assert.equal(game.difficulty,difficulty);
  }
});

test('smarter chase routing begins on level one above Easy',()=>{
  for(const [difficulty,level,expected] of [['easy',145,0],['easy',146,1],['normal',1,1],['expert',1,1],['god',1,1]]){
    const game=new Game();
    game.start(level,undefined,difficulty);
    let calls=0;
    const routeField=game.routeField.bind(game);
    game.routeField=target=>{calls++;return routeField(target);};
    game.wave=1;
    const boss=game.bosses[0];
    Object.assign(boss,SPAWN);
    game.bossDirection(boss,SPAWN);
    assert.equal(calls,expected);
  }
});

test('saved difficulty survives reload and older snapshots restore as Easy',()=>{
  const game=new Game();
  game.start(7,undefined,'god');
  const loaded=new Game();
  const state=game.snapshot();
  loaded.restoreState(state,'god');
  assert.equal(loaded.difficulty,'god');
  assert.equal(loaded.level,7);
  assert.throws(()=>loaded.restoreState(state,'easy'),/invalid or incompatible/);
  game.start(7,undefined,'easy');
  const legacy=game.snapshot();
  delete legacy.difficulty;
  loaded.restoreState(legacy,'easy');
  assert.equal(loaded.difficulty,'easy');
  assert.deepEqual(loaded.snapshot().items,legacy.items);
});
