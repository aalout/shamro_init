'use client';

import React from 'react';

export default function RobokassaPay({
  src,
  frameClassName,
}: {
  src: string;
  frameClassName?: string;
}) {
  return (
    <div>
      <iframe
        title="Оплата"
        scrolling="no"
        className={frameClassName}
        style={{ border: 0, backgroundColor: "transparent" }}
        src={src}
      />
    </div>
  );
}
