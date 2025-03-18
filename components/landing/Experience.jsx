import clsx from 'clsx';
import React from 'react';

export default function Experience({ className }) {
  return (
    <div className={clsx("pt-20 pb-0 pt-md-0 pb-md-0", className)}>
      {/* Marquee Text Line */}
      <div
        style={{ backgroundColor: '#023934' }}
        className="marquee marquee-style-2 "
      >
        <div className="marquee-track marquee-animation-1a">
          <div>Social Media Management</div>
          <div aria-hidden="true">✦</div>
          <div aria-hidden="true">Branding</div>
          <div aria-hidden="true">✦</div>
          <div aria-hidden="true">Web Development</div>
          <div aria-hidden="true">✦</div>
          <div aria-hidden="true">Photography</div>
          <div aria-hidden="true">✦</div>
          <div aria-hidden="true">Digital Ads</div>
          <div aria-hidden="true">✦</div>
          <div aria-hidden="true">Social Media Management</div>
          <div aria-hidden="true">✦</div>
          <div aria-hidden="true">Branding</div>
          <div aria-hidden="true">✦</div>
          <div aria-hidden="true">Web Development</div>
          <div aria-hidden="true">✦</div>
          <div aria-hidden="true">Photography</div>
          <div aria-hidden="true">✦</div>
          <div aria-hidden="true">Digital Ads</div>
          <div aria-hidden="true">✦</div>
          <div aria-hidden="true">Social Media Management</div>
          <div aria-hidden="true">✦</div>
          <div aria-hidden="true">Branding</div>
          <div aria-hidden="true">✦</div>
          <div aria-hidden="true">Web Development</div>
          <div aria-hidden="true">✦</div>
          <div aria-hidden="true">Photography</div>
          <div aria-hidden="true">✦</div>
          <div aria-hidden="true">Digital Ads</div>
        </div>
      </div>
      {/* End Marquee Text Line */}
    </div>
  );
}
