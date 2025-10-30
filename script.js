// script.js — منطق بازی و رسم بردارها با p5.js (بدون صدا، آرام و آموزشی)
let x = 3, y = 4, k = 2;
let sketch; // p5 instance

// پس از لود شدن DOM، اسکریپت را راه‌اندازی می‌کنیم
document.addEventListener('DOMContentLoaded', () => {
  const calcBtn = document.getElementById('calcBtn');
  const resetBtn = document.getElementById('resetBtn');
  const resultText = document.getElementById('resultText');

  calcBtn.addEventListener('click', () => {
    x = parseFloat(document.getElementById('x').value) || 0;
    y = parseFloat(document.getElementById('y').value) || 0;
    k = parseFloat(document.getElementById('k').value) || 1;

    updateResult();
    // دوباره رسم کن
    if (sketch && typeof sketch.redrawCanvas === 'function') sketch.redrawCanvas();
  });

  resetBtn.addEventListener('click', () => {
    document.getElementById('x').value = 3;
    document.getElementById('y').value = 4;
    document.getElementById('k').value = 2;
    x = 3; y = 4; k = 2;
    updateResult();
    if (sketch && typeof sketch.redrawCanvas === 'function') sketch.redrawCanvas();
  });

  updateResult(); // مقدار اولیه نمایش
});

// نمایش متن نتیجه به فارسی
function updateResult(){
  const newX = roundTo(k * x, 3);
  const newY = roundTo(k * y, 3);
  const directionText = (k < 0) ? 'و در جهت مخالف قرار دارد.' : 'و در همان جهت قرار دارد.';
  const signText = (k === 0) ? ' (ضریب صفر است؛ بردار صفر شده)' : '';
  document.getElementById('resultText').innerText = `بردار جدید: (${newX}, ${newY}) ${directionText}${signText}`;
}

// گرد کردن مناسب نمایش
function roundTo(n, d){
  const p = Math.pow(10, d || 2);
  return Math.round(n * p) / p;
}

/* ---------- p5 sketch ---------- */
(function(){
  const sketchFunc = (p) => {
    // سایز های متناسب با ظرف canvas
    let scaleFactor = 10; // پیکسل در هر واحد
    p.setup = function(){
      const holder = document.getElementById('sketch-holder');
      const w = holder.clientWidth;
      const canvas = p.createCanvas(w - 12, w - 12); // کمی padding داخلی کم کن
      canvas.parent('sketch-holder');
      p.noLoop();
      p.pixelDensity(1);
    };

    p.windowResized = function(){
      const holder = document.getElementById('sketch-holder');
      const w = holder.clientWidth;
      p.resizeCanvas(Math.max(220, w - 12), Math.max(220, w - 12));
      if (typeof p.redraw === 'function') p.redraw();
    };

    p.redrawCanvas = function(){
      p.redraw();
    };

    p.draw = function(){
      p.clear();
      // پس‌زمینه ملایم داخل بوم
      p.push();
      p.translate(0,0);
      p.noStroke();
      // grid subtle
      const w = p.width, h = p.height;
      p.background(255, 255, 255, 0);
      // بکشیدن شبکه مختصر
      p.stroke(220,230,240);
      p.strokeWeight(1);
      const step = Math.max(20, Math.min(40, Math.round(Math.min(w,h)/12)));
      for(let gx = step; gx < w; gx += step){
        p.line(gx, 0, gx, h);
        p.line(0, gx, w, gx);
      }
      p.pop();

      // مرکز
      p.push();
      p.translate(p.width / 2, p.height / 2);
      // محورها
      p.stroke(140);
      p.strokeWeight(1.4);
      p.line(-p.width/2 + 6, 0, p.width/2 - 6, 0);
      p.line(0, -p.height/2 + 6, 0, p.height/2 - 6);

      // نشانگر پیکسل بر واحد متناسب با اندازه بوم
      const unit = Math.max(12, Math.round(Math.min(p.width,p.height)/30));
      const toPX = (v) => v * unit;

      // بردار اولیه (سبز)
      p.stroke(46, 160, 113);
      p.strokeWeight(3);
      p.push();
      p.line(0, 0, toPX(x), -toPX(y));
      // سر پیکان
      drawArrowHead(p, toPX(x), -toPX(y), 10);
      p.pop();

      // بردار جدید (آبی یا قرمز اگر منفی)
      const isNegative = (k < 0);
      p.stroke(isNegative ? [224,75,75] : [43,143,214]);
      p.strokeWeight(3);
      p.push();
      p.line(0, 0, toPX(k * x), -toPX(k * y));
      drawArrowHead(p, toPX(k * x), -toPX(k * y), 10);
      p.pop();

      // برچسب مختصات
      p.noStroke();
      p.fill(30);
      p.textAlign(p.LEFT, p.TOP);
      p.textSize(Math.max(12, Math.round(p.width/26)));
      p.text(`A(${x}, ${y})`, 10 - p.width/2, 10 - p.height/2);
      p.textSize(Math.max(12, Math.round(p.width/26)));
      p.text(`kA(${roundTo(k*x,2)}, ${roundTo(k*y,2)})`, 10 - p.width/2, 28 - p.height/2);

      p.pop();
    };

    function drawArrowHead(p, tx, ty, size){
      // ساده و آموزشی
      p.push();
      p.translate(tx, ty);
      p.rotate(Math.atan2(ty, tx));
      p.fill(30);
      p.noStroke();
      p.triangle(-size, -size/2, -size, size/2, 0, 0);
      p.pop();
    }
  };

  sketch = new p5(sketchFunc);

  // اجازه بده موقع load اولیه رسم شود
  window.addEventListener('load', () => {
    if (sketch && typeof sketch.redrawCanvas === 'function') sketch.redrawCanvas();
  });
})();
