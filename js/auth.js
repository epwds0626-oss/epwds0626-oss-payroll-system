// 【R8.12.7】給与データはGoogleでログインした社長だけが読み書きできる（Firebaseのルールで制限）。
// 使い方: whenPayrollLogin(function(){ ...データを読み始める... });
// 誰が見られるかはFirebaseのルールが決める。ここでは実際に読めるかを確かめて、読めなければログイン画面を出す。
(function () {
  var started = false;

  function overlay() {
    var el = document.getElementById('authOverlay');
    if (el) return el;
    el = document.createElement('div');
    el.id = 'authOverlay';
    el.style.cssText = 'position:fixed;inset:0;z-index:10000;background:#0f1923;display:flex;align-items:center;justify-content:center;font-family:"Noto Sans JP",sans-serif';
    el.innerHTML =
      '<div style="background:#1c2837;border:1px solid #2a3a4a;border-radius:20px;padding:36px 32px;width:320px;text-align:center;color:#fff">' +
      '<div style="font-size:13px;color:#e8a020;letter-spacing:.1em;margin-bottom:20px;font-weight:600">One Table Design</div>' +
      '<div style="font-size:18px;font-weight:700;margin-bottom:8px">給与データ</div>' +
      '<div id="authMsg" style="font-size:12px;color:#aaa;margin-bottom:22px;line-height:1.7">Googleアカウントでログインしてください</div>' +
      '<button id="authBtn" style="width:100%;padding:13px;border:0;border-radius:10px;background:#fff;color:#222;font-size:15px;font-weight:700;cursor:pointer">Googleでログイン</button>' +
      '<button id="authOut" style="display:none;margin-top:12px;background:none;border:0;color:#888;font-size:12px;cursor:pointer;text-decoration:underline">別のアカウントでログインする</button>' +
      '</div>';
    document.body.appendChild(el);
    el.querySelector('#authBtn').onclick = signIn;
    el.querySelector('#authOut').onclick = function () { firebase.auth().signOut(); };
    return el;
  }
  function show(msg, wrongUser) {
    var el = overlay();
    el.style.display = 'flex';
    el.querySelector('#authMsg').textContent = msg;
    el.querySelector('#authOut').style.display = wrongUser ? 'inline' : 'none';
    el.querySelector('#authBtn').style.display = wrongUser ? 'none' : 'block';
  }
  function hide() { var el = document.getElementById('authOverlay'); if (el) el.style.display = 'none'; }

  function signIn() {
    var p = new firebase.auth.GoogleAuthProvider();
    p.setCustomParameters({ prompt: 'select_account' });
    firebase.auth().signInWithPopup(p).catch(function (e) {
      // ポップアップが使えない端末（スマホのアプリ内ブラウザなど）は画面を切り替えてログイン
      if (e && /popup|operation-not-supported/.test(e.code || '')) return firebase.auth().signInWithRedirect(p);
      show('ログインできませんでした（' + (e && e.code || e) + '）', false);
    });
  }

  window.whenPayrollLogin = function (start) {
    firebase.auth().onAuthStateChanged(function (user) {
      if (!user) { show('Googleアカウントでログインしてください', false); return; }
      // 実際に給与データを読めるか確かめる（読めるかどうかはFirebaseのルールが決める）
      firebase.database().ref('payroll/employees').limitToFirst(1).once('value').then(function () {
        hide();
        if (!started) { started = true; start(user); }
      }).catch(function () {
        show((user.email || 'このアカウント') + ' では給与データを見られません', true);
      });
    });
  };
})();
