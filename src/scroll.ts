/** Native mobile scroll container avoids Safari's document/address-bar snap conflicts. */
export function setupScroll(onActive: (id: string) => void) {
 const main = document.querySelector<HTMLElement>('main')!;
 const landscape = document.querySelector<HTMLElement>('.landscape')!;
 const media = window.matchMedia('(max-width: 700px)');
 const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
 const sections = Array.from(main.querySelectorAll<HTMLElement>('.section'));
 let frame = 0;
 let lastSize = '';
 let lastProgress = '';
 const update = () => {
  frame = 0;
  const mobile = media.matches;
  const height = mobile ? main.clientHeight : window.innerHeight;
  const position = mobile ? main.scrollTop : window.scrollY;
  const max = (mobile ? main.scrollHeight : document.documentElement.scrollHeight) - height;
  const progress = max > 0 ? Math.max(0, Math.min(1, position / max)) : 0;
  const size = `${mobile}:${height}:${window.innerWidth}:${window.devicePixelRatio}`;
  if (size !== lastSize) {
   lastSize = size;
   const viewportHeight = mobile ? height : landscape.getBoundingClientRect().height;
   const baseHeight = Math.max(viewportHeight, window.innerWidth * 2048 / 1365);
   const movingHeight = Math.min(Math.max(viewportHeight * 1.55, baseHeight), 2048 * 1.5 / window.devicePixelRatio);
   landscape.style.setProperty('--mobile-image-height', `${Math.max(baseHeight, movingHeight)}px`);
   landscape.classList.toggle('static-mobile', mobile && movingHeight < baseHeight * 1.15);
  }
  // No per-frame background style writes on static mobile images.
  const next = `${mobile && landscape.classList.contains('static-mobile') ? 58 : progress * 100}%`;
  if (next !== lastProgress) {
   lastProgress = next;
   document.documentElement.style.setProperty('--progress', next);
  }
  const center = (mobile ? main.getBoundingClientRect().top : 0) + height / 2;
  const active = sections.find(s => { const r = s.getBoundingClientRect(); return r.top <= center && r.bottom > center; });
  onActive(active?.id || (progress > .95 ? 'contact' : 'about'));
 };
 const schedule = () => { if (!frame) frame = requestAnimationFrame(update); };
 const navigate = (hash: string, smooth: boolean) => {
  const target = sections.find(s => `#${s.id}` === hash);
  if (!target) return false;
  const top = main.scrollTop + target.getBoundingClientRect().top - main.getBoundingClientRect().top;
  main.scrollTo({top: Math.round(top), behavior: smooth && !reduced.matches ? 'smooth' : 'instant'});
  return true;
 };
 const click = (event: MouseEvent) => {
  if (!media.matches || event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.altKey || event.shiftKey) return;
  const anchor = (event.target as Element | null)?.closest<HTMLAnchorElement>('a[href^="#"]');
  if (!anchor || !sections.some(s => `#${s.id}` === anchor.hash)) return;
  event.preventDefault();
  navigate(anchor.hash, true);
  if (location.hash !== anchor.hash) history.pushState(null, '', anchor.hash);
 };
 const restore = () => { if (media.matches) navigate(location.hash || '#about', false); schedule(); };
 main.addEventListener('scroll', schedule, {passive:true});
 window.addEventListener('scroll', schedule, {passive:true});
 window.addEventListener('resize', schedule);
 document.addEventListener('click', click);
 window.addEventListener('popstate', restore);
 if (location.hash) {
  if (media.matches) navigate(location.hash, false);
  else alignDesktopLink();
 }
 function alignDesktopLink() {
  if (!media.matches) sections.find(section => '#' + section.id === location.hash)?.scrollIntoView({behavior:'instant'});
 }
 // Browser scroll restoration can override the initial fragment during reload.
 let alignFrame = 0;
 const afterShow = () => { alignFrame = requestAnimationFrame(alignDesktopLink); };
 window.addEventListener('pageshow', afterShow, {once:true});
 update();
 return () => {
  window.removeEventListener('pageshow', afterShow);
  cancelAnimationFrame(alignFrame);
  cancelAnimationFrame(frame);
  main.removeEventListener('scroll', schedule);
  window.removeEventListener('scroll', schedule);
  window.removeEventListener('resize', schedule);
  document.removeEventListener('click', click);
  window.removeEventListener('popstate', restore);
 };
}
