(function () {
  // Rotating fan / decorative component
  AFRAME.registerComponent('resort-spin', {
    schema: { speed: { type: 'number', default: 180 } },
    tick: function (time, timeDelta) {
      const dt = (timeDelta || 16) / 1000;
      this.el.object3D.rotation.y += THREE.MathUtils.degToRad(this.data.speed * dt);
    }
  });

  // Animated water ripple offset
  AFRAME.registerComponent('resort-water', {
    tick: function (time) {
      const mesh = this.el.getObject3D('mesh');
      if (!mesh || !mesh.material || !mesh.material.map) return;
      mesh.material.map.offset.x = (time * 0.00008) % 1;
      mesh.material.map.offset.y = (time * 0.00005) % 1;
    }
  });

  // Reusable chalet prefab (ECS composition)
  AFRAME.registerComponent('resort-chalet', {
    schema: { accent: { type: 'color', default: '#0ea5e9' } },
    init: function () {
      const el = this.el;
      const deck = document.createElement('a-box');
      deck.setAttribute('position', '0 0.2 0');
      deck.setAttribute('width', '8.2');
      deck.setAttribute('height', '0.4');
      deck.setAttribute('depth', '7.2');
      deck.setAttribute('material', 'src: #tex-wood; roughness: 0.7');
      el.appendChild(deck);

      const body = document.createElement('a-box');
      body.setAttribute('position', '0 1.85 -0.4');
      body.setAttribute('width', '6.6');
      body.setAttribute('height', '3.0');
      body.setAttribute('depth', '5.2');
      body.setAttribute('color', '#f8fafc');
      el.appendChild(body);

      const roof = document.createElement('a-box');
      roof.setAttribute('position', '0 3.55 0.2');
      roof.setAttribute('width', '8.6');
      roof.setAttribute('height', '0.28');
      roof.setAttribute('depth', '7.6');
      roof.setAttribute('rotation', '14 0 0');
      roof.setAttribute('color', this.data.accent);
      el.appendChild(roof);

      const bed = document.createElement('a-box');
      bed.setAttribute('position', '0 0.85 1.8');
      bed.setAttribute('width', '2.2');
      bed.setAttribute('height', '0.55');
      bed.setAttribute('depth', '2.3');
      bed.setAttribute('color', '#ffffff');
      el.appendChild(bed);
    }
  });

  // Reusable dining table + chairs
  AFRAME.registerComponent('resort-table', {
    init: function () {
      const el = this.el;
      const top = document.createElement('a-cylinder');
      top.setAttribute('position', '0 1.15 0');
      top.setAttribute('radius', '1.05');
      top.setAttribute('height', '0.1');
      top.setAttribute('color', '#f8fafc');
      el.appendChild(top);

      const leg = document.createElement('a-cylinder');
      leg.setAttribute('position', '0 0.58 0');
      leg.setAttribute('radius', '0.12');
      leg.setAttribute('height', '1.15');
      leg.setAttribute('color', '#334155');
      el.appendChild(leg);

      const offsets = [
        [0, 1.35], [0, -1.35], [1.35, 0], [-1.35, 0]
      ];
      offsets.forEach(([x, z]) => {
        const chair = document.createElement('a-box');
        chair.setAttribute('position', `${x} 0.48 ${z}`);
        chair.setAttribute('width', '0.52');
        chair.setAttribute('height', '0.96');
        chair.setAttribute('depth', '0.52');
        chair.setAttribute('color', '#a16207');
        el.appendChild(chair);
      });
    }
  });

  // Procedural garden palms & shrubs (keeps polygon count lean)
  AFRAME.registerComponent('resort-garden', {
    init: function () {
      const spots = [
        [-9, 14], [9, 14], [-11, -4], [11, -4],
        [-26, 12], [26, 12], [-26, -12], [26, -12],
        [-12, -24], [12, -24], [0, -29]
      ];
      spots.forEach(([x, z], idx) => {
        const tree = document.createElement('a-entity');
        tree.setAttribute('position', `${x} 0 ${z}`);

        const trunk = document.createElement('a-cylinder');
        trunk.setAttribute('radius', '0.24');
        trunk.setAttribute('height', '5.2');
        trunk.setAttribute('position', '0 2.6 0');
        trunk.setAttribute('color', '#7c5836');
        tree.appendChild(trunk);

        const crown = document.createElement('a-cone');
        crown.setAttribute('radius-bottom', '2.3');
        crown.setAttribute('radius-top', '0.2');
        crown.setAttribute('height', '2.2');
        crown.setAttribute('position', '0 5.6 0');
        crown.setAttribute('color', idx % 2 === 0 ? '#2f855a' : '#276749');
        tree.appendChild(crown);

        const bush = document.createElement('a-sphere');
        bush.setAttribute('radius', '0.95');
        bush.setAttribute('position', '1.4 0.65 0.6');
        bush.setAttribute('color', '#48bb78');
        tree.appendChild(bush);

        this.el.appendChild(tree);
      });
    }
  });

  // Clickable info totem handler
  AFRAME.registerComponent('resort-info', {
    schema: {
      title: { type: 'string' },
      body: { type: 'string' }
    },
    init: function () {
      this.el.addEventListener('click', () => {
        const card = document.getElementById('info-card');
        document.getElementById('info-title').textContent = this.data.title;
        document.getElementById('info-body').textContent = this.data.body;
        card.style.display = 'block';
      });
    }
  });

  // Teleport + Day/Sunset/Night cycle controller
  AFRAME.registerComponent('resort-controls', {
    init: function () {
      const zones = {
        reception: { pos: '0 0 26.5', yaw: 0 },
        chalets:   { pos: '-6.5 0 4',    yaw: -90 },
        dining:    { pos: '6.5 0 2',     yaw: 90 },
        pool:      { pos: '0 0 -1.5',    yaw: 0 },
        garden:    { pos: '0 0 -24',     yaw: 180 }
      };

      const buttons = document.querySelectorAll('.nav-btn[data-zone]');
      buttons.forEach((btn) => {
        btn.addEventListener('click', () => {
          const z = zones[btn.dataset.zone];
          if (!z) return;
          this.el.setAttribute('position', z.pos);
          this.el.setAttribute('rotation', `0 ${z.yaw} 0`);
          buttons.forEach((b) => b.classList.remove('active'));
          btn.classList.add('active');
        });
      });

      const modes = [
        {
          name: 'Daytime',
          sky: '#8fd3f4',
          fog: '#cfe8f3',
          sunColor: '#fff6e0',
          sunIntensity: 1.6,
          ambIntensity: 0.55,
          accentIntensity: 1.4
        },
        {
          name: 'Sunset',
          sky: '#f4a261',
          fog: '#e9c46a',
          sunColor: '#ff9f43',
          sunIntensity: 1.1,
          ambIntensity: 0.4,
          accentIntensity: 2.2
        },
        {
          name: 'Night',
          sky: '#0f172a',
          fog: '#1e293b',
          sunColor: '#93c5fd',
          sunIntensity: 0.25,
          ambIntensity: 0.22,
          accentIntensity: 3.4
        }
      ];
      let modeIdx = 0;

      const cycleBtn = document.getElementById('btn-cycle-time');
      const statusLine = document.getElementById('status-line');
      cycleBtn.addEventListener('click', () => {
        modeIdx = (modeIdx + 1) % modes.length;
        const m = modes[modeIdx];
        document.getElementById('sky').setAttribute('color', m.sky);
        document.querySelector('a-scene').setAttribute('fog', `type: exponential; color: ${m.fog}; density: 0.011`);
        document.getElementById('sun-light').setAttribute('light', `type: directional; color: ${m.sunColor}; intensity: ${m.sunIntensity}; castShadow: true`);
        document.getElementById('ambient-light').setAttribute('light', `type: ambient; color: #dceeff; intensity: ${m.ambIntensity}`);
        document.getElementById('light-reception').setAttribute('intensity', m.accentIntensity);
        document.getElementById('light-dining').setAttribute('intensity', m.accentIntensity);
        statusLine.textContent = `Mode: ${m.name} · Ready`;
      });

      document.getElementById('info-close').addEventListener('click', () => {
        document.getElementById('info-card').style.display = 'none';
      });
    }
  });
})();
