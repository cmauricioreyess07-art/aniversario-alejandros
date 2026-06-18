const screens = [...document.querySelectorAll('.screen')];
const show = id => {
  screens.forEach(s => s.classList.remove('active'));
  document.getElementById(id).classList.add('active');
  if(id === 'constellation') startNameConstellation();
};

const softSound = () => {
  try{
    const ctx = new (window.AudioContext || window.webkitAudioContext)();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "sine";
    osc.frequency.value = 660;
    gain.gain.setValueAtTime(.0001, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(.08, ctx.currentTime+.02);
    gain.gain.exponentialRampToValueAtTime(.0001, ctx.currentTime+.55);
    osc.connect(gain).connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime+.6);
  }catch(e){}
};

document.getElementById('startBtn').addEventListener('click', () => show('sky'));

const clickArea = document.getElementById('clickArea');
const msg = document.getElementById('messageBox');
const toConst = document.getElementById('toConstellation');

const messages = [
  "Todo comenzó con una fecha que ahora guarda demasiados recuerdos.",
  "Hay momentos que parecen pequeños, pero terminan quedándose para siempre.",
  "Desde el 20/06/23, esta historia empezó a brillar diferente.",
  "Cada risa también merece su propia estrella.",
  "Algunas personas no solo llegan... también cambian el cielo.",
  "Este no es solo un cielo, es una forma bonita de recordar.",
  "Gracias por ser parte de tantos días especiales."
];

let starCount = 0;
let secretFound = false;
let constellationStarted = false;

clickArea.addEventListener('click', e => {
  const star = document.createElement('div');
  star.className = 'created-star';
  star.style.left = `${e.clientX}px`;
  star.style.top = `${e.clientY}px`;
  clickArea.appendChild(star);

  starCount++;
  msg.textContent = messages[(starCount-1) % messages.length];
  msg.classList.remove('hidden');
  softSound();

  if(starCount === 12 && !secretFound){
    secretFound = true;
    msg.textContent = "Secreto descubierto: esta historia tiene rincones que solo aparecen cuando alguien se toma el tiempo de explorar.";
  }

  if(starCount >= 16){
    toConst.classList.remove('hidden');
  }
});

toConst.addEventListener('click', () => show('constellation'));

const patterns = {
  A:[[0,5],[1,3],[2,1],[3,3],[4,5],[1,4],[2,4],[3,4]],
  L:[[0,1],[0,2],[0,3],[0,4],[0,5],[1,5],[2,5],[3,5]],
  E:[[0,1],[1,1],[2,1],[3,1],[0,2],[0,3],[1,3],[2,3],[0,4],[0,5],[1,5],[2,5],[3,5]],
  J:[[0,1],[1,1],[2,1],[3,1],[2,2],[2,3],[2,4],[1,5],[0,4]],
  N:[[0,5],[0,4],[0,3],[0,2],[0,1],[1,2],[2,3],[3,4],[3,5],[3,4],[3,3],[3,2],[3,1]],
  D:[[0,1],[0,2],[0,3],[0,4],[0,5],[1,1],[2,2],[2,3],[2,4],[1,5]],
  R:[[0,1],[0,2],[0,3],[0,4],[0,5],[1,1],[2,2],[1,3],[2,4],[3,5]],
  O:[[1,1],[2,1],[0,2],[3,2],[0,3],[3,3],[0,4],[3,4],[1,5],[2,5]]
};

const word = "ALEJANDRO";
const starName = document.getElementById('starName');
const constellationText = document.getElementById('constellationText');
const toFinal = document.getElementById('toFinal');

function addNameStar(x,y,delay){
  const s = document.createElement('div');
  s.className = 'name-star';
  s.style.left = x + '%';
  s.style.top = y + '%';
  s.style.animationDelay = `${delay}ms, ${delay+500}ms`;
  starName.appendChild(s);
  setTimeout(softSound, delay);
}

function addGuideLine(x1,y1,x2,y2,delay){
  const dx = x2-x1, dy = y2-y1;
  const len = Math.sqrt(dx*dx + dy*dy);
  const angle = Math.atan2(dy,dx) * 180/Math.PI;
  const line = document.createElement('div');
  line.className = 'guide-line';
  line.style.left = x1 + '%';
  line.style.top = y1 + '%';
  line.style.width = len + '%';
  line.style.transform = `rotate(${angle}deg)`;
  line.style.animationDelay = `${delay}ms`;
  starName.appendChild(line);
}

function startNameConstellation(){
  if(constellationStarted) return;
  constellationStarted = true;

  const startX = 4;
  const gap = 10.5;
  const cellX = 1.9;
  const cellY = 8.5;
  const baseY = 18;
  let delay = 350;
  let allPoints = [];

  word.split('').forEach((letter, index) => {
    const pts = patterns[letter];
    const offsetX = startX + index * gap;

    let letterPoints = pts.map(([cx,cy]) => ({
      x: offsetX + cx * cellX,
      y: baseY + cy * cellY
    }));

    letterPoints.forEach((p, i) => {
      addNameStar(p.x, p.y, delay);
      if(i > 0){
        const prev = letterPoints[i-1];
        addGuideLine(prev.x+.5, prev.y+.5, p.x+.5, p.y+.5, delay+180);
      }
      delay += 150;
    });

    allPoints = allPoints.concat(letterPoints);
    delay += 260;
  });

  setTimeout(() => {
    constellationText.classList.remove('hidden');
    toFinal.classList.remove('hidden');
  }, delay + 800);
}

document.getElementById('toFinal').addEventListener('click', () => show('final'));

document.addEventListener('mousemove', e=>{
  const x = (e.clientX / innerWidth - .5) * 18;
  const y = (e.clientY / innerHeight - .5) * 18;
  document.querySelector('.space-bg').style.transform = `translate(${x}px,${y}px) scale(1.04)`;
});
