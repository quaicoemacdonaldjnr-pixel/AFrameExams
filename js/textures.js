(function () {
  function paintGrass() {
    const c = document.getElementById('tex-grass');
    const ctx = c.getContext('2d');
    ctx.fillStyle = '#4d7c4a';
    ctx.fillRect(0, 0, 256, 256);
    for (let i = 0; i < 2400; i++) {
      const x = Math.random() * 256;
      const y = Math.random() * 256;
      ctx.fillStyle = i % 2 === 0 ? 'rgba(134, 189, 108, 0.28)' : 'rgba(34, 66, 36, 0.26)';
      ctx.fillRect(x, y, 2, 5);
    }
  }

  function paintPath() {
    const c = document.getElementById('tex-path');
    const ctx = c.getContext('2d');
    ctx.fillStyle = '#d6cbb8';
    ctx.fillRect(0, 0, 256, 256);
    ctx.strokeStyle = 'rgba(120, 113, 108, 0.35)';
    ctx.lineWidth = 2;
    for (let y = 0; y < 256; y += 32) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(256, y);
      ctx.stroke();
    }
    for (let x = 0; x < 256; x += 64) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, 256);
      ctx.stroke();
    }
  }

  function paintWood() {
    const c = document.getElementById('tex-wood');
    const ctx = c.getContext('2d');
    ctx.fillStyle = '#8b5a2b';
    ctx.fillRect(0, 0, 256, 256);
    for (let y = 0; y < 256; y += 16) {
      ctx.fillStyle = y % 32 === 0 ? 'rgba(55, 30, 12, 0.25)' : 'rgba(180, 130, 80, 0.16)';
      ctx.fillRect(0, y, 256, 6);
    }
  }

  function paintWater() {
    const c = document.getElementById('tex-water');
    const ctx = c.getContext('2d');
    ctx.fillStyle = '#0ea5e9';
    ctx.fillRect(0, 0, 256, 256);
    ctx.strokeStyle = 'rgba(224, 242, 254, 0.45)';
    ctx.lineWidth = 2;
    for (let y = 16; y < 256; y += 28) {
      ctx.beginPath();
      for (let x = 0; x <= 256; x += 16) {
        const wave = Math.sin((x + y) * 0.08) * 4;
        if (x === 0) ctx.moveTo(x, y + wave);
        else ctx.lineTo(x, y + wave);
      }
      ctx.stroke();
    }
  }

  paintGrass();
  paintPath();
  paintWood();
  paintWater();
})();
