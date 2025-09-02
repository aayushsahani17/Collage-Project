 const noticesKey = 'ssportal_notices_v1';
    const noticesList = document.getElementById('noticesList');
    const noticeText = document.getElementById('noticeText');
    const addNoticeBtn = document.getElementById('addNoticeBtn');

    function loadNotices(){
      const raw = localStorage.getItem(noticesKey);
      let arr = [];
      try{ arr = raw ? JSON.parse(raw) : []; } catch(e){ arr = []; }
      noticesList.innerHTML = '';
      if(arr.length === 0){
        noticesList.innerHTML = '<div class="muted">No notices yet. Add one from the box below.</div>';
        return;
      }
      arr.slice().reverse().forEach(n => {
        const div = document.createElement('div');
        div.className = 'notice';
        div.innerHTML = '<div class="meta">'+escapeHtml(n.date)+'</div><div class="msg">'+escapeHtml(n.text)+'</div>';
        noticesList.appendChild(div);
      });
    }

    function addNotice(){
      const txt = noticeText.value.trim();
      if(!txt) return alert('Please enter a short notice.');
      const raw = localStorage.getItem(noticesKey);
      let arr = [];
      try{ arr = raw ? JSON.parse(raw) : []; } catch(e){ arr = []; }
      arr.push({ text: txt, date: new Date().toLocaleString() });
      localStorage.setItem(noticesKey, JSON.stringify(arr));
      noticeText.value = '';
      loadNotices();
    }
    addNoticeBtn.addEventListener('click', addNotice);
    noticeText.addEventListener('keydown', (e)=>{ if(e.key==='Enter') addNotice(); });

    function escapeHtml(s){
      return String(s).replace(/[&<>"']/g, m => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[m]));
    }
    function loadNotices(){
  const raw = localStorage.getItem(noticesKey);
  let arr = [];
  try{ arr = raw ? JSON.parse(raw) : []; } catch(e){ arr = []; }
  noticesList.innerHTML = '';
  if(arr.length === 0){
    noticesList.innerHTML = '<div class="muted">No notices yet. Add one from the box below.</div>';
    return;
  }
  arr.slice().reverse().forEach((n, idx) => {
    const div = document.createElement('div');
    div.className = 'notice';
    div.innerHTML = `
      <div class="meta">${escapeHtml(n.date)}</div>
      <div class="msg" id="msg-${idx}">${escapeHtml(n.text)}</div>
      <div class="notice-actions">
        <button class="btn-edit" onclick="editNotice(${idx})">✏️ Edit</button>
        <button class="btn-del" onclick="deleteNotice(${idx})">🗑️ Delete</button>
      </div>`;
    noticesList.appendChild(div);
  });
}


    
   
    loadNotices();

    
    document.addEventListener('keydown', (e)=>{
      if(e.key === 'Escape'){
        closeCourseModal();
        closeAuthModal();
      }
    });

   
    (function seedNotices(){
      const raw = localStorage.getItem(noticesKey);
      try{
        const arr = raw ? JSON.parse(raw) : [];
        if(!arr || arr.length===0){
          const sample = [
            {text:'Semester Exams start 25 Sept — check schedule.', date:new Date().toLocaleString()},
            {text:'Placement workshop: Resume & Interview on 10 Sept (Auditorium).', date:new Date().toLocaleString()}
          ];
          localStorage.setItem(noticesKey, JSON.stringify(sample));
          loadNotices();
        }
      }catch(e){}
    })();
  