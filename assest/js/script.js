
    // ---------- Guardian state ----------
    const avatar = document.getElementById('avatar');
    const avatarMini = document.getElementById('avatarMini');
    const seasonTag = document.getElementById('seasonTag');
    const miniLine = document.getElementById('miniLine');
    const stageLabel = document.getElementById('stageLabel');
    const stageProgress = document.getElementById('stageProgress');
    const regionSpan = document.getElementById('region');

    let state = {
      season: 'monsoon', // monsoon | harvest | drought
      stage: 0,          // 0 seed, 25 sprout, 60 growth, 90 mature, 100 harvest
      region: 'Malabar'
    };

    // ---------- Visuals ----------
    function setAvatarBySeason(){
      let bg = '#2e7d32', emoji = '🟢';
      if(state.season==='monsoon'){ bg = getCSS('--rk-rain'); emoji='🌧️'; }
      if(state.season==='harvest'){ bg = getCSS('--rk-gold'); emoji='🌾'; }
      if(state.season==='drought'){ bg = '#a1887f'; emoji='☀️'; }
      avatar.style.background = bg;
      avatarMini.style.background = bg;
      avatar.textContent = emoji;
      avatarMini.textContent = emoji;
      seasonTag.textContent = cap(state.season);
      seasonTag.className = 'badge rounded-pill ' + (state.season==='harvest' ? 'text-bg-warning' : state.season==='monsoon' ? 'text-bg-primary' : 'text-bg-secondary');
    }
    function getCSS(v){return getComputedStyle(document.documentElement).getPropertyValue(v)}
    function cap(s){return s.charAt(0).toUpperCase()+s.slice(1)}

    function updateStage(delta){
      state.stage = Math.min(100, Math.max(0, state.stage + delta));
      let label = 'Seed';
      if(state.stage>=10) label='Sprout';
      if(state.stage>=40) label='Growth';
      if(state.stage>=80) label='Mature';
      if(state.stage>=100) label='Harvest Ready';
      stageLabel.textContent = label;
      stageProgress.style.width = state.stage + '%';
      if(state.stage===100){
        celebrate('Harvest ready! Grain moisture optimal.');
      }
    }

    // ---------- Actions ----------
    const act = {
      sow(){ updateStage(10); tip('Good sowing! Keep irrigation light for 3 days.', 'success'); },
      irrigate(){ updateStage(8); tip(waterLine(), 'primary'); },
      nutrient(){ updateStage(12); tip('Apply nitrogen booster this week for greener leaves.', 'warning'); },
      protect(){ updateStage(6); tip('Pest risk high. Set pheromone traps and inspect leaves.', 'danger'); },
      harvest(){ updateStage(100-state.stage); }
    };

    function waterLine(){
      return state.season==='monsoon' ? 'Rain likely — skip irrigation today.' : state.season==='drought' ? 'Irrigate early morning to reduce evaporation.' : 'Maintain soil moisture at 60%.';
    }

    // ---------- UI Helpers ----------
    function tip(message, variant='secondary'){
      const id = 't'+Math.random().toString(36).slice(2);
      const toast = document.createElement('div');
      toast.className = 'toast align-items-center text-bg-'+variant+' border-0';
      toast.id = id;
      toast.role = 'alert';
      toast.innerHTML = `<div class="d-flex"><div class="toast-body">${message}</div><button type="button" class="btn-close btn-close-white me-2 m-auto" data-bs-dismiss="toast" aria-label="Close"></button></div>`;
      document.getElementById('toastArea').appendChild(toast);
      const t = new bootstrap.Toast(toast,{delay:3500});
      t.show();
      miniLine.textContent = '“'+message+'”';
    }

    function celebrate(message){
      tip('🎉 '+message, 'success');
    }

    // ---------- Event wiring ----------
    document.getElementById('btnStart').addEventListener('click',()=>{
      updateStage(5);
      const m = new bootstrap.Modal('#onboard');
      m.show();
    });
    document.getElementById('tipBtn').addEventListener('click',()=>tip(randomTip(), 'secondary'));

    document.getElementById('actSow').addEventListener('click', act.sow);
    document.getElementById('actIrrigate').addEventListener('click', act.irrigate);
    document.getElementById('actNutrient').addEventListener('click', act.nutrient);
    document.getElementById('actProtect').addEventListener('click', act.protect);
    document.getElementById('actHarvest').addEventListener('click', act.harvest);

    document.querySelectorAll('.season-opt').forEach(el=>{
      el.addEventListener('click', e=>{
        e.preventDefault();
        state.season = el.dataset.season;
        setAvatarBySeason();
        tip('Season set to '+cap(state.season)+'.', state.season==='harvest'?'warning':state.season==='monsoon'?'primary':'secondary');
      })
    })

    document.getElementById('startFlow').addEventListener('click',()=>{
      tip('We’ll set reminders for irrigation & nutrients.', 'success');
    });

    document.getElementById('btnPreviewPlan').addEventListener('click',()=>{
      document.getElementById('planPreview').classList.remove('d-none');
      const r = document.getElementById('regionInput').value.trim();
      if(r){ state.region = r; regionSpan.textContent = 'Region: '+r; }
      tip('Plan ready. I’ll adapt weekly based on weather.', 'secondary');
    });

    // Demo alert buttons
    document.getElementById('demoRain').addEventListener('click',()=> tip('Rain in 6h. Pause irrigation today.','primary'));
    document.getElementById('demoPest').addEventListener('click',()=> tip('Brown planthopper risk rising — inspect lower leaves.','danger'));
    document.getElementById('demoHarvest').addEventListener('click',()=> celebrate('Yield window optimal. Harvest in next 48h.'));

    // Utilities
    function randomTip(){
      const lines = [
        'Test soil moisture at 5 cm depth before watering.',
        'Use mulch to retain moisture and reduce weeds.',
        'Early morning irrigation lowers evaporation.',
        'Keep records — small notes make big yields.',
        'Spot 3+ pests per leaf? Consider organic control.'
      ];
      return lines[Math.floor(Math.random()*lines.length)];
    }

    // Initial paint
    setAvatarBySeason();
    updateStage(0);