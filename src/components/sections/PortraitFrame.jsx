import { profile } from '../../data/profile';

/**
 * Portrait in a clean framed rectangle.
 * Renders the real photo when `profile.photo` is set; otherwise a serif monogram.
 */
export default function PortraitFrame() {
  return (
    <figure className="portrait">
      <div className="portrait__frame">
        {profile.photo ? (
          <img src={profile.photo} alt={profile.photoAlt} width="720" height="947" fetchpriority="high" />
        ) : (
          <div className="portrait__monogram" role="img" aria-label="Kinda Jallad monogram">
            <span>KJ</span>
          </div>
        )}
      </div>
    </figure>
  );
}
