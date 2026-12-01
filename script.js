window.addEventListener('DOMContentLoaded', () => {

    const menuToggleBtn = document.getElementById('menu-toggle-btn');
    const navDrawerMenu = document.getElementById('nav-drawer-menu');
    const menuOverlayBg = document.getElementById('menu-overlay-bg');
    const menuLinks = document.querySelectorAll('.menu-link');

    if (menuToggleBtn && navDrawerMenu && menuOverlayBg) {
        // 1. MENUボタンを押したときの開閉
        menuToggleBtn.addEventListener('click', (event) => {
            event.stopPropagation();
            menuToggleBtn.classList.toggle('is-open');
            navDrawerMenu.classList.toggle('is-open');
            menuOverlayBg.classList.toggle('is-open');
        });

        // 2. 引き出しメニュー自体のクリックを保護
        navDrawerMenu.addEventListener('click', (event) => {
            event.stopPropagation(); 
        });

        // 3. メニューの中のリンクをクリックしたとき
        menuLinks.forEach(link => {
            link.addEventListener('click', () => {
                setTimeout(() => {
                    closeMenu();
                }, 100);
            });
        });

        // 4. メニューの外側（黒い背景部分）をクリックしたとき閉じる
        menuOverlayBg.addEventListener('click', () => {
            closeMenu();
        });
    }

    // メニューを完全に閉じる関数
    function closeMenu() {
        if(menuToggleBtn) menuToggleBtn.classList.remove('is-open');
        if(navDrawerMenu) navDrawerMenu.classList.remove('is-open');
        if(menuOverlayBg) menuOverlayBg.classList.remove('is-open');
    }

    // 5. スケジュールの開閉ボタンギミック
    const scheduleBtn = document.getElementById('schedule-toggle-btn');
    const scheduleContent = document.getElementById('schedule-content');
    if (scheduleBtn && scheduleContent) {
        scheduleBtn.addEventListener('click', () => {
            const isOpen = scheduleContent.classList.toggle('is-active');
            if (isOpen) {
                scheduleBtn.textContent = '❌ スケジュールを閉じる';
            } else {
                scheduleBtn.textContent = '📅 スケジュールを開く';
            }
        });
    }

    // 6. 普段の写真と、拡大した時の別写真を完全に連動させる処理
    const modal = document.getElementById('photo-modal');
    const modalCloseBtn = document.getElementById('modal-close-btn');
    const modalImg = document.getElementById('modal-img');
    const modalTitle = document.getElementById('modal-title');
    const modalText = document.getElementById('modal-text');

    document.querySelectorAll('.interactive-photo').forEach(photo => {
        const bgUrl = photo.getAttribute('data-bg');
        if (bgUrl) photo.style.backgroundImage = `url('${bgUrl}')`;

        photo.addEventListener('click', () => {
            const modalBgUrl = photo.getAttribute('data-modal-bg');
            const title = photo.getAttribute('data-title');
            const text = photo.getAttribute('data-text');
            
            if(modalImg && modalBgUrl) modalImg.style.backgroundImage = `url('${modalBgUrl}')`;
            
            const modalBody = document.querySelector('.modal-body');
            if (photo.classList.contains('calendar-img')) {
                if (modalBody) modalBody.style.display = 'none';
            } else {
                if (modalBody) modalBody.style.display = 'block';
            }

            if(modalTitle) modalTitle.textContent = title;
            if(modalText && text) {
                modalText.innerHTML = text;
            }
            if(modal) modal.classList.add('is-visible');
        });
    });

    if (modal && modalCloseBtn) {
        modalCloseBtn.addEventListener('click', () => { modal.classList.remove('is-visible'); });
        modal.addEventListener('click', () => { modal.classList.remove('is-visible'); });
        
        const modalWindow = modal.querySelector('.modal-window');
        if(modalWindow) modalWindow.addEventListener('click', (e) => { e.stopPropagation(); });
    }


    // ========================================================
    // 💡 【新機能】Q&Aのボタンをタッチしたときの開閉処理
    // ========================================================
    const qaButtons = document.querySelectorAll('.qa-question-btn');
    
    qaButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            // 1. タッチした質問ボタンの「＋」「ー」の見た目を切り替える
            btn.classList.toggle('is-active');
            
            // 2. ボタンのすぐ次にある回答（A）の部屋を狙い撃ちして開閉します
            const answer = btn.nextElementSibling;
            if (answer) {
                answer.classList.toggle('is-active');
            }
        });
    });

}); // 💡 これが全体の大きな箱を閉じるためのカッコです
// ==========================================
// お知らせ記事が5件を超えたら自動で「もっと見る」を出す処理
// ==========================================
document.addEventListener('DOMContentLoaded', () => {
  const blogItems = document.querySelectorAll('.blog-item');
  const moreBtn = document.getElementById('news-more-btn');
  const maxVisible = 5; // 最初に表示する件数
  let isExpanded = false;

  if (blogItems.length > maxVisible && moreBtn) {
    // 6件目以降を隠す
    blogItems.forEach((item, index) => {
      if (index >= maxVisible) {
        item.classList.add('is-hidden');
      }
    });

    // ボタンを表示する
    moreBtn.style.display = 'block';
    moreBtn.textContent = `もっと見る（全${blogItems.length}件）`;

    // ボタンを押した時の開閉処理
    moreBtn.addEventListener('click', () => {
      isExpanded = !isExpanded;
      blogItems.forEach((item, index) => {
        if (index >= maxVisible) {
          item.classList.toggle('is-hidden', !isExpanded);
        }
      });
      moreBtn.textContent = isExpanded ? '閉じる' : `もっと見る（全${blogItems.length}件）`;
    });
  }
});
