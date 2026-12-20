import { ArrowUp, Compass } from '@phosphor-icons/react';
import { PHOTOS } from '../data/media';

export function Footer() {
  return (
    <footer id="credits" className="site-footer">
      <div className="shell footer-inner">
        <div className="footer-brand-col">
          <a href="#top" className="footer-brand">
            <span className="footer-crest" aria-hidden="true">
              <Compass size={17} weight="regular" />
            </span>
            <span>中歐旅行手冊 · 2027</span>
          </a>
          <p className="footer-meta">2027 春季專版 · 四國假日與交通施工實測校對</p>
        </div>

        <details className="footer-credits">
          <summary>圖片與地圖來源</summary>
          <div className="credits-list">
            {PHOTOS.map((photo) => (
              <p key={photo.id}>
                {photo.file ? (
                  <>
                    <a
                      href={`https://commons.wikimedia.org/wiki/File:${photo.file}`}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {photo.title}
                    </a>
                    {' · '}
                    {photo.author}
                    {' · '}
                    <a href={photo.licenseUrl} target="_blank" rel="noopener noreferrer">
                      {photo.license}
                    </a>
                    {' · 轉為 WebP，頁面可能裁切'}
                  </>
                ) : (
                  <>
                    {photo.title} · {photo.author}
                  </>
                )}
              </p>
            ))}
            <p>
              國界底圖{' '}
              <a
                href="https://www.naturalearthdata.com/downloads/50m-cultural-vectors/"
                target="_blank"
                rel="noopener noreferrer"
              >
                Natural Earth 50m Cultural Vectors
              </a>
              。3D 地形起伏與路線弧線為互動視覺示意。
            </p>
          </div>
        </details>

        <a href="#top" className="back-to-top" aria-label="回到頁面頂端">
          <span>回到頂端</span>
          <ArrowUp size={15} weight="regular" aria-hidden="true" />
        </a>
      </div>
    </footer>
  );
}
