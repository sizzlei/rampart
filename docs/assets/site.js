{
  // 코드 블록 복사 버튼: <div class="code"><pre>…</pre><button class="copy" type="button">복사</button></div>
  for (const b of document.querySelectorAll('.copy')) {
    b.addEventListener('click', async () => {
      const t = b.previousElementSibling.textContent;
      try { await navigator.clipboard.writeText(t); b.textContent = '복사됨'; }
      catch (e) { b.textContent = '복사 안 됨'; }
      setTimeout(() => { b.textContent = '복사'; }, 1600);
    });
  }
  // 가이드 페이지 목차: 지금 읽는 절을 표시
  const links = [...document.querySelectorAll('.toc a[href^="#"]')];
  if (links.length) {
    const heads = links.map(a => document.getElementById(decodeURIComponent(a.hash.slice(1)))).filter(Boolean);
    const mark = id => { for (const a of links) a.classList.toggle('on', decodeURIComponent(a.hash.slice(1)) === id); };
    const io = new IntersectionObserver(es => {
      for (const e of es) if (e.isIntersecting) mark(e.target.id);
    }, { rootMargin: '-80px 0px -70% 0px' });
    for (const h of heads) io.observe(h);
    if (heads[0]) mark(heads[0].id);
  }
}
