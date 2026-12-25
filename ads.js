// Put the two numbers from Google AdSense here. While they are empty, no ads and no ad cookies load.
const AD_CLIENT = '';  // looks like ca-pub-1234567890123456
const AD_SLOT = '';    // the number of one ad unit
if (AD_CLIENT && AD_SLOT) {
  const s = document.createElement('script');
  s.async = true; s.crossOrigin = 'anonymous';
  s.src = 'https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=' + AD_CLIENT;
  document.head.append(s);
  for (const box of document.querySelectorAll('.ad')) {
    box.hidden = false;
    box.innerHTML = '<small>Advertisement</small><ins class="adsbygoogle" style="display:block" data-ad-format="auto" data-full-width-responsive="true"></ins>';
    const i = box.querySelector('ins'); i.dataset.adClient = AD_CLIENT; i.dataset.adSlot = AD_SLOT;
    (window.adsbygoogle = window.adsbygoogle || []).push({});
  }
}
